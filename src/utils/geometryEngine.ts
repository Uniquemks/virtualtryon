/**
 * Geometry Engine for Virtual Try-On
 * 
 * Provides non-destructive bounding box analysis, dimension verification,
 * transparent border calculations, and anchor validation for garment patches.
 */

export interface BoundingBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
}

export interface PatchDimensions {
  width: number;
  height: number;
  aspectRatio: number;
}

export interface GeometryValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  boundingBox?: BoundingBox;
}

/**
 * Standard canvas size for the Virtual Try-On rendering system
 */
export const CANVAS_DIMENSIONS: PatchDimensions = {
  width: 1042,
  height: 2955,
  aspectRatio: 1042 / 2955,
};

/**
 * Validates that patch asset dimensions adhere to standard canvas geometry
 */
export function validatePatchDimensions(
  width: number,
  height: number,
  patchName: string
): GeometryValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (width <= 0 || height <= 0) {
    errors.push(`Invalid dimensions for ${patchName}: ${width}x${height}`);
    return { isValid: false, errors, warnings };
  }

  // Check if patch matches canonical canvas dimensions
  if (width !== CANVAS_DIMENSIONS.width || height !== CANVAS_DIMENSIONS.height) {
    warnings.push(
      `Patch ${patchName} has non-standard dimensions (${width}x${height}). Expected ${CANVAS_DIMENSIONS.width}x${CANVAS_DIMENSIONS.height}. Fitting transforms will normalize positioning.`
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Computes bounding box metrics from non-transparent pixel coordinates
 */
export function calculateBoundingBox(
  minX: number,
  minY: number,
  maxX: number,
  maxY: number
): BoundingBox {
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(0, maxX - minX + 1),
    height: Math.max(0, maxY - minY + 1),
  };
}

/**
 * Checks if a patch bounding box aligns with expected anatomical region
 */
export function validateAnatomicalAlignment(
  role: 'torso' | 'sleeve' | 'shoulder' | 'collar' | 'cuff',
  box: BoundingBox,
  isHalfSleeve: boolean = false
): { isAligned: boolean; message?: string } {
  // Standard vertical ranges in canvas coordinates (height: 2955)
  // Neck/Collar: 550 - 800
  // Shoulder: 600 - 1050
  // Torso: 650 - 1650
  // Half-Sleeve: 650 - 1250
  // Full-Sleeve: 650 - 1620
  // Cuff: 1400 - 1650

  if (role === 'collar' && box.minY > 900) {
    return { isAligned: false, message: `Collar patch begins too low (y=${box.minY})` };
  }

  if (role === 'torso' && box.maxY < 1100) {
    return { isAligned: false, message: `Torso patch ends too high (y=${box.maxY})` };
  }

  if (role === 'sleeve') {
    if (isHalfSleeve && box.maxY > 1350) {
      return { isAligned: false, message: `Half-sleeve patch extends past elbow (y=${box.maxY})` };
    }
    if (!isHalfSleeve && box.maxY < 1450) {
      return { isAligned: false, message: `Full-sleeve patch ends before wrist (y=${box.maxY})` };
    }
  }

  if (role === 'cuff' && (box.minY < 1350 || box.maxY > 1700)) {
    return { isAligned: false, message: `Cuff patch out of wrist region (y=${box.minY}..${box.maxY})` };
  }

  return { isAligned: true };
}
