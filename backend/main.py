import os
from dotenv import load_dotenv
load_dotenv()

import cv2
import numpy as np
import mediapipe as mp
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import io
import traceback
import base64
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
import urllib.request
from PIL import Image
from pillow_heif import register_heif_opener
register_heif_opener()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok"}


_pose_landmarker = None
_image_segmenter = None

def get_pose_landmarker():
    global _pose_landmarker
    if _pose_landmarker is None:
        MODEL_PATH = 'pose_landmarker_lite.task'
        if not os.path.exists(MODEL_PATH) or os.path.getsize(MODEL_PATH) < 10000:
            print("Downloading pose_landmarker_lite.task...")
            urllib.request.urlretrieve('https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task', MODEL_PATH)
        base_options = python.BaseOptions(model_asset_path=MODEL_PATH)
        options = vision.PoseLandmarkerOptions(base_options=base_options, num_poses=1)
        _pose_landmarker = vision.PoseLandmarker.create_from_options(options)
    return _pose_landmarker

def get_image_segmenter():
    global _image_segmenter
    if _image_segmenter is None:
        SEG_MODEL_PATH = 'selfie_segmenter.tflite'
        if not os.path.exists(SEG_MODEL_PATH) or os.path.getsize(SEG_MODEL_PATH) < 10000:
            print("Downloading selfie segmenter...")
            urllib.request.urlretrieve('https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite', SEG_MODEL_PATH)
        base_options_seg = python.BaseOptions(model_asset_path=SEG_MODEL_PATH)
        options_seg = vision.ImageSegmenterOptions(base_options=base_options_seg, output_category_mask=False, output_confidence_masks=True)
        _image_segmenter = vision.ImageSegmenter.create_from_options(options_seg)
    return _image_segmenter

PATCHES_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), 'patches'))
if not os.path.exists(PATCHES_DIR):
    PATCHES_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '../app/public/patches'))

def overlay_transparent(background, overlay, x, y):
    bg_h, bg_w, bg_c = background.shape
    ol_h, ol_w, ol_c = overlay.shape

    if x >= bg_w or y >= bg_h:
        return background

    h, w = min(ol_h, bg_h - y), min(ol_w, bg_w - x)
    
    if h <= 0 or w <= 0:
        return background

    y1, y2 = max(0, y), min(bg_h, y + h)
    x1, x2 = max(0, x), min(bg_w, x + w)
    
    oy1, oy2 = max(0, -y), max(0, -y) + (y2 - y1)
    ox1, ox2 = max(0, -x), max(0, -x) + (x2 - x1)

    alpha = overlay[oy1:oy2, ox1:ox2, 3] / 255.0
    overlay_rgb = overlay[oy1:oy2, ox1:ox2, :3]

    for c in range(3):
        background[y1:y2, x1:x2, c] = (alpha * overlay_rgb[:, :, c] +
                                       (1 - alpha) * background[y1:y2, x1:x2, c])
                                       
    bg_alpha = background[y1:y2, x1:x2, 3] / 255.0
    background[y1:y2, x1:x2, 3] = np.clip((alpha + bg_alpha) * 255.0, 0, 255)
    
    return background

def feather_top_boundary(patch, feather_pixels=40):
    if patch is None or len(patch.shape) != 3 or patch.shape[2] != 4:
        return patch
    
    h, w, c = patch.shape
    alpha = patch[:, :, 3].copy()
    
    for x in range(w):
        ys = np.where(alpha[:, x] > 10)[0]
        if len(ys) > 0:
            first_y = ys[0]
            for i in range(min(feather_pixels, len(ys))):
                y_idx = ys[i]
                blend = float(i) / float(feather_pixels)
                alpha[y_idx, x] = int(alpha[y_idx, x] * blend)
                
    feathered_patch = patch.copy()
    feathered_patch[:, :, 3] = alpha
    return feathered_patch

def color_shift_patch(patch, target_bgr):
    if patch is None or len(patch.shape) != 3 or patch.shape[2] != 4:
        return patch
    alpha = patch[:, :, 3]
    mask = alpha > 50
    if not np.any(mask):
        return patch
    bgr = patch[:, :, :3]
    patch_bgr_pixels = bgr[mask]
    
    # Calculate brightness of each pixel (simple average of B, G, R)
    brightness = np.mean(patch_bgr_pixels, axis=1)
    
    # Filter to only keep the top 50% brightest pixels (avoids shadows, creases, fingernails)
    threshold = np.median(brightness)
    bright_pixels = patch_bgr_pixels[brightness >= threshold]
    
    # Calculate the median BGR of these bright skin pixels
    patch_median_bgr = np.median(bright_pixels, axis=0)
    
    target_lab = cv2.cvtColor(np.uint8([[target_bgr]]), cv2.COLOR_BGR2LAB)[0][0]
    source_lab = cv2.cvtColor(np.uint8([[patch_median_bgr]]), cv2.COLOR_BGR2LAB)[0][0]
    l_diff = int(target_lab[0]) - int(source_lab[0])
    a_diff = int(target_lab[1]) - int(source_lab[1])
    b_diff = int(target_lab[2]) - int(source_lab[2])
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB).astype(np.int16)
    lab[:, :, 0] += l_diff
    lab[:, :, 1] += a_diff
    lab[:, :, 2] += b_diff
    lab = np.clip(lab, 0, 255).astype(np.uint8)
    new_bgr = cv2.cvtColor(lab, cv2.COLOR_LAB2BGR)
    shifted_patch = patch.copy()
    shifted_patch[:, :, :3] = np.where(alpha[:, :, None] > 0, new_bgr, bgr)
    return shifted_patch

def run_replicate_prediction(client, version_id, inputs):
    import time
    prediction = client.predictions.create(
        version=version_id,
        input=inputs
    )
    
    start_time = time.time()
    checks = 0
    while prediction.status not in ["succeeded", "failed", "canceled"]:
        if time.time() - start_time > 300: # 5 minutes max
            raise TimeoutError("Replicate prediction timed out")
        
        # Fast poll initially (0.5s), slow down later (2.0s)
        sleep_time = 0.5 if checks < 5 else 2.0
        time.sleep(sleep_time)
        checks += 1
        
        try:
            prediction.reload()
        except Exception as poll_err:
            print(f"Warning: Polling error occurred, retrying... Details: {poll_err}")
            
    if prediction.status == "succeeded":
        return prediction.output
    else:
        raise RuntimeError(f"Replicate prediction failed with status '{prediction.status}'. Details: {prediction.error}")

# Using `def` instead of `async def` makes FastAPI run this in an external threadpool!
# This prevents blocking the main server loop.
@app.post("/process")
def process_image(
    selfie_image: UploadFile = File(...),
    body_image: UploadFile = File(...),
    user_height: str = Form(""),
    size: str = Form("M"),
    body_type: str = Form("Medium")
):
    try:
        pose = get_pose_landmarker()
        
        user_height_str = user_height
        user_height_cm = 0
        try:
            if user_height_str:
                if '.' in user_height_str:
                    parts = user_height_str.split('.')
                    feet = int(parts[0])
                    inches = int(parts[1]) if len(parts) > 1 else 0
                    total_inches = (feet * 12) + inches
                    user_height_cm = total_inches * 2.54
                else:
                    val = float(user_height_str)
                    user_height_cm = val if val > 100 else (val * 12) * 2.54
        except ValueError:
            pass
        
        body_bytes = body_image.file.read()
        body_nparr = np.frombuffer(body_bytes, np.uint8)
        img = cv2.imdecode(body_nparr, cv2.IMREAD_COLOR)
        
        selfie_bytes = selfie_image.file.read()
        selfie_nparr = np.frombuffer(selfie_bytes, np.uint8)
        selfie_img = cv2.imdecode(selfie_nparr, cv2.IMREAD_COLOR)
        
        height, width, _ = img.shape
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
        results = pose.detect(mp_image)
        
        if not results.pose_landmarks or len(results.pose_landmarks) == 0:
            return JSONResponse(status_code=400, content={'error': 'No pose detected'})
            
        lms = results.pose_landmarks[0]
        
        def pixel(lm):
            return int(lm.x * width), int(lm.y * height)
            
        nose = pixel(lms[0])
        l_shoulder = pixel(lms[11])
        r_shoulder = pixel(lms[12])
        l_hip = pixel(lms[23])
        r_hip = pixel(lms[24])
        
        shoulder_mid = ((l_shoulder[0] + r_shoulder[0]) // 2, (l_shoulder[1] + r_shoulder[1]) // 2)
        hip_mid = ((l_hip[0] + r_hip[0]) // 2, (l_hip[1] + r_hip[1]) // 2)
        
        user_shoulder_w = np.sqrt((r_shoulder[0] - l_shoulder[0])**2 + (r_shoulder[1] - l_shoulder[1])**2)
        user_hip_w = np.sqrt((r_hip[0] - l_hip[0])**2 + (r_hip[1] - l_hip[1])**2)
        user_torso_h = hip_mid[1] - shoulder_mid[1]
        
        # Check visibility to avoid hallucinations on headshots
        if lms[23].visibility < 0.5 or lms[24].visibility < 0.5 or user_torso_h < user_shoulder_w * 0.5:
            user_hip_w = user_shoulder_w * 0.70
            user_torso_h = user_shoulder_w * 1.5
            
        body_ratio = user_shoulder_w / max(1, user_torso_h)
        
        tummy_ratio = user_hip_w / max(1, user_shoulder_w)

        def detect_body_size_from_photo() -> tuple[str, dict]:
            """
            Analyze user's uploaded photo (pose landmarks + foreground silhouette across shoulders,
            chest, midsection/tummy, and arms) to classify into S, M, L, XL, or XXL.
            """
            metrics = {
                "shoulder_w": float(user_shoulder_w),
                "hip_w": float(user_hip_w),
                "torso_h": float(user_torso_h),
                "body_ratio": float(body_ratio),
                "tummy_ratio": float(tummy_ratio),
            }
            hips_visible = (
                lms[23].visibility >= 0.5
                and lms[24].visibility >= 0.5
                and (hip_mid[1] - shoulder_mid[1]) >= user_shoulder_w * 0.5
            )

            waist_to_torso = None
            tummy_to_torso = None
            chest_to_torso = None
            arm_to_shoulder = None
            leg_to_torso = None
            height_to_torso = None

            if user_height_cm > 0:
                metrics["user_height_cm"] = round(float(user_height_cm), 1)

            try:
                seg = get_image_segmenter()
                seg_res = seg.segment(mp_image)
                if seg_res.confidence_masks and len(seg_res.confidence_masks) > 0:
                    fg_mask = seg_res.confidence_masks[0].numpy_view() > 0.5
                    cx = int((lms[11].x + lms[12].x + lms[23].x + lms[24].x) * 0.25 * width)
                    cx = max(0, min(width - 1, cx))
                    sy = shoulder_mid[1]
                    th = max(1.0, float(user_torso_h))

                    def torso_run_width(y_pos: int) -> float | None:
                        if y_pos < 0 or y_pos >= height:
                            return None
                        row = fg_mask[y_pos, :]
                        if not row[cx]:
                            # Search nearby horizontally in case of slight lean
                            hits = np.where(row[max(0, cx - 25):min(width, cx + 26)])[0]
                            if len(hits) == 0:
                                return None
                            seed = max(0, cx - 25) + int(hits[len(hits) // 2])
                        else:
                            seed = cx
                        left = seed
                        while left > 0 and row[left - 1]:
                            left -= 1
                        right = seed
                        while right < width - 1 and row[right + 1]:
                            right += 1
                        run_w = float(right - left + 1)
                        # Clamp extreme values if arms are pressed tightly against torso
                        if run_w > user_shoulder_w * 1.45:
                            return None
                        return run_w

                    def limb_run_width(y_pos: int, x_pos: int, max_ratio: float) -> float | None:
                        if not (0 <= y_pos < height and 0 <= x_pos < width) or not fg_mask[y_pos, x_pos]:
                            return None
                        row = fg_mask[y_pos, :]
                        ll, lr = x_pos, x_pos
                        while ll > 0 and row[ll - 1]:
                            ll -= 1
                        while lr < width - 1 and row[lr + 1]:
                            lr += 1
                        w = float(lr - ll + 1)
                        return w if w < user_shoulder_w * max_ratio else None

                    chest_w = torso_run_width(int(sy + 0.28 * th))
                    tummy_w = torso_run_width(int(sy + 0.65 * th))
                    waist_w = torso_run_width(int(sy + 0.85 * th))

                    if chest_w is not None:
                        chest_to_torso = chest_w / th
                        metrics["chest_to_torso"] = round(chest_to_torso, 3)
                    if tummy_w is not None:
                        tummy_to_torso = tummy_w / th
                        metrics["tummy_to_torso"] = round(tummy_to_torso, 3)
                    if waist_w is not None:
                        waist_to_torso = waist_w / th
                        metrics["waist_to_torso"] = round(waist_to_torso, 3)

                    # Measure upper-arm thickness near shoulder-elbow midpoint when visible
                    if lms[13].visibility >= 0.5 and lms[11].visibility >= 0.5:
                        arm_y = int((lms[11].y + lms[13].y) * 0.5 * height)
                        arm_x = int((lms[11].x + lms[13].x) * 0.5 * width)
                        arm_w = limb_run_width(arm_y, arm_x, 0.55)
                        if arm_w is not None:
                            arm_to_shoulder = arm_w / max(1.0, user_shoulder_w)
                            metrics["arm_to_shoulder"] = round(arm_to_shoulder, 3)

                    # Measure thigh/leg thickness near hip-knee midpoint when full body is visible
                    thigh_widths = []
                    for hip_idx, knee_idx in ((23, 25), (24, 26)):
                        if lms[hip_idx].visibility >= 0.5 and lms[knee_idx].visibility >= 0.5:
                            thigh_y = int((lms[hip_idx].y + lms[knee_idx].y) * 0.5 * height)
                            thigh_x = int((lms[hip_idx].x + lms[knee_idx].x) * 0.5 * width)
                            tw = limb_run_width(thigh_y, thigh_x, 0.65)
                            if tw is not None:
                                thigh_widths.append(tw)
                    if thigh_widths:
                        leg_to_torso = (sum(thigh_widths) / len(thigh_widths)) / th
                        metrics["leg_to_torso"] = round(leg_to_torso, 3)

                    # Measure full-body vertical span (nose to ankles) when ankles are visible
                    ankle_ys = [lms[idx].y * height for idx in (27, 28) if lms[idx].visibility >= 0.5]
                    if ankle_ys and hips_visible:
                        full_body_h = (sum(ankle_ys) / len(ankle_ys)) - nose[1]
                        if full_body_h > th * 1.5:
                            height_to_torso = full_body_h / th
                            metrics["height_to_torso"] = round(height_to_torso, 3)
            except Exception as seg_err:
                print(f"Size detection segmentation fallback: {seg_err}")

            # Score against calibrated preset body proportions:
            # S:   waist_w/th ~ 0.624, tummy_w/th ~ 0.662, tummy_ratio ~ 0.63
            # M:   waist_w/th ~ 0.706, tummy_w/th ~ 0.699, tummy_ratio ~ 0.69
            # L:   waist_w/th ~ 0.753, tummy_w/th ~ 0.709, tummy_ratio ~ 0.74
            # XL:  waist_w/th ~ 0.813, tummy_w/th ~ 0.712, tummy_ratio ~ 0.80
            # XXL: waist_w/th ~ 0.841, tummy_w/th ~ 0.727, tummy_ratio ~ 0.86
            if hips_visible and waist_to_torso is not None:
                # Blend silhouette midsection ratio with landmark hip/shoulder ratio
                score = 0.65 * waist_to_torso + 0.35 * tummy_ratio
            elif hips_visible and tummy_to_torso is not None:
                score = 0.60 * tummy_to_torso + 0.40 * tummy_ratio
            elif hips_visible:
                score = 0.75 * tummy_ratio + 0.25 * min(1.0, body_ratio)
            elif chest_to_torso is not None:
                # Upper-body-only photo fallback
                score = 0.68 + (chest_to_torso - 0.80) * 0.5
            else:
                score = 0.70

            if arm_to_shoulder is not None:
                # Subtle adjustment for noticeably slim or broad arms
                score += (arm_to_shoulder - 0.24) * 0.18

            if leg_to_torso is not None:
                # Subtle adjustment for slim vs. broad thighs/legs
                score += (leg_to_torso - 0.36) * 0.15

            if body_ratio > 0:
                # Account for broad vs. narrow shoulders relative to torso height
                score += np.clip((body_ratio - 0.64) * 0.10, -0.02, 0.025)

            if user_height_cm > 100:
                # Subtle height nudge for borderline builds without overriding body proportions
                score += float(np.clip((user_height_cm - 175.0) * 0.002, -0.025, 0.03))

            metrics["size_score"] = round(float(score), 3)

            if score < 0.665:
                return "S", metrics
            elif score < 0.725:
                return "M", metrics
            elif score < 0.775:
                return "L", metrics
            elif score < 0.825:
                return "XL", metrics
            else:
                return "XXL", metrics

        detected_size, size_metrics = detect_body_size_from_photo()
        print(f"DEBUG: Auto-detected size={detected_size} from photo metrics={size_metrics} (requested={size})")
        
        # Extract skin color from selfie image to match the face swap
        selfie_mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(selfie_img, cv2.COLOR_BGR2RGB))
        selfie_results = pose.detect(selfie_mp_image)
        
        user_bgr = np.array([131.0, 160.0, 204.0])
        valid_pixels = []
        
        if selfie_results.pose_landmarks and len(selfie_results.pose_landmarks) > 0:
            s_lms = selfie_results.pose_landmarks[0]
            s_h, s_w, _ = selfie_img.shape
            
            s_l_eye = (int(s_lms[2].x * s_w), int(s_lms[2].y * s_h))
            s_r_eye = (int(s_lms[5].x * s_w), int(s_lms[5].y * s_h))
            s_l_mouth = (int(s_lms[9].x * s_w), int(s_lms[9].y * s_h))
            s_r_mouth = (int(s_lms[10].x * s_w), int(s_lms[10].y * s_h))
            
            s_l_cheek = ((s_l_eye[0] + s_l_mouth[0]) // 2, (s_l_eye[1] + s_l_mouth[1]) // 2)
            s_r_cheek = ((s_r_eye[0] + s_r_mouth[0]) // 2, (s_r_eye[1] + s_r_mouth[1]) // 2)
            s_eye_dist = abs(s_l_eye[0] - s_r_eye[0])
            s_cheek_box = max(3, int(s_eye_dist * 0.4))
            
            s_l_cheek_patch = selfie_img[max(0, s_l_cheek[1] - s_cheek_box):min(s_h, s_l_cheek[1] + s_cheek_box),
                                         max(0, s_l_cheek[0] - s_cheek_box):min(s_w, s_l_cheek[0] + s_cheek_box)]
            s_r_cheek_patch = selfie_img[max(0, s_r_cheek[1] - s_cheek_box):min(s_h, s_r_cheek[1] + s_cheek_box),
                                         max(0, s_r_cheek[0] - s_cheek_box):min(s_w, s_r_cheek[0] + s_cheek_box)]
            
            if s_l_cheek_patch.size > 0:
                valid_pixels.append(s_l_cheek_patch.reshape(-1, 3))
            if s_r_cheek_patch.size > 0:
                valid_pixels.append(s_r_cheek_patch.reshape(-1, 3))
                
        if not valid_pixels:
            # Fallback to center of selfie image (assuming face is mostly centered)
            s_h, s_w, _ = selfie_img.shape
            cy, cx = s_h // 2, s_w // 2
            box = min(s_h, s_w) // 6
            center_patch = selfie_img[cy-box:cy+box, cx-box:cx+box]
            if center_patch.size > 0:
                valid_pixels.append(center_patch.reshape(-1, 3))

        if valid_pixels:
            combined = np.vstack(valid_pixels)
            user_bgr = np.median(combined, axis=0)
            
        print(f"DEBUG: shoulder_w={user_shoulder_w:.1f}, hip_w={user_hip_w:.1f}, torso_h={user_torso_h:.1f}")
        print(f"DEBUG: Calculated tummy_ratio={tummy_ratio:.3f}, body_ratio={body_ratio:.3f}")
        
        # Standard templates mapping to match frontend preset body configuration using detected photo size
        size_upper = detected_size.upper()
        if size_upper in ['S', 'XS']:
            leg_name = 'G/G1.webp'
            torso_name = 'F/F1.webp'
            tummy_name = 'AA/AA1.webp'
            chest_name = 'B/B1 flat/B1-F1-S.webp'
            left_arm = 'D/D1-S.webp'
            right_arm = 'E/E1-S.webp'
            neck_name = 'C/C1.webp'
            shoulder_name = 'Shoulder/Shl1.webp'
            
            sizeCode = 'S'
            tummyIndex = 1
            chestFolder = 'B1 flat'
            chestPrefix = 'B1-F1'
            pelvicIndex = 1
            limbIndex = 1
            legIndex = 1
            neckIndex = 1
        elif size_upper == 'L':
            leg_name = 'G/G3.webp'
            torso_name = 'F/F3.webp'
            tummy_name = 'AA/AA3.webp'
            chest_name = 'B/B3 trapzoid/B3-F3-A.webp'
            left_arm = 'D/D3-A.webp'
            right_arm = 'E/E3-A.webp'
            neck_name = 'C/C3.webp'
            shoulder_name = 'Shoulder/Shl3.webp'
            
            sizeCode = 'A'
            tummyIndex = 3
            chestFolder = 'B3 trapzoid'
            chestPrefix = 'B3-F3'
            pelvicIndex = 2
            limbIndex = 3
            legIndex = 3
            neckIndex = 3
        elif size_upper == 'XL':
            leg_name = 'G/G3.webp'
            torso_name = 'F/F4.webp'
            tummy_name = 'AA/AA4.webp'
            chest_name = 'B/B4 triangle/B4-F4-A.webp'
            left_arm = 'D/D3-A.webp'
            right_arm = 'E/E3-A.webp'
            neck_name = 'C/C3.webp'
            shoulder_name = 'Shoulder/Shl4.webp'
            
            sizeCode = 'A'
            tummyIndex = 4
            chestFolder = 'B4 triangle'
            chestPrefix = 'B4-F4'
            pelvicIndex = 3
            limbIndex = 3
            legIndex = 3
            neckIndex = 3
        elif size_upper == 'XXL':
            leg_name = 'G/G3.webp'
            torso_name = 'F/F5.webp'
            tummy_name = 'AA/AA5.webp'
            chest_name = 'B/B5 oval/B5-F5-H.webp'
            left_arm = 'D/D4-H.webp'
            right_arm = 'E/E4-H.webp'
            neck_name = 'C/C3.webp'
            shoulder_name = 'Shoulder/Shl4.webp'
            
            sizeCode = 'H'
            tummyIndex = 5
            chestFolder = 'B5 oval'
            chestPrefix = 'B5-F5'
            pelvicIndex = 3
            limbIndex = 4
            legIndex = 3
            neckIndex = 3
        else: # Default is M
            leg_name = 'G/G2.webp'
            torso_name = 'F/F2.webp'
            tummy_name = 'AA/AA2.webp'
            chest_name = 'B/B2 rectangle/B2-F2-M.webp'
            left_arm = 'D/D2-M.webp'
            right_arm = 'E/E2-M.webp'
            neck_name = 'C/C2.webp'
            shoulder_name = 'Shoulder/Shl2.webp'
            
            sizeCode = 'M'
            tummyIndex = 2
            chestFolder = 'B2 rectangle'
            chestPrefix = 'B2-F2'
            pelvicIndex = 1
            limbIndex = 2
            legIndex = 2
            neckIndex = 2

        paths = [
            torso_name,
            leg_name,
            chest_name,
            tummy_name,
            shoulder_name,
            neck_name,
            'A/FACE.webp',
            'H/H1.webp', # Feet on legs
            right_arm,   # E (Arms / Forearms) under hands
            left_arm     # D (Hands) drawn on top of arms so feathered wrist gradient sits seamlessly on top
        ]
        
        metadata = {
            "detectedSize": size_upper,
            "sizeMetrics": size_metrics,
            "sizeCode": sizeCode,
            "tummyIndex": tummyIndex,
            "chestFolder": chestFolder,
            "chestPrefix": chestPrefix,
            "pelvicIndex": pelvicIndex,
            "limbIndex": limbIndex,
            "legIndex": legIndex,
            "neckIndex": neckIndex
        }
        
        out_canvas = np.zeros((height, width, 4), dtype=np.uint8)
        temp_canvas = np.zeros((3000, 1100, 4), dtype=np.uint8) 
        
        loaded_count = 0
        
        def read_image_alpha(path):
            img = cv2.imread(path, cv2.IMREAD_UNCHANGED)
            if img is not None: return img
            try:
                pil_img = Image.open(path).convert('RGBA')
                open_cv_image = np.array(pil_img) 
                return open_cv_image[:, :, [2, 1, 0, 3]]
            except Exception as e:
                return None
        
        for idx, relative_path in enumerate(paths):
            full_path = os.path.join(PATCHES_DIR, relative_path)
            patch = read_image_alpha(full_path)
            if patch is not None and len(patch.shape) == 3 and patch.shape[2] == 4:
                # Color shift each skin patch individually to match the target user skin color
                patch = color_shift_patch(patch, user_bgr)
                
                # Apply soft feathering to the hand patch wrist boundary to blend seamlessly with the arm underneath
                if relative_path == left_arm:
                    patch = feather_top_boundary(patch, feather_pixels=25)
                
                loaded_count += 1
                ph, pw, _ = patch.shape
                offset_x = (1100 - pw) // 2
                offset_y = 0 
                temp_canvas = overlay_transparent(temp_canvas, patch, offset_x, offset_y)
                
                # Write debug steps
                cv2.imwrite(f"debug_step_{idx+1}_{os.path.basename(relative_path).replace('.webp', '')}.png", temp_canvas)
            else:
                print(f"Failed to load or not BGRA: {full_path}")


        # Always output the preset 1100x3000 body frame directly
        visible_avatar = temp_canvas[0:3000, 0:1100]
        cv2.imwrite("debug_07_before_faceswap.png", visible_avatar)
        
        metadata.update({
            "crop_x": 0,
            "crop_y": 0,
            "crop_w": 1100,
            "crop_h": 3000,
            "scale_factor": 1.0,
            "start_y": 0
        })
        print("Initiating Magic Hour Head Swap...")
        magic_hour_api_key = os.environ.get('MAGIC_HOUR_API_KEY')
        if not magic_hour_api_key:
            print("ERROR: MAGIC_HOUR_API_KEY environment variable not set")
            raise HTTPException(
                status_code=500,
                detail="MAGIC_HOUR_API_KEY environment variable not set. Please configure it in your .env file."
            )

        try:
            import tempfile
            import requests
            import time

            with tempfile.TemporaryDirectory() as temp_dir:
                user_img_path = os.path.join(temp_dir, 'user_head.png')
                avatar_path = os.path.join(temp_dir, 'avatar_body.png')

                # Blend 4-channel BGRA avatar canvas onto solid background matching app canvas (#d6d8d9 -> BGR: [217, 216, 214])
                alpha_canvas = visible_avatar[:, :, 3:4] / 255.0
                bgr_canvas = visible_avatar[:, :, :3]
                bg_color = np.array([217, 216, 214], dtype=np.float32)
                bgr_avatar = (bgr_canvas * alpha_canvas + bg_color * (1.0 - alpha_canvas)).astype(np.uint8)

                # Crop upper body to square (1100 x 1100) instead of sending the full 1100 x 3000 vertical banner.
                # Sending an extreme 1:100/3000 banner caused Magic Hour to downsample the whole image to 208x576,
                # shrinking the head to only ~66px and making it blurry.
                # A 1:1 square crop allows Magic Hour to process the head at full 1024x1024 HD resolution!
                CROP_H = 1100
                upper_bgr = bgr_avatar[:CROP_H, :].copy()
                upper_alpha = visible_avatar[:CROP_H, :, 3]

                # Clothe upper body for Magic Hour to prevent triggering automated cloud NSFW / nudity filters
                # (The base 2D avatar is in underwear, which cloud moderation models flag as explicit/nsfw).
                # We cover the torso and chest with a neutral shirt on the API input, then blend only
                # the swapped head + hair back onto the original skin-matched visible_avatar canvas.
                clothed_upper = upper_bgr.copy()
                body_mask = (upper_alpha > 30)

                # Torso & chest t-shirt (y >= 650 on the crop)
                tshirt_mask = body_mask.copy()
                tshirt_mask[:650, :] = False
                clothed_upper[tshirt_mask] = [50, 48, 48] # Neutral charcoal shirt

                cv2.imwrite(user_img_path, selfie_img)
                cv2.imwrite(avatar_path, clothed_upper)
                cv2.imwrite("debug_sent_avatar.png", clothed_upper)
                cv2.imwrite("debug_sent_selfie.png", selfie_img)

                content_bytes = None

                # Primary attempt: Official Magic Hour Python SDK
                try:
                    from magic_hour import Client
                    print("Calling Magic Hour Head Swap API via SDK...")
                    client = Client(token=magic_hour_api_key)
                    mh_response = client.v1.head_swap.generate(
                        assets={
                            "body_file_path": avatar_path,
                            "head_file_path": user_img_path
                        },
                        name="Virtual Try-On Head Swap",
                        wait_for_completion=True,
                        download_outputs=True,
                        download_directory=temp_dir
                    )

                    if hasattr(mh_response, 'downloaded_paths') and mh_response.downloaded_paths:
                        dl_path = mh_response.downloaded_paths[0]
                        print(f"Magic Hour Head Swap completed! Output file: {dl_path}")
                        with open(dl_path, 'rb') as f:
                            content_bytes = f.read()
                    elif hasattr(mh_response, 'downloads') and mh_response.downloads:
                        dl_item = mh_response.downloads[0]
                        dl_url = dl_item.url if hasattr(dl_item, 'url') else str(dl_item)
                        print(f"Downloading Magic Hour output from URL: {dl_url}")
                        res = requests.get(dl_url, timeout=60)
                        if res.status_code == 200:
                            content_bytes = res.content
                except ImportError:
                    print("magic_hour Python SDK not installed. Falling back to direct REST API...")
                except Exception as sdk_err:
                    print(f"Magic Hour SDK attempt encountered an issue: {sdk_err}. Falling back to direct REST API...")

                # Secondary fallback: Direct Magic Hour REST API
                if content_bytes is None:
                    print("Executing Magic Hour Head Swap via direct REST API...")
                    headers = {
                        "Authorization": f"Bearer {magic_hour_api_key}",
                        "Content-Type": "application/json"
                    }

                    # 1. Request upload pre-signed URLs
                    upload_res = requests.post(
                        "https://api.magichour.ai/v1/files/upload-urls",
                        headers=headers,
                        json={
                            "items": [
                                {"type": "image", "extension": "png"},
                                {"type": "image", "extension": "png"}
                            ]
                        },
                        timeout=30
                    )
                    if upload_res.status_code != 200:
                        raise RuntimeError(f"Failed to get upload URLs from Magic Hour: {upload_res.status_code} {upload_res.text}")

                    upload_data = upload_res.json()
                    items = upload_data.get("items", upload_data) if isinstance(upload_data, dict) else upload_data
                    body_upload_info = items[0]
                    head_upload_info = items[1]

                    # 2. Upload local images to pre-signed S3 storage
                    with open(avatar_path, "rb") as bf:
                        body_put = requests.put(body_upload_info["upload_url"], data=bf, headers={"Content-Type": "image/png"}, timeout=60)
                        if body_put.status_code not in (200, 201):
                            raise RuntimeError(f"Failed to upload avatar body to Magic Hour storage: {body_put.status_code}")

                    with open(user_img_path, "rb") as hf:
                        head_put = requests.put(head_upload_info["upload_url"], data=hf, headers={"Content-Type": "image/png"}, timeout=60)
                        if head_put.status_code not in (200, 201):
                            raise RuntimeError(f"Failed to upload user head to Magic Hour storage: {head_put.status_code}")

                    # 3. Create Head Swap project
                    create_res = requests.post(
                        "https://api.magichour.ai/v1/head-swap",
                        headers=headers,
                        json={
                            "assets": {
                                "body_file_path": body_upload_info["file_path"],
                                "head_file_path": head_upload_info["file_path"]
                            },
                            "name": "Virtual Try-On Head Swap"
                        },
                        timeout=30
                    )
                    if create_res.status_code not in (200, 201, 202):
                        raise RuntimeError(f"Failed to create Magic Hour Head Swap task: {create_res.status_code} {create_res.text}")

                    project_id = create_res.json().get("id")
                    if not project_id:
                        raise RuntimeError(f"No project ID returned from Magic Hour: {create_res.text}")

                    print(f"Magic Hour Head Swap project created (ID: {project_id}). Polling for result...")

                    # 4. Poll for project completion
                    poll_start = time.time()
                    while time.time() - poll_start < 300: # 5 min max
                        # Official Magic Hour docs specify GET /v1/image-projects/:id for image projects
                        status_res = requests.get(
                            f"https://api.magichour.ai/v1/image-projects/{project_id}",
                            headers=headers,
                            timeout=30
                        )
                        if status_res.status_code != 200:
                            status_res = requests.get(
                                f"https://api.magichour.ai/v1/head-swap/{project_id}",
                                headers=headers,
                                timeout=30
                            )
                        if status_res.status_code == 200:
                            status_data = status_res.json()
                            job_status = status_data.get("status")
                            if job_status in ("complete", "succeeded"):
                                downloads = status_data.get("downloads", [])
                                if downloads:
                                    dl_url = downloads[0].get("url") if isinstance(downloads[0], dict) else str(downloads[0])
                                    dl_res = requests.get(dl_url, timeout=60)
                                    if dl_res.status_code == 200:
                                        content_bytes = dl_res.content
                                        break
                                raise RuntimeError(f"Magic Hour task succeeded but no downloads found: {status_data}")
                            elif job_status in ("failed", "canceled", "error"):
                                error_details = status_data.get("error", "Unknown error")
                                raise RuntimeError(f"Magic Hour Head Swap task failed with status '{job_status}': {error_details}")
                        time.sleep(2)

                    if content_bytes is None:
                        raise TimeoutError("Magic Hour Head Swap polling timed out after 300 seconds")

                if content_bytes is None:
                    raise RuntimeError("Failed to retrieve swapped image from Magic Hour")

                print("Successfully retrieved Magic Hour Head Swap output bytes.")
                nparr = np.frombuffer(content_bytes, np.uint8)
                swapped_img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

                if swapped_img is None:
                    raise RuntimeError("Failed to decode image returned by Magic Hour Head Swap")

                cv2.imwrite("debug_08_after_faceswap.png", swapped_img)
                crop_w = 1100
                if swapped_img.shape[:2] != (CROP_H, crop_w):
                    swapped_img = cv2.resize(swapped_img, (crop_w, CROP_H), interpolation=cv2.INTER_LANCZOS4)

                # Construct head-only 2D blend mask FIRST so both alpha and RGB strictly exclude the neck & trapezius.
                # On the 1100x3000 canvas, A/FACE.webp jawline spans y=485..572 (center x=550), while C/C1..C3 neck
                # already starts at y=485..515 and flares into trapezius by y=575.
                # Therefore:
                #   - y < 485: 100% swapped_img (head, face, ears, hair)
                #   - 485 <= y < 568: jawline/chin envelope only; neck sides & below y=568 stay 100% body-patch skin
                #   - y >= 568: 0% swapped_img (entire neck, trapezius & shoulders from body patches)
                weight_map = np.zeros((CROP_H, crop_w), dtype=np.float32)
                weight_map[:485, :] = 1.0

                ys = np.arange(485, 568, dtype=np.float32)
                v_factors = np.clip((566.0 - ys) / 51.0, 0.0, 1.0)  # 1.0 for y<=515, tapers to 0.0 at y=566
                xs = np.arange(crop_w, dtype=np.float32)
                dxs = np.abs(xs - 550.0)
                jaw_half_w = 115.0 - 80.0 * ((ys - 485.0) / 81.0)  # tapers from 115px at y=485 to 35px at y=566
                h_factors = np.clip((jaw_half_w[:, None] - dxs[None, :]) / 20.0, 0.0, 1.0)
                weight_map[485:568, :] = v_factors[:, None] * h_factors

                # Preserve transparency: retain body-patch alpha everywhere outside the head/chin envelope,
                # and use segmented head alpha only where weight_map > 0.
                base_alpha = visible_avatar[:, :, 3].copy()
                final_alpha = base_alpha.copy()

                try:
                    segmenter = get_image_segmenter()
                    mp_swapped = mp.Image(
                        image_format=mp.ImageFormat.SRGB,
                        data=cv2.cvtColor(swapped_img, cv2.COLOR_BGR2RGB)
                    )
                    seg_result = segmenter.segment(mp_swapped)
                    if seg_result.confidence_masks and len(seg_result.confidence_masks) > 0:
                        conf_mask = seg_result.confidence_masks[0].numpy_view()
                        seg_alpha = np.clip(conf_mask * 255.0, 0, 255).astype(np.uint8)
                        final_alpha[:CROP_H, :] = np.clip(
                            seg_alpha[:CROP_H, :].astype(np.float32) * weight_map +
                            base_alpha[:CROP_H, :].astype(np.float32) * (1.0 - weight_map),
                            0, 255
                        ).astype(np.uint8)
                except Exception as seg_err:
                    print(f"Warning: MediaPipe segmentation fallback: {seg_err}")
                    # Color distance fallback for head region against bg_color
                    diff = np.linalg.norm(swapped_img[:CROP_H, :].astype(np.float32) - bg_color.astype(np.float32), axis=2)
                    hair_mask = np.clip((diff - 12.0) / 15.0 * 255.0, 0, 255).astype(np.uint8)
                    final_alpha[:CROP_H, :] = np.clip(
                        hair_mask.astype(np.float32) * weight_map +
                        base_alpha[:CROP_H, :].astype(np.float32) * (1.0 - weight_map),
                        0, 255
                    ).astype(np.uint8)

                # Composite the swapped head + hair onto visible_avatar
                final_bgr = visible_avatar[:, :, :3].copy()
                weight_3d = weight_map[:, :, None]
                final_bgr[:CROP_H, :] = (swapped_img.astype(np.float32) * weight_3d +
                                         visible_avatar[:CROP_H, :, :3].astype(np.float32) * (1.0 - weight_3d)).astype(np.uint8)

                b, g, r = cv2.split(final_bgr)
                final_bgra = cv2.merge((b, g, r, final_alpha))

                is_success, final_buffer = cv2.imencode(".png", final_bgra)
                if is_success:
                    b64 = base64.b64encode(final_buffer).decode('utf-8')
                    return {
                        'image': f"data:image/png;base64,{b64}",
                        'metadata': metadata
                    }
                else:
                    raise RuntimeError("Failed to encode final BGRA avatar to PNG")

        except Exception as e:
            print("Magic Hour Head Swap failed! Error:", e)
            traceback.print_exc()
            raise HTTPException(status_code=500, detail=f"Magic Hour Head Swap failed: {str(e)}")

        is_success, buffer = cv2.imencode(".png", visible_avatar)
        if is_success:
            b64 = base64.b64encode(buffer).decode('utf-8')
            return {
                'image': f"data:image/png;base64,{b64}",
                'metadata': metadata
            }

        print("Coords was none or missing chest bounds")
        return JSONResponse(status_code=500, content={'error': f'Failed to build. Loaded: {loaded_count}'})

    except Exception as e:
        print("EXCEPTION CAUGHT:", e)
        traceback.print_exc()
        return JSONResponse(status_code=500, content={'error': str(e), 'trace': traceback.format_exc()})

@app.post("/tryon")
def virtual_tryon(model_image: UploadFile = File(...), garment_url: str = Form(...), category: str = Form("upper_body")):
    import replicate
    import tempfile
    
    if not os.environ.get('REPLICATE_API_TOKEN'):
        raise KeyError("REPLICATE_API_TOKEN environment variable not set")

    with tempfile.TemporaryDirectory() as temp_dir:
        human_img_path = os.path.join(temp_dir, 'human_img.png')
        with open(human_img_path, "wb") as f:
            f.write(model_image.file.read())

        print(f"Sending to IDM-VTON... Clothing URL: {garment_url}")
        
        try:
            with open(human_img_path, "rb") as human_file:
                client = replicate.Client(api_token=os.environ['REPLICATE_API_TOKEN'], timeout=300.0)
                output = run_replicate_prediction(
                    client,
                    "0513734a452173b8173e907e3a59d19a36266e55b48528559432bd21c7d7e985",
                    {
                        "human_img": human_file,
                        "garm_img": garment_url,
                        "category": category,
                        "num_inference_steps": 30
                    }
                )

            if isinstance(output, list) and len(output) > 0:
                output = output[0]

            url_val = None
            if hasattr(output, "url"):
                url_val = str(output.url)
            else:
                url_val = str(output)

            # Save the tryon output image locally as debug_10_after_tryon.png
            try:
                import requests
                vton_res = requests.get(url_val)
                if vton_res.status_code == 200:
                    with open("debug_10_after_tryon.png", "wb") as f:
                        f.write(vton_res.content)
                    print("Successfully saved debug_10_after_tryon.png")
            except Exception as vton_err:
                print("Failed to save debug_10_after_tryon.png:", vton_err)

            return {"image_url": url_val}

        except Exception as e:
            print("VTON Error:", e)
            import traceback
            traceback.print_exc()
            return JSONResponse(status_code=500, content={'error': str(e)})

if __name__ == '__main__':
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=5001, reload=True)
