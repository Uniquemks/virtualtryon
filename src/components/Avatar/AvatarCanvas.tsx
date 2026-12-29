import React, { useState, useEffect, useMemo, useRef } from 'react';
import { View, Image, StyleSheet, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAvatar } from '../../store/avatarStore';
import { getGarmentPatches, PatchLayer, BODY_PART_MAPPING, SHIRT_LOOSE_HEM_ASSETS } from '../../utils/patchResolver';
import { getBodyPatches } from '../../utils/patchResolver';
import { resolveSleeveType } from '../../utils/fittingEngine';
import { resolveOutfit, resolveCombo } from '../../utils/rulesEngine';
import {
  setPatchOverride,
  replacePatchAsset,
  removePatchFromConfig,
  addNewPatchToConfig,
  restoreGarmentDefaults,
} from '../../utils/patchManager';


const SHOW_BOUNDING_BOX = true;
const SHOW_ANCHORS = true;
const SHOW_MEASUREMENTS = true;
const DEBUG_PATCH_ALIGNMENT = false;
const DEBUG_TUMMY = false;
const SHOW_TUMMY = true;
const DEBUG_PATCH_BOUNDS = false;


const resolveAssetSourceSafe = (source: any) => {
  if (!source || typeof source !== 'number') return null;
  try {
    if (typeof Image.resolveAssetSource === 'function') {
      return Image.resolveAssetSource(source);
    }
    const resolveAssetSource = require('react-native/Libraries/Image/resolveAssetSource');
    return resolveAssetSource(source);
  } catch (e) {
    console.warn("Failed to resolve asset source safely", e);
    return null;
  }
};

const getBorderColor = (category?: string, part?: string) => {
  if (DEBUG_PATCH_BOUNDS && category === 'shirt') {
    if (part === 'torso') return 'red';
    if (part === 'tummy') return 'blue';
    if (part === 'sleeve') return 'green';
    if (part === 'collar' || part === 'collar_button') return 'yellow';
    if (part === 'back') return 'purple';
    return 'cyan';
  }
  
  if (category === 'body') return 'red';
  if (category === 'trouser') return 'blue';
  if (category === 'shoes') return 'green';
  return 'transparent';
};

const SimplePatch: React.FC<{ 
  patch: any, 
  showDebug: boolean, 
  currentSize: string, 
  debugIndex: number, 
  tuning: any,
  customStyle?: any
}> = React.memo(({ patch, showDebug, currentSize, debugIndex, tuning, customStyle }) => {
  const isAlignmentDebug = (DEBUG_PATCH_ALIGNMENT && patch.category === 'shirt') || (DEBUG_TUMMY && patch.part === 'tummy');
  const isDebugBox = (showDebug && SHOW_BOUNDING_BOX) || isAlignmentDebug;
  
  const borderColor = getBorderColor(patch.type || patch.category, patch.part);
  const zIndex = patch.zIndex ?? patch.z;
  const name = patch.name ?? patch.part;
  
  const isTunedPatch = patch.category === tuning.category && patch.part === tuning.part;
  
  const finalX = (patch.xOffset || 0) + (isTunedPatch ? tuning.x : 0);
  const finalY = (patch.yOffset || 0) + (isTunedPatch ? tuning.y : 0);
  const finalScale = (patch.scale || 1) + (isTunedPatch ? tuning.scale : 0);

  let imgDim = { w: 0, h: 0 };
  let filename = 'unknown';
  if ((isAlignmentDebug || DEBUG_TUMMY) && patch.source) {
    try {
      const asset = resolveAssetSourceSafe(patch.source);
      if (asset) {
        imgDim = { w: asset.width, h: asset.height };
        let extracted = asset.uri ? asset.uri.split('/').pop()?.split('?')[0] : 'unknown';
        filename = extracted || 'unknown';
        if (filename !== 'unknown') filename = decodeURIComponent(filename);
      }
    } catch (e) {
      console.warn("Failed to resolve asset source", e);
    }
  }
  
  
  const hasMaskBottom = typeof patch.maskBottom === 'number';
  const hasMaskTop = typeof patch.maskTop === 'number';
  const maskBottomVal = hasMaskBottom ? (patch.maskBottom ?? 0) : 0;
  const maskTopVal = hasMaskTop ? (patch.maskTop ?? 0) : 0;
  const hasMask = hasMaskBottom || hasMaskTop;

  const hasMaskLeft = typeof patch.maskLeft === 'number';
  const hasMaskRight = typeof patch.maskRight === 'number';
  const maskLeftVal = hasMaskLeft ? (patch.maskLeft ?? 0) : 0;
  const maskRightVal = hasMaskRight ? (patch.maskRight ?? 0) : 0;
  const hasHorizMask = hasMaskLeft || hasMaskRight;

  const visibleRatio = hasMask ? Math.max(0.01, (100 - maskBottomVal - maskTopVal) / 100) : 1;
  const maskHeight = hasMask ? `${100 - maskBottomVal - maskTopVal}%` : '100%';
  const maskTopPercent = hasMaskTop ? `${maskTopVal}%` : '0%';
  const imgHeight = hasMask ? `${100 / visibleRatio}%` : '100%';
  const imgTopPercent = hasMaskTop ? `-${maskTopVal / visibleRatio}%` : '0%';

  const visibleHorizRatio = hasHorizMask ? Math.max(0.01, (100 - maskLeftVal - maskRightVal) / 100) : 1;
  const maskWidth = hasHorizMask ? `${100 - maskLeftVal - maskRightVal}%` : '100%';
  const maskLeftPercent = hasMaskLeft ? `${maskLeftVal}%` : '0%';
  const imgWidth = hasHorizMask ? `${100 / visibleHorizRatio}%` : '100%';
  const imgLeftPercent = hasHorizMask ? `-${maskLeftVal / visibleHorizRatio}%` : '0%';

  const viewTransform: any[] = [
    { translateX: finalX },
    { translateY: finalY },
    { scale: finalScale },
    ...(patch.scaleX ? [{ scaleX: patch.scaleX }] : []),
    ...(patch.rotation ? [{ rotate: `${patch.rotation}deg` }] : []),
  ];
  const anchorOriginMap: Record<string, string> = {
    center: 'center center',
    top: 'top center',
    bottom: 'bottom center',
    left: 'center left',
    right: 'center right',
  };
  const transformOriginStyle = patch.anchor && anchorOriginMap[patch.anchor]
    ? { transformOrigin: anchorOriginMap[patch.anchor] }
    : {};

  return (
    <View style={customStyle ? { ...customStyle, transform: viewTransform, ...(transformOriginStyle as any) } : {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: zIndex,
      transform: viewTransform,
      ...(transformOriginStyle as any),
    }} pointerEvents="none">
      <View style={{ width: maskWidth as any, left: maskLeftPercent as any, height: maskHeight as any, top: maskTopPercent as any, overflow: 'hidden' }}>
        <Image 
          source={patch.source}
          fadeDuration={0}
          style={{
            width: imgWidth as any,
            left: imgLeftPercent as any,
            height: imgHeight as any,
            top: imgTopPercent as any,
            ...((isDebugBox && borderColor !== 'transparent') || isAlignmentDebug ? { borderWidth: 1, borderColor } : {})
          }}
          resizeMode="contain"
        />
      </View>

      {isDebugBox && (name || patch.id) && (
        <View style={{
          position: 'absolute',
          top: 10 + (debugIndex * 45), // Stagger vertically based on render index
          left: 20,
          backgroundColor: 'rgba(0,0,0,0.8)',
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 4
        }}>
          {isAlignmentDebug ? (
            <>
              <Text style={{ color: 'white', fontSize: 11, fontWeight: 'bold' }}>
                {patch.id?.split('_')[1] || patch.category} | Size: {currentSize}
              </Text>
              <Text style={{ color: borderColor, fontSize: 11, fontWeight: 'bold' }}>
                {patch.part} | z={zIndex}
              </Text>
              <Text style={{ color: 'white', fontSize: 10 }}>
                x:{finalX} y:{finalY} s:{finalScale.toFixed(2)}
              </Text>
              <Text style={{ color: 'yellow', fontSize: 10 }}>
                {imgDim.w} x {imgDim.h}
              </Text>
            </>
          ) : (
            <>
              <Text style={{ color: 'white', fontSize: 11, fontWeight: 'bold' }}>
                [{name || patch.id}] z:{zIndex}
              </Text>
              <Text style={{ color: 'white', fontSize: 10 }}>
                x:{patch.xOffset || 0} y:{patch.yOffset || 0} s:{patch.scale || patch.scaleX || 1}
              </Text>
            </>
          )}
        </View>
      )}
    </View>
  );
});

const AvatarCanvas = () => {
  const { 
    selectedCombo, selectedProducts, size, setSize, bodyType, showDebug, avatarUri, avatarMetadata,
    isDraping, setIsDraping, patchVersion, bumpPatchVersion,
    dynamicInner, dynamicTop, dynamicBottom, dynamicShoes, dynamicGoggles, dynamicCap, dynamicCategoryItems,
    setDynamicInner, setDynamicTop, setDynamicBottom, setDynamicShoes, setDynamicGoggles, setDynamicCap, setDynamicCategoryItems
  } = useAvatar();
  const [containerWidth, setContainerWidth] = useState(0);
  
  const [tuneCategory, setTuneCategory] = useState('shirt');
  const [tunePart, setTunePart] = useState('tummy');
  const [tuneX, setTuneX] = useState(0);
  const [tuneY, setTuneY] = useState(0);
  const [tuneScale, setTuneScale] = useState(0);
  const [tuneRotation, setTuneRotation] = useState(0);
  const [customImgUrl, setCustomImgUrl] = useState('');
  const [newRoleName, setNewRoleName] = useState('');
  const [editorStatus, setEditorStatus] = useState<string | null>(null);



  // If custom generated avatar is active, we don't render preset bodies
  let allPatches: any[] = [];

  // Function to compute dynamic layout absolute position styles for custom face-swapped avatar overlays
  const getCustomOverlayStyle = (patch: any) => {
    if (!avatarMetadata || containerWidth <= 0) return null;
    try {
      let origW = 1100;
      let origH = 2955;
      
      if (patch.isRemote) {
        origW = patch.dimensions?.w || 1100;
        origH = patch.dimensions?.h || 2955;
      } else {
        const asset = resolveAssetSourceSafe(patch.source);
        if (asset && asset.width && asset.height) {
          origW = asset.width;
          origH = asset.height;
        } else {
          // Local src/assets patches are 1042x2955; match backend/main.py placement (offset_x=29, offset_y=0)
          origW = 1042;
          origH = 2955;
        }
      }

      const scaleFactor = avatarMetadata.scale_factor;
      const targetW = Math.floor(avatarMetadata.crop_w * scaleFactor);
      const S_layout = containerWidth / targetW;

      let yCanvas = 0;
      
      if (patch.isRemote) {
        const file = (patch.id || '').split('/').pop()?.toLowerCase() || '';
        if (origH < 1000) {
          if (file.includes('goggles')) {
            yCanvas = avatarMetadata.crop_y + 160;
          } else if (file.includes('cap')) {
            yCanvas = avatarMetadata.crop_y - 20;
          } else if (
            /^(c|bp|sh|jk|j|tie|scarf|button|ltu|f|s|m|a|h|ex)/.test(file) ||
            file.includes('tie') ||
            file.includes('scarf') ||
            file.includes('jacket') ||
            file.includes('black') ||
            file.includes('brown')
          ) {
            if (!file.startsWith('bptm')) {
              yCanvas = avatarMetadata.crop_y;
            }
          }
        }
      } else {
        if (origH < 1000) {
          if (patch.category === 'glasses' || patch.part === 'glasses') {
            yCanvas = avatarMetadata.crop_y + 160;
          } else if (patch.category === 'caps' || patch.part === 'cap') {
            yCanvas = avatarMetadata.crop_y - 20;
          } else if (
            patch.part === 'collar' ||
            patch.part === 'back' ||
            patch.part === 'cuff' ||
            patch.part === 'back_cuff' ||
            patch.part === 'shoulder' ||
            patch.part === 'sleeve' ||
            patch.part === 'back_sleeve' ||
            patch.part === 'torso' ||
            patch.part === 'tummy' ||
            patch.part === 'buttons' ||
            patch.part === 'main' ||
            patch.category === 'ties' ||
            patch.category === 'tie' ||
            patch.category === 'scarves' ||
            patch.category === 'scarf' ||
            patch.category === 'jackets' ||
            patch.category === 'jacket'
          ) {
            yCanvas = avatarMetadata.crop_y;
          }
        }
      }

      const width = origW * scaleFactor * S_layout;
      const height = origH * scaleFactor * S_layout;
      const left = (((1100 - origW) / 2 - avatarMetadata.crop_x) * scaleFactor) * S_layout;
      const top = (avatarMetadata.start_y + (yCanvas - avatarMetadata.crop_y) * scaleFactor) * S_layout;

      return {
        position: 'absolute' as const,
        left,
        top,
        width,
        height,
        zIndex: patch.zIndex ?? patch.z,
      };
    } catch (e) {
      console.warn("Failed resolving assets dynamically", e);
      return null;
    }
  };

  // Preload all size assets for equipped items & body size presets in the background
  useEffect(() => {
    const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    const CATEGORIES = ['tshirt', 'shirt', 'trouser', 'belt', 'shorts', 'sweater', 'coat', 'jacket', 'tie', 'scarf', 'shoes', 'cap', 'bag', 'watch', 'glasses'];
    const sourcesToPreload = new Set<any>();

    ALL_SIZES.forEach(sz => {
      // Body size patches
      const bPatches = getBodyPatches(sz);
      bPatches.forEach(p => {
        if (p.source) sourcesToPreload.add(p.source);
      });

      // Garment patches for resolved outfit at size sz
      const outfit = resolveCombo(selectedCombo, selectedProducts, sz);
      if (outfit) {
        const hasJk = !!((outfit as any).jacket || (outfit as any).coat);
        CATEGORIES.forEach(category => {
          const garment = (outfit as any)[category];
          if (garment && garment.id) {
            const patches = getGarmentPatches(category, garment.id, garment.variant || 'normal', sz, bodyType, hasJk);
            patches.forEach(p => {
              if (p.source) sourcesToPreload.add(p.source);
            });
          }
        });
      }

      // Preload dynamic items at size sz
      const dynamicItems = [
        dynamicInner && { cat: (dynamicInner as any).category || 'tshirt', id: typeof dynamicInner === 'string' ? dynamicInner : (dynamicInner as any).id, variant: (dynamicInner as any).variant || 'normal' },
        dynamicTop && { cat: (dynamicTop as any).category || 'shirt', id: typeof dynamicTop === 'string' ? dynamicTop : (dynamicTop as any).id, variant: (dynamicTop as any).variant || 'buttoned_tucked' },
        dynamicBottom && { cat: (dynamicBottom as any).category || 'trouser', id: typeof dynamicBottom === 'string' ? dynamicBottom : (dynamicBottom as any).id, variant: (dynamicBottom as any).variant || 'normal' },
        dynamicShoes && { cat: (dynamicShoes as any).category || 'shoes', id: typeof dynamicShoes === 'string' ? dynamicShoes : (dynamicShoes as any).id, variant: (dynamicShoes as any).variant || 'normal' },
        dynamicGoggles && { cat: (dynamicGoggles as any).category || 'glasses', id: typeof dynamicGoggles === 'string' ? dynamicGoggles : (dynamicGoggles as any).id, variant: (dynamicGoggles as any).variant || 'normal' },
        dynamicCap && { cat: (dynamicCap as any).category || 'cap', id: typeof dynamicCap === 'string' ? dynamicCap : (dynamicCap as any).id, variant: (dynamicCap as any).variant || 'normal' },
      ].filter(Boolean) as { cat: string; id: string; variant: string }[];

      dynamicItems.forEach(({ cat, id, variant }) => {
        if (id) {
          const dynPatches = getGarmentPatches(cat, id, variant, sz, bodyType);
          dynPatches.forEach(p => {
            if (p.source) sourcesToPreload.add(p.source);
          });
        }
      });
    });

    sourcesToPreload.forEach(source => {
      try {
        if (typeof source === 'number') {
          const asset = resolveAssetSourceSafe(source);
          if (asset && asset.uri) {
            Image.prefetch(asset.uri);
          }
        } else if (typeof source === 'object' && source?.uri) {
          Image.prefetch(source.uri);
        }
      } catch (e) {
        // Silently ignore prefetch failures
      }
    });
  }, [selectedCombo, selectedProducts, bodyType, dynamicInner, dynamicTop, dynamicBottom, dynamicShoes, dynamicGoggles, dynamicCap]);

  const { sortedPatches, outfitNotAvailable } = useMemo(() => {
    const bodyPatches = avatarUri ? [] : getBodyPatches(size).map(p => ({ ...p, type: 'body' }));
    const resolvedOutfit = resolveCombo(selectedCombo, selectedProducts, size);

    if (selectedCombo && resolvedOutfit === null) {
      return { sortedPatches: [], outfitNotAvailable: true };
    }

    let garmentPatches: any[] = [];
    const occludedParts = new Set<string>();

    const activeOutfit: Record<string, any> = resolvedOutfit ? { ...resolvedOutfit } : {};

    // Incorporate dynamic wardrobe items if equipped
    if (dynamicTop) {
      const topCat = (dynamicTop as any).category || 'shirt';
      const topId = typeof dynamicTop === 'string' ? dynamicTop : ((dynamicTop as any).id || 'dynamic-top');
      activeOutfit[topCat] = { id: topId, variant: (dynamicTop as any).variant || 'buttoned_tucked' };
    }
    if (dynamicBottom) {
      const bottomId = typeof dynamicBottom === 'string' ? dynamicBottom : ((dynamicBottom as any).id || 'dynamic-bottom');
      activeOutfit.trouser = { id: bottomId, variant: (dynamicBottom as any).variant || 'normal' };
    }
    if (dynamicInner) {
      const innerId = typeof dynamicInner === 'string' ? dynamicInner : ((dynamicInner as any).id || 'dynamic-inner');
      activeOutfit.tshirt = { id: innerId, variant: (dynamicInner as any).variant || 'untucked' };
    }
    if (dynamicShoes) {
      const shoesId = typeof dynamicShoes === 'string' ? dynamicShoes : ((dynamicShoes as any).id || 'dynamic-shoes');
      activeOutfit.shoes = { id: shoesId };
    }
    if (dynamicGoggles) {
      const gogId = typeof dynamicGoggles === 'string' ? dynamicGoggles : ((dynamicGoggles as any).id || 'dynamic-goggles');
      activeOutfit.glasses = { id: gogId };
    }
    if (dynamicCap) {
      const capId = typeof dynamicCap === 'string' ? dynamicCap : ((dynamicCap as any).id || 'dynamic-cap');
      activeOutfit.cap = { id: capId };
    }

    if (Object.keys(activeOutfit).length > 0) {
      const hasJacket = !!(activeOutfit.jacket || activeOutfit.coat || activeOutfit.sweater);
      ['tshirt', 'shirt', 'trouser', 'belt', 'shorts', 'sweater', 'coat', 'jacket', 'tie', 'scarf', 'shoes', 'cap', 'bag', 'watch', 'glasses'].forEach(category => {
        const garment = activeOutfit[category];
        if (garment) {
          // Custom uploaded-photo avatars always use A/FACE.webp (M head geometry) for all body sizes
          const effectiveSize = (avatarMetadata && (category === 'cap' || category === 'glasses')) ? 'M' : size;
          const patches = getGarmentPatches(category, (garment as any).id, (garment as any).variant || 'normal', effectiveSize, bodyType, hasJacket);
          const adjustedPatches = patches.map(p => {
            if (avatarMetadata && category === 'cap') return { ...p, category, yOffset: -3 };
            if (avatarMetadata && category === 'glasses') return { ...p, category, yOffset: -2 };
            return { ...p, category };
          });
          garmentPatches = [...garmentPatches, ...adjustedPatches];
          
          // Add patch-level occlusions
          patches.forEach(p => {
            if (p.occludes) {
              p.occludes.forEach(part => occludedParts.add(part));
            }
          });
        }
      });

      if (activeOutfit.shirt && activeOutfit.tshirt) {
        ['tshirt_shoulder', 'tshirt_back', 'tshirt_sleeve'].forEach(p => occludedParts.add(p));
        const shirtVariant = ((activeOutfit.shirt as any).variant || 'buttoned_tucked') as string;
        if (shirtVariant.startsWith('buttoned') || activeOutfit.tie) {
          occludedParts.add('tshirt_torso');
          occludedParts.add('tshirt_tuck_torso');
        } else {
          garmentPatches = garmentPatches.map(p =>
            p.category === 'tshirt' && (p.part === 'torso' || p.part === 'tuck_torso')
              ? { ...p, maskLeft: 40, maskRight: 40 }
              : p
          );
        }
      }
      if (activeOutfit.tie) {
        occludedParts.add('shirt_buttons');
      }

      if (activeOutfit.jacket?.id === 'grey-sweater' || activeOutfit.sweater?.id === 'grey-sweater') {
        if (activeOutfit.scarf) {
          // Scarf drapes OVER the crewneck grey-sweater (240-245) rather than behind it (230)
          garmentPatches = garmentPatches.map(p =>
            p.category === 'scarf' ? { ...p, z: 248, zIndex: undefined } : p
          );
        }
        if (activeOutfit.shirt) {
          // Show the equipped shirt's own collar (at z=239 inside the sweater crewneck),
          // its fitted wrist cuffs (for full-sleeve shirts, without back_cuff flare),
          // and its curved bottom hem below the sweater.
          ['shirt_shoulder', 'shirt_back_sleeve', 'shirt_buttons', 'shirt_cuff', 'shirt_back_cuff'].forEach(p => occludedParts.add(p));
          occludedParts.add('jacket_shirt_neck');
          occludedParts.add('sweater_shirt_neck');
          occludedParts.delete('shirt_collar');
          occludedParts.delete('shirt_back');

          const shirtId = (activeOutfit.shirt as any).id;
          const isHalfSleeve = resolveSleeveType(shirtId) === 'half';
          if (isHalfSleeve) {
            occludedParts.add('shirt_sleeve');
          } else {
            // Override default jacket occludes from patchResolver so fitted wrist cuffs stay visible
            occludedParts.delete('shirt_sleeve');
          }

          // For L/XL/XXL buttoned_tucked full-sleeve shirts, patchResolver emits shirt_tummy instead of shirt_torso.
          const hasShirtTorso = garmentPatches.some(p => p.category === 'shirt' && p.part === 'torso');
          if (hasShirtTorso) {
            occludedParts.add('shirt_tummy');
          } else {
            occludedParts.delete('shirt_tummy');
          }

          const isXL = size === 'XL' || size === 'XXL';
          const cuffMaskTop = isXL ? 46 : 49;
          const cuffYOffset = 3;
          const cuffScaleXMap: Record<string, number> = { XS: 1.0, S: 1.0, M: 0.995, L: 0.99, XL: 1.0, XXL: 1.01 };
          const collarScaleXMap: Record<string, number> = { XS: 1.0, S: 1.0, M: 1.0, L: 1.0, XL: 1.02, XXL: 1.03 };
          const hemScaleXMap: Record<string, number> = { XS: 1.01, S: 1.01, M: 1.01, L: 1.05, XL: 1.06, XXL: 1.09 };
          const hemSource = SHIRT_LOOSE_HEM_ASSETS[shirtId];

          garmentPatches = garmentPatches.map(p => {
            if ((p.category === 'jacket' || p.category === 'sweater') && p.part === 'back') {
              // Keep sweater's back patch behind shirt_back (bp12/bp3) so the white inner collar band shows behind the neck
              return { ...p, z: -1, zIndex: undefined };
            }
            if (p.category !== 'shirt') return p;
            if (p.part === 'back') {
              return {
                ...p,
                z: 0,
                zIndex: undefined,
                yOffset: (p.yOffset || 0) + 1,
                scaleX: collarScaleXMap[size] ?? (p.scaleX || 1.0),
              };
            }
            if (p.part === 'collar') {
              return {
                ...p,
                z: 239,
                zIndex: undefined,
                maskBottom: 72,
                yOffset: (p.yOffset || 0) + 1,
                scaleX: collarScaleXMap[size] ?? (p.scaleX || 1.0),
              };
            }
            if (!isHalfSleeve && p.part === 'sleeve') {
              return {
                ...p,
                maskTop: cuffMaskTop,
                yOffset: (p.yOffset || 0) + cuffYOffset,
                scaleX: cuffScaleXMap[size] ?? 1.0,
              };
            }
            if ((p.part === 'torso' || (!hasShirtTorso && p.part === 'tummy')) && hemSource) {
              return {
                ...p,
                source: hemSource,
                z: 205,
                zIndex: undefined,
                maskTop: 45,
                maskBottom: undefined,
                xOffset: 0,
                yOffset: 0,
                scale: 1,
                scaleX: hemScaleXMap[size] ?? 1.01,
              };
            }
            return p;
          });
        } else {
          occludedParts.add('jacket_shirt_neck');
          occludedParts.add('sweater_shirt_neck');
        }
      }

      // When an untucked outer top (t-shirt, closed untucked shirt, sweater, or closed jacket/coat)
      // covers the waist, clip the trouser/shorts waistband & belt-loop ("hook") area and belt so
      // they never poke out on the left/right edges across any size (S-XXL).
      const hasSweater =
        activeOutfit.jacket?.id === 'grey-sweater' || activeOutfit.sweater?.id === 'grey-sweater';
      const hasClosedJacket =
        (!!activeOutfit.jacket &&
          activeOutfit.jacket.id !== 'grey-sweater' &&
          ((activeOutfit.jacket as any).variant || 'normal') !== 'unbuttoned_untucked') ||
        (!!activeOutfit.coat &&
          ((activeOutfit.coat as any).variant || 'normal') !== 'unbuttoned_untucked');
      const shirtVar = ((activeOutfit.shirt as any)?.variant || 'buttoned_tucked') as string;
      const isShirtTucked = !!activeOutfit.shirt && (shirtVar.startsWith('buttoned') || !!activeOutfit.tie);
      const hasClosedUntuckedShirt =
        !!activeOutfit.shirt && shirtVar === 'untucked' && !activeOutfit.tie;
      const tshirtVar = ((activeOutfit.tshirt as any)?.variant || 'untucked') as string;
      const hasUntuckedTshirt =
        !!activeOutfit.tshirt && !tshirtVar.startsWith('buttoned') && !isShirtTucked;

      if (hasSweater || hasClosedJacket || hasClosedUntuckedShirt || hasUntuckedTshirt) {
        const waistMaskTop = hasClosedJacket || hasUntuckedTshirt || hasClosedUntuckedShirt ? 48 : 46;
        garmentPatches = garmentPatches.map(p => {
          if (
            ((p.category === 'trouser' || p.category === 'shorts') &&
              (p.part === 'torso' || p.part === 'tummy')) ||
            p.category === 'belt'
          ) {
            return {
              ...p,
              maskTop: Math.max(p.maskTop ?? 0, waistMaskTop),
            };
          }
          return p;
        });
      }
    }

    const sorted = [
      ...bodyPatches.filter(p => {
        // Map body part IDs (like "AA") to GARMENT_META tags (like "body_tummy")
        const mappedKeys = Object.entries(BODY_PART_MAPPING)
          .filter(([k, v]) => v === p.id)
          .map(([k]) => `body_${k}`);
        return !mappedKeys.some(k => occludedParts.has(k)) && !occludedParts.has(p.id!);
      }),
      ...garmentPatches.filter(p => !occludedParts.has(`${p.category}_${p.part}`) && (SHOW_TUMMY || p.part !== 'tummy')),
    ].sort((a, b) => {
      const az = a.zIndex ?? a.z;
      const bz = b.zIndex ?? b.z;
      if (az !== bz) return az - bz;

      // When sorting patches in the same category with identical z-index (e.g. tshirt at z: 110),
      // enforce user's exact top-to-bottom sequence:
      // 1 tummy, 2 chest, 3 neckline, 4 arms fitted for jacket, 5 normal arms, 6 shoulder, 7 tuck torso, 8 torso
      if (a.category === 'tshirt' && b.category === 'tshirt') {
        const TSHIRT_ORDER: Record<string, number> = {
          tummy: 1,
          chest: 2,
          neck: 3,
          neckline: 3,
          fitted_arms: 4,
          arms_fitted: 4,
          fitted_sleeve: 4,
          sleeve: 5,
          arms: 5,
          shoulder: 6,
          tuck_torso: 7,
          tuck: 7,
          torso: 8,
        };
        const aOrder = TSHIRT_ORDER[a.part] || 50;
        const bOrder = TSHIRT_ORDER[b.part] || 50;
        return aOrder - bOrder;
      }

      // Enforce user's exact Shirt sequence for identical z-index tie-breaking:
      // 1 back, 2 cuff, 3 back_sleeve, 4 torso, 5 tummy, 6 buttons, 7 shoulder, 8 sleeve, 9 collar
      if (a.category === 'shirt' && b.category === 'shirt') {
        const SHIRT_ORDER: Record<string, number> = {
          back: 1,
          cuff: 2,
          back_cuff: 2,
          back_sleeve: 3,
          torso: 4,
          tummy: 5,
          buttons: 6,
          shoulder: 7,
          sleeve: 8,
          collar: 9,
        };
        const aOrder = SHIRT_ORDER[a.part] || 50;
        const bOrder = SHIRT_ORDER[b.part] || 50;
        return aOrder - bOrder;
      }

      // Enforce sequential trouser draping: 1 torso, 2 leg/legs, 3 tummy
      if (a.category === 'trouser' && b.category === 'trouser') {
        const TROUSER_ORDER: Record<string, number> = {
          torso: 1,
          legs: 2,
          leg: 2,
          tummy: 3,
        };
        return (TROUSER_ORDER[a.part] || 50) - (TROUSER_ORDER[b.part] || 50);
      }

      return 0;
    });

    return { sortedPatches: sorted, outfitNotAvailable: false };
  }, [selectedCombo, selectedProducts, size, bodyType, avatarUri, avatarMetadata, patchVersion, dynamicInner, dynamicTop, dynamicBottom, dynamicShoes, dynamicGoggles, dynamicCap]);

  const [displayedPatches, setDisplayedPatches] = useState<any[]>([]);
  const [isInitialReady, setIsInitialReady] = useState<boolean>(false);

  // Double-buffer patches: keep the currently dressed outfit visible until all new patches
  // are preloaded & decoded, then swap atomically with zero draping/nude flash.
  useEffect(() => {
    if (!sortedPatches || sortedPatches.length === 0) {
      setDisplayedPatches([]);
      setIsInitialReady(true);
      setIsDraping(false);
      return;
    }

    let isCancelled = false;

    const preloadSource = (src: any) =>
      new Promise<void>((resolve) => {
        if (!src) {
          resolve();
          return;
        }
        try {
          const uri = typeof src === 'object' && src?.uri ? src.uri : resolveAssetSourceSafe(src)?.uri;
          if (uri) {
            if (typeof window !== 'undefined' && (window as any).Image) {
              const img = new (window as any).Image();
              img.src = uri;
              const done = () => resolve();
              if (img.complete) {
                if (typeof img.decode === 'function') {
                  img.decode().then(done).catch(done);
                } else {
                  done();
                }
              } else {
                img.onload = () => {
                  if (typeof img.decode === 'function') {
                    img.decode().then(done).catch(done);
                  } else {
                    done();
                  }
                };
                img.onerror = done;
              }
            } else if (typeof Image.prefetch === 'function') {
              Image.prefetch(uri).then(() => resolve()).catch(() => resolve());
            } else {
              resolve();
            }
          } else {
            resolve();
          }
        } catch (e) {
          resolve();
        }
      });

    const preloadPromises = sortedPatches.map(p => preloadSource(p.source));
    if (avatarUri) {
      preloadPromises.push(preloadSource({ uri: avatarUri }));
    }

    const safetyTimeout = new Promise<void>(resolve => setTimeout(resolve, 1500));

    Promise.race([Promise.all(preloadPromises), safetyTimeout]).then(() => {
      if (!isCancelled) {
        setDisplayedPatches(sortedPatches);
        setIsInitialReady(true);
        setIsDraping(false);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [sortedPatches, avatarUri]);

  if (outfitNotAvailable) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Outfit not available for {size}</Text>
      </View>
    );
  }

  allPatches = displayedPatches.length > 0 ? displayedPatches : sortedPatches;

  const dynamicAspectRatio = 1100 / 3000;

  return (
    <View style={styles.container}>
      <View 
        style={[styles.virtualCanvas, { aspectRatio: dynamicAspectRatio, opacity: isInitialReady ? 1 : 0 }]}
        onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
      >
        {/* Render base custom avatar face-swapped background under clothing patches */}
        {avatarUri && (
          <Image 
            source={{ uri: avatarUri }} 
            fadeDuration={0}
            style={[StyleSheet.absoluteFill, { zIndex: 5 }]} 
            resizeMode="contain"
          />
        )}

        {/* Unified Render Pipeline */}
        {allPatches.map((patch, index) => {
          return (
            <SimplePatch 
              key={patch.id || `patch-${index}`} 
              patch={patch} 
              showDebug={showDebug} 
              currentSize={size} 
              debugIndex={index} 
              tuning={{ category: tuneCategory, part: tunePart, x: tuneX, y: tuneY, scale: tuneScale }} 
            />
          );
        })}

        {/* SHOW_ANCHORS Reference Lines */}
        {showDebug && SHOW_ANCHORS && (
          <View style={StyleSheet.absoluteFill} pointerEvents="none">
            {/* Head Anchor (Red) */}
            <View style={{ position: 'absolute', top: '18%', left: 0, right: 0, height: 2, backgroundColor: 'rgba(255,0,0,0.7)', borderStyle: 'dashed' }} />
            {/* Waist Anchor (Blue) */}
            <View style={{ position: 'absolute', top: '45%', left: 0, right: 0, height: 2, backgroundColor: 'rgba(0,0,255,0.7)', borderStyle: 'dashed' }} />
            {/* Hip Anchor (Purple) */}
            <View style={{ position: 'absolute', top: '55%', left: 0, right: 0, height: 2, backgroundColor: 'rgba(128,0,128,0.7)', borderStyle: 'dashed' }} />
            {/* Knee Anchor (Orange) */}
            <View style={{ position: 'absolute', top: '75%', left: 0, right: 0, height: 2, backgroundColor: 'rgba(255,165,0,0.7)', borderStyle: 'dashed' }} />
            {/* Ankle Anchor (Yellow) */}
            <View style={{ position: 'absolute', top: '92%', left: 0, right: 0, height: 2, backgroundColor: 'rgba(255,255,0,0.7)', borderStyle: 'dashed' }} />
            {/* Foot Reference (Green) */}
            <View style={{ position: 'absolute', top: '98%', left: 0, right: 0, height: 2, backgroundColor: 'rgba(0,128,0,0.7)' }} />
          </View>
        )}

        {/* SHOW_MEASUREMENTS Panel */}
        {showDebug && SHOW_MEASUREMENTS && (
          <View style={{
            position: 'absolute',
            top: 100,
            left: 20,
            backgroundColor: 'rgba(255,255,255,0.9)',
            padding: 10,
            borderRadius: 8,
            zIndex: 300,
            width: 250,
            shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, elevation: 4
          }}>
            <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 5 }}>Current Size: {size}</Text>
            
            <Text style={{ fontWeight: 'bold', marginTop: 10, color: 'red' }}>Body Layers:</Text>
            {allPatches.filter(p => p.type === 'body' && (p.id === BODY_PART_MAPPING.torso || p.id === BODY_PART_MAPPING.tummy || p.id === BODY_PART_MAPPING.leg)).map(p => (
              <Text key={p.id} style={{ fontSize: 12 }}>• {p.id} patch</Text>
            ))}

            <Text style={{ fontWeight: 'bold', marginTop: 10, color: 'blue' }}>Garments:</Text>
            {allPatches.filter(p => p.type !== 'body').map((p, i) => (
              <Text key={`g-${i}`} style={{ fontSize: 12 }}>• {p.id || p.name || p.part}</Text>
            ))}
          </View>
        )}

        {/* Live Patch Editor Panel */}
        {showDebug && (() => {
          const activeGarmentId = selectedProducts[tuneCategory] || '';
          const activeVariant = tuneCategory === 'shirt'
            ? (selectedProducts.tshirt ? 'unbuttoned_untucked' : 'buttoned_tucked')
            : tuneCategory === 'tshirt' ? 'untucked' : 'normal';
          const categoryParts = Array.from(new Set(
            sortedPatches.filter((p: any) => p.category === tuneCategory).map((p: any) => p.part)
          ));
          const currentPatch = sortedPatches.find((p: any) => p.category === tuneCategory && p.part === tunePart);

          return (
            <View style={{
              position: 'absolute',
              top: 16,
              right: 16,
              backgroundColor: 'rgba(255,255,255,0.96)',
              padding: 10,
              borderRadius: 8,
              zIndex: 400,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              elevation: 4,
              maxWidth: 270,
            }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 4, fontSize: 12 }}>
                Patch Editor ({tuneCategory}: {activeGarmentId || 'combo'} / {size})
              </Text>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6 }}>
                {['shirt', 'tshirt', 'trouser', 'jacket', 'shoes', 'cap', 'glasses', 'scarf', 'tie'].map(cat => (
                  <TouchableOpacity key={cat} onPress={() => { setTuneCategory(cat); setEditorStatus(null); }} style={{ paddingHorizontal: 5, paddingVertical: 2, backgroundColor: tuneCategory === cat ? '#111' : '#e5e7eb', margin: 1, borderRadius: 4 }}>
                    <Text style={{ color: tuneCategory === cat ? '#fff' : '#111', fontSize: 9 }}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6 }}>
                {(categoryParts.length > 0 ? categoryParts : ['torso', 'tummy', 'sleeve', 'collar', 'back', 'main']).map((part: any) => (
                  <TouchableOpacity key={part} onPress={() => { setTunePart(part); setTuneX(0); setTuneY(0); setTuneScale(0); setTuneRotation(0); }} style={{ padding: 4, backgroundColor: tunePart === part ? '#000' : '#ddd', margin: 2, borderRadius: 4 }}>
                    <Text style={{ color: tunePart === part ? '#fff' : '#000', fontSize: 10 }}>{part}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {['X', 'Y', 'Scale', 'Rot'].map(axis => {
                const val = axis === 'X' ? tuneX : axis === 'Y' ? tuneY : axis === 'Scale' ? tuneScale : tuneRotation;
                const setVal = axis === 'X' ? setTuneX : axis === 'Y' ? setTuneY : axis === 'Scale' ? setTuneScale : setTuneRotation;
                const step = axis === 'Scale' ? 0.02 : axis === 'Rot' ? 5 : 2;
                return (
                  <View key={axis} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                    <Text style={{ width: 40, fontWeight: 'bold', fontSize: 11 }}>{axis}:</Text>
                    <TouchableOpacity onPress={() => setVal((v: number) => v - step)} style={{ paddingHorizontal: 10, paddingVertical: 2, backgroundColor: '#e5e7eb', borderRadius: 4 }}>
                      <Text style={{ fontWeight: 'bold' }}>-</Text>
                    </TouchableOpacity>
                    <Text style={{ marginHorizontal: 8, width: 42, textAlign: 'center', fontSize: 11 }}>{axis === 'Scale' ? val.toFixed(2) : val}</Text>
                    <TouchableOpacity onPress={() => setVal((v: number) => v + step)} style={{ paddingHorizontal: 10, paddingVertical: 2, backgroundColor: '#e5e7eb', borderRadius: 4 }}>
                      <Text style={{ fontWeight: 'bold' }}>+</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}

              <TextInput
                value={customImgUrl}
                onChangeText={setCustomImgUrl}
                placeholder="Image URL / URI to replace or add"
                style={{ borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 4, padding: 4, fontSize: 10, marginTop: 4 }}
              />
              <TextInput
                value={newRoleName}
                onChangeText={setNewRoleName}
                placeholder="New role name (optional, e.g. pocket)"
                style={{ borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 4, padding: 4, fontSize: 10, marginTop: 4 }}
              />

              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>
                <TouchableOpacity
                  onPress={() => {
                    const gId = activeGarmentId || currentPatch?.id?.split('_')?.[1];
                    if (!gId) return;
                    const res = setPatchOverride(tuneCategory, gId, activeVariant, size, tunePart, {
                      x: (currentPatch?.xOffset || 0) + tuneX,
                      y: (currentPatch?.yOffset || 0) + tuneY,
                      scale: (currentPatch?.scale || 1) + tuneScale,
                      rotation: (currentPatch?.rotation || 0) + tuneRotation,
                    });
                    if (res.isValid) {
                      setTuneX(0); setTuneY(0); setTuneScale(0); setTuneRotation(0);
                      bumpPatchVersion();
                      setEditorStatus(`Saved ${tunePart}`);
                    } else {
                      setEditorStatus(res.errors[0]);
                    }
                  }}
                  style={{ backgroundColor: '#16a34a', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}
                >
                  <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>Save</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    const gId = activeGarmentId || currentPatch?.id?.split('_')?.[1];
                    if (!gId || !customImgUrl.trim()) return;
                    const role = newRoleName.trim();
                    const res = role
                      ? addNewPatchToConfig(tuneCategory, gId, activeVariant, size, role, { source: customImgUrl.trim(), zIndex: 230 })
                      : replacePatchAsset(tuneCategory, gId, activeVariant, size, tunePart, customImgUrl.trim());
                    if (res.isValid) {
                      if (role) setTunePart(role);
                      setCustomImgUrl(''); setNewRoleName('');
                      bumpPatchVersion();
                      setEditorStatus(role ? `Added ${role}` : `Replaced ${tunePart}`);
                    } else {
                      setEditorStatus(res.errors[0]);
                    }
                  }}
                  style={{ backgroundColor: '#2563eb', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}
                >
                  <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>{newRoleName.trim() ? 'Add Patch' : 'Replace Img'}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    const gId = activeGarmentId || currentPatch?.id?.split('_')?.[1];
                    if (!gId) return;
                    const res = removePatchFromConfig(tuneCategory, gId, activeVariant, size, tunePart);
                    bumpPatchVersion();
                    setEditorStatus(res.warnings[0] || `Removed ${tunePart}`);
                  }}
                  style={{ backgroundColor: '#dc2626', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}
                >
                  <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>Remove</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    const gId = activeGarmentId || currentPatch?.id?.split('_')?.[1];
                    if (!gId) return;
                    restoreGarmentDefaults(tuneCategory, gId);
                    setTuneX(0); setTuneY(0); setTuneScale(0); setTuneRotation(0);
                    bumpPatchVersion();
                    setEditorStatus('Restored defaults');
                  }}
                  style={{ backgroundColor: '#f59e0b', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}
                >
                  <Text style={{ color: '#fff', fontSize: 10, fontWeight: 'bold' }}>Restore</Text>
                </TouchableOpacity>
              </View>

              {editorStatus && (
                <Text style={{ marginTop: 4, fontSize: 10, color: '#334155' }}>{editorStatus}</Text>
              )}
            </View>
          );
        })()}

        {/* Head Anchor Debug Dot */}
        {showDebug && (
          <View style={{
            position: 'absolute',
            top: '18%', // Approx head center
            left: '50%',
            width: 10,
            height: 10,
            marginLeft: -5,
            marginTop: -5,
            backgroundColor: 'red',
            borderRadius: 5,
            zIndex: 100
          }} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  canvas: {
    flex: 1,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    fontWeight: '600',
  },
  virtualCanvas: {
    width: '100%',
    height: '100%',
    maxWidth: 600,
    aspectRatio: 1100 / 3000,
    position: 'relative',
  },
  loaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 500,
    borderRadius: 16,
  },
  loaderCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  loaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e293b',
    letterSpacing: 0.3,
  },
});

export default AvatarCanvas;
