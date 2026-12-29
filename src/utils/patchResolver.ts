export const BODY_PART_MAPPING = {
  face: "A",
  tummy: "AA",
  chest: "B",
  neck: "C",
  hand: "D",
  arms: "E",
  shoulder: "Shl",
  torso: "F",
  leg: "G",
  feet: "H",
};


export interface PatchLayer {
  source: any;
  zIndex: number;
  name?: string;
  type?: string;
  yOffset?: number;
  xOffset?: number;
  scale?: number;
  id?: string;
  scaleX?: number;
}

export interface AvatarConfig {
  bodyShape: 'B1' | 'B2' | 'B3' | 'B4' | 'B5' | 'B6';
  torso: 'F1' | 'F2' | 'F3' | 'F4' | 'F5' | 'F6';
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'A' | 'H';
  chest: string;
  leftArm: string;
  rightArm: string;
  neck: string;
  shoulders: string;
  legs: string;
  tummy?: string;
}

export const DEFAULT_CONFIG: AvatarConfig = {
  bodyShape: 'B1',
  torso: 'F1',
  size: 'M',
  chest: 'B1',
  leftArm: 'D1',
  rightArm: 'E1',
  neck: 'C1',
  shoulders: 'SHL1',
  legs: 'L1',
  tummy: 'AA1'
};

export const BODY_PRESETS: Record<string, AvatarConfig> = {
  S: { bodyShape: 'B1', torso: 'F1', size: 'S', chest: 'B1-F1-S', leftArm: 'D1-S', rightArm: 'E1-S', neck: 'C3', shoulders: 'SHL4', legs: 'G1', tummy: 'AA1' },
  M: { bodyShape: 'B2', torso: 'F2', size: 'M', chest: 'B2-F2-M', leftArm: 'D2-M', rightArm: 'E2-M', neck: 'C2', shoulders: 'SHL2', legs: 'G2', tummy: 'AA2' },
  L: { bodyShape: 'B3', torso: 'F3', size: 'L', chest: 'B3-F3-A', leftArm: 'D3-A', rightArm: 'E3-A', neck: 'C3', shoulders: 'SHL3', legs: 'G3', tummy: 'AA3' },
  XL: { bodyShape: 'B4', torso: 'F4', size: 'XL', chest: 'B4-F4-A', leftArm: 'D3-A', rightArm: 'E3-A', neck: 'C3', shoulders: 'SHL4', legs: 'G3', tummy: 'AA4' },
  XXL: { bodyShape: 'B5', torso: 'F5', size: 'XXL', chest: 'B5-F5-H', leftArm: 'D4-H', rightArm: 'E4-H', neck: 'C3', shoulders: 'SHL4', legs: 'G3', tummy: 'AA5' }
};

export const validateBodyFamily = (config: AvatarConfig) => { return true; };
export const validateConfig = (config: AvatarConfig | string) => { return typeof config === 'string' ? BODY_PRESETS[config] || DEFAULT_CONFIG : config; };

export const ASSET_MAP: Record<string, any> = {
  "B1-F1-S": require("../assets/bodies/Light-M Body Male light brown/B/B1 flat/B1-F1-S.webp"),
  "B1-F1-M": require("../assets/bodies/Light-M Body Male light brown/B/B1 flat/B1-F1-M.webp"),
  "B1-F1-A": require("../assets/bodies/Light-M Body Male light brown/B/B1 flat/B1-F1-A.webp"),
  "B1-F1-H": require("../assets/bodies/Light-M Body Male light brown/B/B1 flat/B1-F1-H.webp"),
  "B2-F2-S": require("../assets/bodies/Light-M Body Male light brown/B/B2 rectangle/B2-F2-S.webp"),
  "B2-F2-M": require("../assets/bodies/Light-M Body Male light brown/B/B2 rectangle/B2-F2-M.webp"),
  "B2-F2-A": require("../assets/bodies/Light-M Body Male light brown/B/B2 rectangle/B2-F2-A.webp"),
  "B2-F2-H": require("../assets/bodies/Light-M Body Male light brown/B/B2 rectangle/B2-F2-H.webp"),
  "B3-F3-S": require("../assets/bodies/Light-M Body Male light brown/B/B3 trapzoid/B3-F3-S.webp"),
  "B3-F3-M": require("../assets/bodies/Light-M Body Male light brown/B/B3 trapzoid/B3-F3-M.webp"),
  "B3-F3-A": require("../assets/bodies/Light-M Body Male light brown/B/B3 trapzoid/B3-F3-A.webp"),
  "B3-F3-H": require("../assets/bodies/Light-M Body Male light brown/B/B3 trapzoid/B3-F3-H.webp"),
  "B4-F4-S": require("../assets/bodies/Light-M Body Male light brown/B/B4 triangle/B4-F4-S.webp"),
  "B4-F4-M": require("../assets/bodies/Light-M Body Male light brown/B/B4 triangle/B4-F4-M.webp"),
  "B4-F4-A": require("../assets/bodies/Light-M Body Male light brown/B/B4 triangle/B4-F4-A.webp"),
  "B4-F4-H": require("../assets/bodies/Light-M Body Male light brown/B/B4 triangle/B4-F4-H.webp"),
  "B5-F5-S": require("../assets/bodies/Light-M Body Male light brown/B/B5 oval/B5-F5-S.webp"),
  "B5-F5-M": require("../assets/bodies/Light-M Body Male light brown/B/B5 oval/B5-F5-M.webp"),
  "B5-F5-A": require("../assets/bodies/Light-M Body Male light brown/B/B5 oval/B5-F5-A.webp"),
  "B5-F5-H": require("../assets/bodies/Light-M Body Male light brown/B/B5 oval/B5-F5-H.webp"),
  "B6-F6-S": require("../assets/bodies/Light-M Body Male light brown/B/B6 inverted/B6-F6-S.webp"),
  "B6-F6-M": require("../assets/bodies/Light-M Body Male light brown/B/B6 inverted/B6-F6-M.webp"),
  "B6-F6-A": require("../assets/bodies/Light-M Body Male light brown/B/B6 inverted/B6-F6-A.webp"),
  "B6-F6-H": require("../assets/bodies/Light-M Body Male light brown/B/B6 inverted/B6-F6-H.webp"),

  "FACE": require("../assets/bodies/Light-M Body Male light brown/A/FACE.webp"),
  "AA1": require("../assets/bodies/Light-M Body Male light brown/AA/AA1.webp"),
  "AA2": require("../assets/bodies/Light-M Body Male light brown/AA/AA2.webp"),
  "AA3": require("../assets/bodies/Light-M Body Male light brown/AA/AA3.webp"),
  "AA4": require("../assets/bodies/Light-M Body Male light brown/AA/AA4.webp"),
  "AA5": require("../assets/bodies/Light-M Body Male light brown/AA/AA5.webp"),
  "TC": require("../assets/bodies/Light-M Body Male light brown/AA/TC.webp"),
  "C1": require("../assets/bodies/Light-M Body Male light brown/C/C1.webp"),
  "C2": require("../assets/bodies/Light-M Body Male light brown/C/C2.webp"),
  "C3": require("../assets/bodies/Light-M Body Male light brown/C/C3.webp"),
  "D1-S": require("../assets/bodies/Light-M Body Male light brown/D/D1-S.webp"),
  "D2-M": require("../assets/bodies/Light-M Body Male light brown/D/D2-M.webp"),
  "D3-A": require("../assets/bodies/Light-M Body Male light brown/D/D3-A.webp"),
  "D4-H": require("../assets/bodies/Light-M Body Male light brown/D/D4-H.webp"),
  "E1-S": require("../assets/bodies/Light-M Body Male light brown/E/E1-S.webp"),
  "E2-M": require("../assets/bodies/Light-M Body Male light brown/E/E2-M.webp"),
  "E3-A": require("../assets/bodies/Light-M Body Male light brown/E/E3-A.webp"),
  "E4-H": require("../assets/bodies/Light-M Body Male light brown/E/E4-H.webp"),
  "F1": require("../assets/bodies/Light-M Body Male light brown/F/F1.webp"),
  "F2": require("../assets/bodies/Light-M Body Male light brown/F/F2.webp"),
  "F3": require("../assets/bodies/Light-M Body Male light brown/F/F3.webp"),
  "F4": require("../assets/bodies/Light-M Body Male light brown/F/F4.webp"),
  "F5": require("../assets/bodies/Light-M Body Male light brown/F/F5.webp"),
  "F6": require("../assets/bodies/Light-M Body Male light brown/F/F6.webp"),
  "G1": require("../assets/bodies/Light-M Body Male light brown/G/G1.webp"),
  "G2": require("../assets/bodies/Light-M Body Male light brown/G/G2.webp"),
  "G3": require("../assets/bodies/Light-M Body Male light brown/G/G3.webp"),
  "PATCH-LEG": require("../assets/bodies/Light-M Body Male light brown/G/patch-leg.webp"),
  "H1": require("../assets/bodies/Light-M Body Male light brown/H/H1.webp"),
  "SHL1": require("../assets/bodies/Light-M Body Male light brown/Shoulder/Shl1.webp"),
  "SHL2": require("../assets/bodies/Light-M Body Male light brown/Shoulder/Shl2.webp"),
  "SHL3": require("../assets/bodies/Light-M Body Male light brown/Shoulder/Shl3.webp"),
  "SHL4": require("../assets/bodies/Light-M Body Male light brown/Shoulder/Shl4.webp"),
};


export const BODY_SIZE_ASSETS: Record<string, any> = {
  XS: require("../assets/bodies/BODY_SIZE/skinny-1.png"),
  S: require("../assets/bodies/BODY_SIZE/skinny-1.png"),
  M: require("../assets/bodies/BODY_SIZE/medium-1.png"),
  L: require("../assets/bodies/BODY_SIZE/large-1.png"),
  XL: require("../assets/bodies/BODY_SIZE/xl-1.png"),
  XXL: require("../assets/bodies/BODY_SIZE/Xll-1.png"),
  OBESE: require("../assets/bodies/BODY_SIZE/obese.png"),
};

export const getBodyPatches = (
  rawConfig?: AvatarConfig | string,
): PatchLayer[] => {
  let sizeKey = 'M';

  if (typeof rawConfig === "string") {
    sizeKey = rawConfig.toUpperCase();
  } else if (rawConfig && rawConfig.size) {
    sizeKey = rawConfig.size.toUpperCase();
  }

  const source = BODY_SIZE_ASSETS[sizeKey] || BODY_SIZE_ASSETS['M'];

  return [
    {
      source,
      zIndex: 1,
      id: "body_full",
      name: "full_body",
      type: "body",
    },
  ];
};

import { ImageSourcePropType } from "react-native";
import { GARMENT_META } from "../config/garments";
import { resolveSleeveType, resolveCollarType, resolveShirtPartTransform } from "./fittingEngine";
import { getGarmentOverrides, mergePatchConfig, AnchorPreset } from "./patchManager";

export class InvalidPatchCombinationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidPatchCombinationError";
  }
}

export const CLOTHING_ASSET_MAP: Record<string, any> = {
  trouser: {
    'black-trouser': {
      'normal': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/mid/legs/bl1.png'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/mid/torso/bt1.png'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/mid/legs/bl2.png'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/mid/tummy/tm2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/mid/torso/bt2.png'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/mid/legs/bl3.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/mid/tummy/tm3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/mid/torso/bt3.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/mid/legs/bl4.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
          tummy: { source: require('../assets/clothes/trousers/mid/tummy/tm4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/mid/torso/bt4.png'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          legs: { source: require('../assets/clothes/trousers/mid/legs/bl4.png'), transform: { x: 0, y: -12, scale: 1, scaleX: 1.07 } },
          tummy: { source: require('../assets/clothes/trousers/mid/tummy/tm4.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } },
          torso: { source: require('../assets/clothes/trousers/mid/torso/bt5.png'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } }
        }
      },
      'low': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/low/legs/bl1l.png'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/low/torso/bt1l.png'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/low/legs/bl2l.png'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/low/tummy/tm2l.png'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/low/torso/bt2l.png'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/low/legs/bl3l.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/low/tummy/tm3l.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/low/torso/bt3l.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/low/legs/bl4l.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
          tummy: { source: require('../assets/clothes/trousers/low/tummy/tm4l.png'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/low/torso/bt4l.png'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          legs: { source: require('../assets/clothes/trousers/low/legs/bl4l.png'), transform: { x: 0, y: -12, scale: 1, scaleX: 1.07 } },
          tummy: { source: require('../assets/clothes/trousers/low/tummy/tm4l.png'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } },
          torso: { source: require('../assets/clothes/trousers/low/torso/bt5l.png'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } }
        }
      }
    },
    'jeans': {
      'normal': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/legs/bl1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/torso/bt1.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/legs/bl2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/tummy/tm2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/torso/bt2.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/legs/bl2.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/tummy/tm2.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/torso/bt2.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/legs/bl4.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/tummy/tm4.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/torso/bt4.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/tummy/tm4.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.095 } },
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/legs/bl4.avif'), transform: { x: 0, y: -14, scale: 1, scaleX: 1.03 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/mid/torso/bt5.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.095 } }
        }
      },
      'low': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/low/legs/bl1l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/low/torso/bt1l.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/low/legs/bl2l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/low/tummy/tm2l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/low/torso/bt2l.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/low/legs/bl2l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/low/tummy/tm2l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/low/torso/bt2l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/low/legs/bl4l.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/low/tummy/tm4l.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/low/torso/bt4l.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          legs: { source: require('../assets/clothes/trousers/normal jeans avif update/low/legs/bl4l.avif'), transform: { x: 0, y: -14, scale: 1, scaleX: 1.03 } },
          tummy: { source: require('../assets/clothes/trousers/normal jeans avif update/low/tummy/tm4l.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.095 } },
          torso: { source: require('../assets/clothes/trousers/normal jeans avif update/low/torso/t5l.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.095 } }
        }
      }
    },
    'white-cargo': {
      'normal': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/legs/bl1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/torso/bt1.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/legs/bl2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/tummy/tm2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/torso/bt2.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/legs/bl3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/tummy/tm3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/torso/bt3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/legs/bl4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/tummy/tm4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/torso/bt4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/legs/bl4.avif'), transform: { x: 0, y: -12, scale: 1, scaleX: 1.07 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/tummy/tm4.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/mid/torso/bt5.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } }
        }
      },
      'low': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/legs/bl1l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/torso/bt1l.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/legs/bl2l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/tummy/tm2l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/torso/bt2l.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/legs/bl3l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/tummy/tm3l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/torso/bt3l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/legs/bl4l.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/tummy/tm4l.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/torso/bt4l.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          legs: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/legs/bl4l.avif'), transform: { x: 0, y: -12, scale: 1, scaleX: 1.07 } },
          tummy: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/tummy/tm4l.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } },
          torso: { source: require('../assets/clothes/trousers/white cargo short normal avif/low/torso/bt5l.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } }
        }
      }
    },
    'white-linen-trouser': {
      'normal': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/leg/g1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/torso/bt1.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/leg/g2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/tummy/tm2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/torso/bt2.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/leg/g3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/tummy/tm3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/torso/bt3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/leg/g4.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/tummy/tm4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/torso/bt4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/leg/g4.avif'), transform: { x: 0, y: -12, scale: 1, scaleX: 1.07 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/tummy/tm4.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/mid/torso/bt5.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } }
        }
      },
      'low': {
        'S': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/legs/bl1l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/torso/bt1l.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/legs/bl2l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/tummy/tm2l.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/torso/bt2l.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/legs/bl3l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/tummy/tm3l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/torso/bt3l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/legs/bl4l.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/tummy/tm4l.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/torso/bt4l.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          legs: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/legs/bl4l.avif'), transform: { x: 0, y: -12, scale: 1, scaleX: 1.07 } },
          tummy: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/tummy/tm4l.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } },
          torso: { source: require('../assets/clothes/trousers/normal trouser white linen avif/low/torso/bt5l.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } }
        }
      }
    }
  },

  tshirt: {
    "white-tshirt": {
      untucked: {
        XS: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh3.avif"),
            transform: { x: 0, y: -1.5, scale: 1.005, scaleX: 1.015 },
            maskBottom: 70
          },
          torso: {
            source: require("../assets/clothes/normal white t-shirt avif/torso/f1.avif"),
            transform: { x: 0, y: -1.5, scale: 1.015, scaleX: 1.05 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -3, scale: 1, scaleX: 1.015 }
          }
        },
        S: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh3.avif"),
            transform: { x: 0, y: -1.5, scale: 1.005, scaleX: 1.015 },
            maskBottom: 70
          },
          torso: {
            source: require("../assets/clothes/normal white t-shirt avif/torso/f1.avif"),
            transform: { x: 0, y: -1.5, scale: 1.015, scaleX: 1.05 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -3, scale: 1, scaleX: 1.015 }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh2.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.005 },
            maskBottom: 70
          },
          torso: {
            source: require("../assets/clothes/normal white t-shirt avif/torso/f3.avif"),
            transform: { x: 0, y: -1, scale: 1.01, scaleX: 1.03 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -2.5, scale: 1, scaleX: 1 }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh3.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.01 },
            maskBottom: 70
          },
          torso: {
            source: require("../assets/clothes/normal white t-shirt avif/torso/f3.avif"),
            transform: { x: 0, y: -1, scale: 1.01, scaleX: 1.055 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -2.5, scale: 1, scaleX: 1 }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh1.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.02 },
            maskBottom: 70
          },
          torso: {
            source: require("../assets/clothes/normal white t-shirt avif/torso/f4.avif"),
            transform: { x: 0, y: -1, scale: 1.01, scaleX: 1.085 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -1.5, scale: 1, scaleX: 1.06 }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh4.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.04 },
            maskBottom: 70
          },
          torso: {
            source: require("../assets/clothes/normal white t-shirt avif/torso/f5.avif"),
            transform: { x: 0, y: -1, scale: 1.01, scaleX: 1.115 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -1.5, scale: 1, scaleX: 1.08 }
          }
        }
      },
      buttoned_tucked: {
        XS: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh3.avif"),
            transform: { x: 0, y: -1.5, scale: 1.005, scaleX: 1.015 },
            maskBottom: 70
          },
          tuck_torso: {
            source: require("../assets/clothes/normal white t-shirt avif/tuck/t1.webp"),
            transform: { x: 0, y: -1.5, scale: 1.015, scaleX: 1.05 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -3, scale: 1, scaleX: 1.015 }
          }
        },
        S: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh3.avif"),
            transform: { x: 0, y: -1.5, scale: 1.005, scaleX: 1.015 },
            maskBottom: 70
          },
          tuck_torso: {
            source: require("../assets/clothes/normal white t-shirt avif/tuck/t1.webp"),
            transform: { x: 0, y: -1.5, scale: 1.015, scaleX: 1.05 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -3, scale: 1, scaleX: 1.015 }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh2.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.005 },
            maskBottom: 70
          },
          tuck_torso: {
            source: require("../assets/clothes/normal white t-shirt avif/tuck/t3.webp"),
            transform: { x: 0, y: -1, scale: 1.01, scaleX: 1.03 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -2.5, scale: 1, scaleX: 1 }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh3.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.01 },
            maskBottom: 70
          },
          tuck_torso: {
            source: require("../assets/clothes/normal white t-shirt avif/tuck/t3.webp"),
            transform: { x: 0, y: -1, scale: 1.01, scaleX: 1.075 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -2.5, scale: 1, scaleX: 1 }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh4.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.02 },
            maskBottom: 70
          },
          tuck_torso: {
            source: require("../assets/clothes/normal white t-shirt avif/tuck/t4.webp"),
            transform: { x: 0, y: 0, scale: 1.01, scaleX: 1.115 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -1.5, scale: 1, scaleX: 1.06 }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/normal white t-shirt avif/sh4.avif"),
            transform: { x: 0, y: -1, scale: 1, scaleX: 1.04 },
            maskBottom: 70
          },
          tuck_torso: {
            source: require("../assets/clothes/normal white t-shirt avif/tuck/t5.webp"),
            transform: { x: 0, y: -1, scale: 1.01, scaleX: 1.14 }
          },
          back: {
            source: require("../assets/clothes/normal white t-shirt avif/back patch/bpal.avif"),
            transform: { x: 0, y: -1.5, scale: 1, scaleX: 1.08 }
          }
        }
      }
    },
  },
  shirt: {
    "notch-collar-powder-pink": {
      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/mid tuck torso/t1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tuck tummy/tmy1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/mid tuck torso/t2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tuck tummy/tmy2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/mid tuck torso/t3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tuck tummy/tmy3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1.02 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01, scaleX: 1.1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 0.5, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/mid tuck torso/t4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tuck tummy/tmy4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/mid tuck torso/t5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tuck tummy/tmy5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.05 },
          },

          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open tummy fitted/a2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open tummy fitted/a4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open tummy fitted/a5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh1.avif"),
            transform: { x: 0, y: 0, scale: 0.99, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
    },
    "notch-collar-pumpkin": {
      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/mid tuck torso/t1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tuck tummy/tmy1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/mid tuck torso/t2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tuck tummy/tmy2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/mid tuck torso/t3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tuck tummy/tmy3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1.02 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01, scaleX: 1.1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 0.5, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/mid tuck torso/t4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tuck tummy/tmy4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 0.5 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/mid tuck torso/t5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.05 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1.01 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tuck tummy/tmy4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.05 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open tummy fitted/a2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open tummy fitted/a4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open tummy fitted/a5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
    },
    "notch-collar-butter-yellow": {
      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/mid tuck torso/t1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tuck tummy/tmy1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/mid tuck torso/t2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tuck tummy/tmy2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/mid tuck torso/t3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tuck tummy/tmy3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1.02 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01, scaleX: 1.1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 0.5, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/mid tuck torso/t4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tuck tummy/tmy4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 0.5, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/mid tuck torso/t5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.05 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.05 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tuck tummy/tmy5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.05 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open tummy fitted/a2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open tummy fitted/a4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open tummy fitted/a5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
    },
    "white-shirt": {

      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/mid tuck torso/t1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tuck tummy/tmy1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.15 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01, scaleX: 1.10 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/mid tuck torso/t2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tuck tummy/tmy2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01, scaleX: 1.1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/mid tuck torso/t3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tuck tummy/tmy3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1.02 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1.01, scaleX: 1.12 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 0.5, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/mid tuck torso/t4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
            maskBottom: 10,
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tuck tummy/tmy4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.12 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 0.1, scaleX: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/mid tuck torso/t5.avif"),
            transform: {
              x: 0, y: 0, scale: 1, scaleX: 1.12
            },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tuck tummy/tmy5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.12 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttontu.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.12 },
          },
        },
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open tummy fitted/a2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar_button: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttonc.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar_button: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttonc.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open tummy fitted/a3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar_button: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttonc.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.08 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.08 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.08 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open tummy fitted/a4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.08 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar_button: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttonc.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 },
          },
          tummy: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open tummy fitted/a5.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          buttons: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/Notch Collar neck/c1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          collar_button: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/button/buttonc.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/s1.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh2.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/m1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/a1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh4.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.08 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.08 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.08 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 },
          },
          torso: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/front open style patch/op123456.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 },
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/normal half slv/h1.avif"),
            transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 },
          },
          back: {
            source: require("../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif"),
            transform: { x: 0, y: 0, scale: 1 },
          },
        }
      }
    },
    "blue-linen-shirt": {
      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"), transform: { x: 0, y: 0, scale: 1, scaleX: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck torso/t1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck tummy/tmy1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.01
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh2.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck torso/t2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck tummy/tmy2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck torso/t3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck tummy/tmy3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.02
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh1.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck torso/t4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck tummy/tmy4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },

          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh1.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck torso/t5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/tuck tummy/tmy5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,

            }
          },

          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        }
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open tummy fitted/aa1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh2.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh4.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open tummy fitted/a4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,

            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/open tummy fitted/a5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 0.99
            }
          }
        }
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh2.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh4.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,

            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 0
            }
          },
        }
      }
    },
    "olive-linen-shirt": {
      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1, scaleX: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck torso/t1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck tummy/tmy1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.01
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck torso/t2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck tummy/tmy2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck torso/t3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck tummy/tmy3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.02
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck torso/t4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck tummy/tmy4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },

          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck torso/t5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/tuck tummy/tmy5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,

            }
          },

          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        }
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open tummy fitted/a2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open tummy fitted/a4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/open tummy fitted/a5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        }
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        }
      }
    },
    "black-linen-shirt": {
      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1, scaleX: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck torso/t1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.045
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck tummy/tmy2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.01
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck torso/t2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck tummy/tmy2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck torso/t3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck tummy/tmy3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.02
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck torso/t4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck tummy/tmy4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },

          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck torso/t5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.05
            },
            maskBottom: 10
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/tuck tummy/tmy5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,

            }
          },

          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        }
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open tummy fitted/a2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open tummy fitted/a4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/open tummy fitted/a5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        }
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        }
      }
    },
    "dawn-blue-linen-shirt": {
      buttoned_tucked: {
        S: {
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck torso/t1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 }
          },

          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck tummy/tmy1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        M: {
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck torso/t2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            }
          },
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            }
          },

          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck tummy/tmy2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 0.9,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        L: {
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck torso/t3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },

          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck tummy/tmy3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.02
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        XL: {
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck torso/t4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },

          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck tummy/tmy4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck torso/t5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.12
            }
          },
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },

          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tuck tummy/tmy5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        }
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open tummy fitted/a2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open tummy fitted/a4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open tummy fitted/a5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/mandarin Collar neck/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        }
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
        }
      }
    },
    "white-linen-shirt": {
      buttoned_tucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh3.avif"), transform: { x: 0, y: -1.5, scale: 1, scaleX: 1.04 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck torso/t1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.09
            },
            maskBottom: 10
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck tummy/tmy1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 1.5,
              scale: 1,
              scaleX: 0.97
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic white shirt/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01,
              scaleX: 1
            }
          }
        },
        M: {
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck torso/t2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.02
            },
            maskBottom: 10
          },
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh2.avif"),
            transform: {
              x: 0,
              y: -2,
              scale: 1,
              scaleX: 1.02
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },



          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck tummy/tmy2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp3.avif"),
            transform: {
              x: 0,
              y: 1,
              scale: 1.01,
              scaleX: 0.99
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic white shirt/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        L: {

          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck torso/t3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            },
            maskBottom: 10
          },
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh3.avif"),
            transform: {
              x: 0,
              y: -1.5,
              scale: 1,
              scaleX: 1.01
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: -1,
              scale: 1.015,
              scaleX: 0.985
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck tummy/tmy3.avif"),
            transform: {
              x: 0,
              y: 2,
              scale: 1,
              scaleX: 1.05
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp3.avif"),
            transform: {
              x: 0,
              y: 1,
              scale: 1.01,
              scaleX: 0.99
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic white shirt/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01
            }
          }
        },
        XL: {

          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck torso/t4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            },
            maskBottom: 10
          },
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck tummy/tmy4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },


          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },

          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp3.avif"),
            transform: {
              x: 0,
              y: 1,
              scale: 1.01,
              scaleX: 0.98
            }
          },
          buttons: {
            source: require("../assets/clothes/shirts/classic white shirt/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1.01,
              scaleX: 1
            }
          }
        },
        XXL: {

          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck torso/t5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.05
            },
            maskBottom: 10
          },
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/tuck tummy/tmy5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },


          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp3.avif"),
            transform: {
              x: 0,
              y: 1,
              scale: 1.01,
              scaleX: 0.98
            }
          },

          buttons: {
            source: require("../assets/clothes/shirts/classic white shirt/button/buttontu.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,

            }
          }

        }
      },
      untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/open torso fitted/f1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/open tummy fitted/a2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/open torso fitted/f2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/open torso fitted/f3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/open tummy fitted/a3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh4.avif"),
            transform: {
              x: 0,
              y: -1.5,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/open torso fitted/f4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/open tummy fitted/a4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1
            }
          }
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh4.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.05
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/open torso fitted/f5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.05
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.05
            }
          },
          tummy: {
            source: require("../assets/clothes/shirts/classic white shirt/open tummy fitted/a5.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.05
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.08
            }
          },
          collar: {
            source: require("../assets/clothes/shirts/classic white shirt/Classic Collar neck/c3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.05
            }
          }
        }
      },
      unbuttoned_untucked: {
        S: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh3.avif"), transform: { x: 0, y: 0, scale: 1 }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/s1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
        },
        M: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh2.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/m1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
        },
        L: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/a1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
        },
        XL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh4.avif"),
            transform: {
              x: 0,
              y: -1.5,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
        },
        XXL: {
          shoulder: {
            source: require("../assets/clothes/shirts/classic white shirt/sh3.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          torso: {
            source: require("../assets/clothes/shirts/classic white shirt/front open style patch/op123456.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          sleeve: {
            source: require("../assets/clothes/shirts/classic white shirt/normal full slv/h1.avif"),
            transform: {
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1.03
            }
          },
          back: {
            source: require("../assets/clothes/shirts/classic white shirt/back patch/bp12.avif"),
            transform: {
              x: 3,
              y: 2,
              scale: 1,
              scaleX: 0.98
            }
          },
        }
      }
    },

  }

  , shoes: {
    'formal-black-shoes': {
      'normal': {
        'S': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: -6, scale: 1.035, scaleX: 1.03 } } },
        'XXL': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: -30, scale: 1.10, scaleX: 0.98 } } },
      }
    },
    'black-shoes': {
      'normal': {
        'S': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/Shoes/black shoes.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } } },
      }
    },
    'brown-shoes': {
      'normal': {
        'S': { main: { source: require('../assets/accessories/Shoes/brown shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/Shoes/brown shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/Shoes/brown shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/Shoes/brown shoes.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/Shoes/brown shoes.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } } },
      }
    },
    'red-shoes': {
      'normal': {
        'S': { main: { source: require('../assets/accessories/Shoes/red shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/Shoes/red shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/Shoes/red shoes.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/Shoes/red shoes.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/Shoes/red shoes.png'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } } },
      }
    },
  },
  watch: {
    'watch': {
      'normal': {
        'S': { main: { source: require('../assets/accessories/watch & bag/watch-s-m-a.png') } },
        'M': { main: { source: require('../assets/accessories/watch & bag/watch-s-m-a.png') } },
        'L': { main: { source: require('../assets/accessories/watch & bag/watch-s-m-a.png') } },
        'XL': { main: { source: require('../assets/accessories/watch & bag/watch-hy.png'), transform: { x: 0, y: 2, scale: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/watch & bag/watch-hy.png'), transform: { x: 0, y: 2, scale: 1 } } },
      }
    }
  },
  bag: {
    'bag': {
      'normal': {
        'S': { main: { source: require('../assets/accessories/watch & bag/bag-s-m-a.png') } },
        'M': { main: { source: require('../assets/accessories/watch & bag/bag-s-m-a.png') } },
        'L': { main: { source: require('../assets/accessories/watch & bag/bag-s-m-a.png') } },
        'XL': { main: { source: require('../assets/accessories/watch & bag/bag-hy.png') } },
        'XXL': { main: { source: require('../assets/accessories/watch & bag/bag-hy.png') } },
      }
    }
  },
  cap: {
    'cap': {
      'normal': {
        'XS': { main: { source: require('../assets/accessories/cap/hcap.png') } },
        'S': { main: { source: require('../assets/accessories/cap/hcap.png') } },
        'M': { main: { source: require('../assets/accessories/cap/mcap.png') } },
        'L': { main: { source: require('../assets/accessories/cap/mcap.png') } },
        'XL': { main: { source: require('../assets/accessories/cap/scap.png') } },
        'XXL': { main: { source: require('../assets/accessories/cap/scap.png') } },
      }
    },
    'red-cap': {
      'normal': {
        'XS': { main: { source: require('../assets/accessories/cap/scap.png'), transform: { x: 0, y: -6, scale: 1.015 } } },
        'S': { main: { source: require('../assets/accessories/cap/scap.png'), transform: { x: 0, y: -6, scale: 1.015 } } },
        'M': { main: { source: require('../assets/accessories/cap/mcap.png'), transform: { x: 0, y: -6, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/cap/mcap.png'), transform: { x: 0, y: -6, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/cap/hcap.png'), transform: { x: 0, y: 1, scale: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/cap/hcap.png'), transform: { x: 0, y: 2, scale: 1 } } },
      }
    }
  },
  scarf: {
    'scarf': {
      'normal': {
        'S': { main: { source: require('../assets/accessories/scarf/hscarf.png') } },
        'M': { main: { source: require('../assets/accessories/scarf/mscarf.png') } },
        'L': { main: { source: require('../assets/accessories/scarf/mscarf.png') } },
        'XL': { main: { source: require('../assets/accessories/scarf/sscarf.png') } },
        'XXL': { main: { source: require('../assets/accessories/scarf/sscarf.png') } },
      }
    }
  },
  glasses: {
    'goggles1': {
      'normal': {
        'XS': { main: { source: require('../assets/accessories/goggles1/hgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'S': { main: { source: require('../assets/accessories/goggles1/hgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/goggles1/mgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/goggles1/mgoggles.png'), transform: { x: -1, y: 0, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/goggles1/sgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/goggles1/sgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
      }
    },
    'goggles2': {
      'normal': {
        'XS': { main: { source: require('../assets/accessories/goggles2/hgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'S': { main: { source: require('../assets/accessories/goggles2/hgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/goggles2/mgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/goggles2/hgoggles.png'), transform: { x: -2, y: 0, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/goggles2/mgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/goggles2/mgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
      }
    },
    'goggles3': {
      'normal': {
        'XS': { main: { source: require('../assets/accessories/goggles3/hgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'S': { main: { source: require('../assets/accessories/goggles3/hgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/goggles3/mgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/goggles3/hgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/goggles3/mgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/goggles3/mgoggles.png'), transform: { x: 0, y: 0, scale: 1 } } },
      }
    }
  },
  jacket: {
    'cream-jacket': {
      normal: {
        S: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/close/jkf1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jks1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bnp.avif'), transform: { x: 0, y: 0, scale: 1 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bpal.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        M: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/close/jkf2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jkm1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bnp.avif'), transform: { x: 0, y: 0, scale: 1 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bpal.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        L: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/close/jkf3.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jka1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bnp.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 0.92 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk3.avif'), transform: { x: 0, y: 0, scale: 1 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bpal.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        XL: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh4.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/close/jkf4.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jkh1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bhy.avif'), transform: { x: 0, y: 2, scale: 1, scaleX: 0.92 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bphy.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        XXL: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh4.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/close/jkf5.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jkh1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bhy.avif'), transform: { x: 0, y: 2, scale: 1, scaleX: 0.94 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bphy.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1 } }
        }
      },
      unbuttoned_untucked: {
        S: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh4.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/open/jkfo1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jks1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bnp.avif'), transform: { x: 0, y: 0, scale: 1 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bpal.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        M: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh3.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/open/jkfo3.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jkm1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bnp.avif'), transform: { x: 0, y: 0, scale: 1 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk2.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 0.98 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bpal.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        L: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh3.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1.01 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/open/jkfo3.avif'), transform: { x: 0, y: 0, scale: 1 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jka1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bnp.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 0.92 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bpal.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        XL: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/open/jkfo4.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 0.96 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jkh1.avif'), transform: { x: 0, y: 0, scale: 1 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bhy.avif'), transform: { x: 0, y: 2, scale: 1, scaleX: 0.92 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 0.96 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bphy.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        XXL: {
          shoulder: { source: require('../assets/clothes/Cream Jacket png avif/jksh1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
          torso: { source: require('../assets/clothes/Cream Jacket png avif/open/jkfo5.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.05 } },
          sleeve: { source: require('../assets/clothes/Cream Jacket png avif/arms/jkh1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          back: { source: require('../assets/clothes/Cream Jacket png avif/bhy.avif'), transform: { x: 0, y: 2, scale: 1, scaleX: 0.94 } },
          collar: { source: require('../assets/clothes/Cream Jacket png avif/jk3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 0.98 } },
          cuff: { source: require('../assets/clothes/Cream Jacket png avif/arms/bphy.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 1 } }
        }
      }

    },
    'grey-sweater': {
      normal: {
        XS: {
          shoulder: { source: require('../assets/clothes/round neck grey sweater avif/ssh3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          torso: { source: require('../assets/clothes/round neck grey sweater avif/sf1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.025 } },
          shirt_neck: { source: require('../assets/clothes/round neck grey sweater avif/shirt neck/topn1.avif'), transform: { x: 0, y: 3, scale: 1, scaleX: 1.01 } },
          collar: { source: require('../assets/clothes/round neck grey sweater avif/sweater neck/sc2.avif'), transform: { x: 0, y: -1, scale: 1, scaleX: 1.02 } },
          sleeve: { source: require('../assets/clothes/round neck grey sweater avif/ss1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          back: { source: require('../assets/clothes/round neck grey sweater avif/back patch/bpal.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 0.99 } }
        },
        S: {
          shoulder: { source: require('../assets/clothes/round neck grey sweater avif/ssh3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          torso: { source: require('../assets/clothes/round neck grey sweater avif/sf1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.025 } },
          shirt_neck: { source: require('../assets/clothes/round neck grey sweater avif/shirt neck/topn1.avif'), transform: { x: 0, y: 3, scale: 1, scaleX: 1.01 } },
          collar: { source: require('../assets/clothes/round neck grey sweater avif/sweater neck/sc2.avif'), transform: { x: 0, y: -1, scale: 1, scaleX: 1.02 } },
          sleeve: { source: require('../assets/clothes/round neck grey sweater avif/ss1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          back: { source: require('../assets/clothes/round neck grey sweater avif/back patch/bpal.avif'), transform: { x: 0, y: -2, scale: 1, scaleX: 0.99 } }
        },
        M: {
          shoulder: { source: require('../assets/clothes/round neck grey sweater avif/ssh2.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          torso: { source: require('../assets/clothes/round neck grey sweater avif/sf2.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          shirt_neck: { source: require('../assets/clothes/round neck grey sweater avif/shirt neck/topn2.avif'), transform: { x: 0, y: 3, scale: 1, scaleX: 1.01 } },
          collar: { source: require('../assets/clothes/round neck grey sweater avif/sweater neck/sc2.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
          sleeve: { source: require('../assets/clothes/round neck grey sweater avif/sm1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
          back: { source: require('../assets/clothes/round neck grey sweater avif/back patch/bpal.avif'), transform: { x: 0, y: -1, scale: 1, scaleX: 0.99 } }
        },
        L: {
          shoulder: { source: require('../assets/clothes/round neck grey sweater avif/ssh3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
          torso: { source: require('../assets/clothes/round neck grey sweater avif/sf3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 } },
          shirt_neck: { source: require('../assets/clothes/round neck grey sweater avif/shirt neck/topn3.avif'), transform: { x: 0, y: 4, scale: 1, scaleX: 1.01 } },
          collar: { source: require('../assets/clothes/round neck grey sweater avif/sweater neck/sc3.avif'), transform: { x: 0, y: 2, scale: 1, scaleX: 1 } },
          sleeve: { source: require('../assets/clothes/round neck grey sweater avif/sa1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 0.995 } },
          back: { source: require('../assets/clothes/round neck grey sweater avif/back patch/bpal.avif'), transform: { x: 0, y: 1.5, scale: 1, scaleX: 0.985 } }
        },
        XL: {
          shoulder: { source: require('../assets/clothes/round neck grey sweater avif/ssh3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          torso: { source: require('../assets/clothes/round neck grey sweater avif/sf4.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.09 } },
          shirt_neck: { source: require('../assets/clothes/round neck grey sweater avif/shirt neck/topn3.avif'), transform: { x: 0, y: 4, scale: 1, scaleX: 1.02 } },
          collar: { source: require('../assets/clothes/round neck grey sweater avif/sweater neck/sc3.avif'), transform: { x: 0, y: 3, scale: 1, scaleX: 1.01 } },
          sleeve: { source: require('../assets/clothes/round neck grey sweater avif/sh1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.005 } },
          back: { source: require('../assets/clothes/round neck grey sweater avif/back patch/bpal.avif'), transform: { x: 0, y: 3.5, scale: 1, scaleX: 0.985 } }
        },
        XXL: {
          shoulder: { source: require('../assets/clothes/round neck grey sweater avif/ssh3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.055 } },
          torso: { source: require('../assets/clothes/round neck grey sweater avif/sf5.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.13 } },
          shirt_neck: { source: require('../assets/clothes/round neck grey sweater avif/shirt neck/topn3.avif'), transform: { x: 0, y: 4, scale: 1, scaleX: 1.03 } },
          collar: { source: require('../assets/clothes/round neck grey sweater avif/sweater neck/sc3.avif'), transform: { x: 0, y: 3, scale: 1, scaleX: 1.02 } },
          sleeve: { source: require('../assets/clothes/round neck grey sweater avif/sh1.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.015 } },
          back: { source: require('../assets/clothes/round neck grey sweater avif/back patch/bpal.avif'), transform: { x: 0, y: 3.5, scale: 1, scaleX: 0.985 } }
        }
      }
    }
  },
  tie: {
    'black-tie': {
      'normal': {
        'XS': { main: { source: require('../assets/accessories/tie/black_clean.png'), transform: { x: 0, y: -4, scale: 1 } } },
        'S': { main: { source: require('../assets/accessories/tie/black_clean.png'), transform: { x: 0, y: -4, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/tie/black_clean.png'), transform: { x: 0, y: -4, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/tie/black_clean.png'), transform: { x: 0, y: -4, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/tie/black_clean.png'), transform: { x: 0, y: -4, scale: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/tie/black_clean.png'), transform: { x: 0, y: -2, scale: 1 } } }
      }
    },
    'brown-tie': {
      'normal': {
        'XS': { main: { source: require('../assets/accessories/tie/brown.avif'), transform: { x: 0, y: -4, scale: 1 } } },
        'S': { main: { source: require('../assets/accessories/tie/brown.avif'), transform: { x: 0, y: -4, scale: 1 } } },
        'M': { main: { source: require('../assets/accessories/tie/brown.avif'), transform: { x: 0, y: -4, scale: 1 } } },
        'L': { main: { source: require('../assets/accessories/tie/brown.avif'), transform: { x: 0, y: -4, scale: 1 } } },
        'XL': { main: { source: require('../assets/accessories/tie/brown.avif'), transform: { x: 0, y: -4, scale: 1 } } },
        'XXL': { main: { source: require('../assets/accessories/tie/brown.avif'), transform: { x: 0, y: -4, scale: 1 } } }
      }
    }
  },
  belt: {
    'black-belt': {
      'normal': {
        'XS': {
          belt: { source: require('../assets/accessories/belt avif/torso/belt16.avif'), transform: { x: 0, y: 0, scale: 1 } },
          loop: { source: require('../assets/accessories/belt avif/torso/loop16.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'S': {
          belt: { source: require('../assets/accessories/belt avif/torso/belt16.avif'), transform: { x: 0, y: 0, scale: 1 } },
          loop: { source: require('../assets/accessories/belt avif/torso/loop16.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'M': {
          belt: { source: require('../assets/accessories/belt avif/tummy/belt-tmy2.avif'), transform: { x: 0, y: 0, scale: 1 } },
          loop: { source: require('../assets/accessories/belt avif/tummy/loop2.avif'), transform: { x: 0, y: 0, scale: 1 } }
        },
        'L': {
          belt: { source: require('../assets/accessories/belt avif/tummy/belt-tmy3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
          loop: { source: require('../assets/accessories/belt avif/tummy/loop3.avif'), transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } }
        },
        'XL': {
          belt: { source: require('../assets/accessories/belt avif/tummy/belt-tmy4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } },
          loop: { source: require('../assets/accessories/belt avif/tummy/loop4.avif'), transform: { x: 0, y: -4, scale: 1, scaleX: 1.06 } }
        },
        'XXL': {
          belt: { source: require('../assets/accessories/belt avif/tummy/belt-tmy4.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } },
          loop: { source: require('../assets/accessories/belt avif/tummy/loop4.avif'), transform: { x: 0, y: -10, scale: 1, scaleX: 1.095 } }
        }
      }
    }
  }
};


export interface RenderPatch {
  id: string;
  category: string;
  part: string;
  source: any;
  z: number;
  occludes?: string[];
  xOffset?: number;
  yOffset?: number;
  scale?: number;
  scaleX?: number;
  maskBottom?: number;
  maskTop?: number;
  maskLeft?: number;
  maskRight?: number;
  rotation?: number;
  anchor?: AnchorPreset;
  isCustomAdded?: boolean;
  isOverridden?: boolean;
}

/**
 * Universal Golden Shirt Draping Spec
 * Analyzed and extracted directly from 'dawn-blue-linen-shirt'.
 * Controls the exact transform, scale, scaleX, and maskBottom per size and variant.
 */
export interface PartDrapingRule {
  transform: { x: number; y: number; scale: number; scaleX?: number };
  maskBottom?: number;
}

export const SHIRT_DRAPING_RULES: Record<string, Record<string, Record<string, PartDrapingRule>>> = {
  buttoned_tucked: {
    S: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      buttons: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
    M: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 0.9, scaleX: 1 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      buttons: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
    L: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1.02 } },
      buttons: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
    XL: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      buttons: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XXL: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      buttons: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
  },
  untucked: {
    S: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    M: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    L: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XXL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
  },
  unbuttoned_untucked: {
    S: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
    },
    M: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
    },
    L: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XXL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back_sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: { x: 0, y: 0, scale: 1 } },
    },
  },
};

/**
 * Back sleeve assets for all wardrobe shirts across all sizes
 * bs1: XS / S, bm1: M, ba1: L (A), bh1: XL / XXL (H)
 */
export const SHIRT_BACK_SLEEVE_ASSETS: Record<string, Record<string, any>> = {
  'notch-collar-powder-pink': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/bh1.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/bh1.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/bh1.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/bh1.avif'),
  },
  'notch-collar-pumpkin': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/bh1.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/bh1.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/bh1.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/bh1.avif'),
  },
  'notch-collar-butter-yellow': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/bh1.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/bh1.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/bh1.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/bh1.avif'),
  },
  'white-shirt': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/bh1.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/bh1.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/bh1.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/bh1.avif'),
  },
  'blue-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/bh1.avif'),
    S: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/bh1.avif'),
    M: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/bh1.avif'),
    L: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/bh1.avif'),
  },
  'olive-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/bh1.avif'),
    S: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/bh1.avif'),
    M: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/bh1.avif'),
    L: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/bh1.avif'),
  },
  'black-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar shirt normal black avif/bh1.avif'),
    S: require('../assets/clothes/shirts/classic collar shirt normal black avif/bh1.avif'),
    M: require('../assets/clothes/shirts/classic collar shirt normal black avif/bh1.avif'),
    L: require('../assets/clothes/shirts/classic collar shirt normal black avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/classic collar shirt normal black avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/classic collar shirt normal black avif/bh1.avif'),
  },
  'dawn-blue-linen-shirt': {
    XS: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/bh1.avif'),
    S: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/bh1.avif'),
    M: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/bh1.avif'),
    L: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/bh1.avif'),
    XL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/bh1.avif'),
    XXL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/bh1.avif'),
  },
  'white-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic white shirt/bh1.avif'),
    S: require('../assets/clothes/shirts/classic white shirt/bh1.avif'),
    M: require('../assets/clothes/shirts/classic white shirt/bh1.avif'),
    L: require('../assets/clothes/shirts/classic white shirt/bh1.avif'),
    XL: require('../assets/clothes/shirts/classic white shirt/bh1.avif'),
    XXL: require('../assets/clothes/shirts/classic white shirt/bh1.avif'),
  },
};

// Auto-attach back_sleeve patches into CLOTHING_ASSET_MAP for all shirts, sizes, and variants
if (CLOTHING_ASSET_MAP['shirt']) {
  Object.entries(SHIRT_BACK_SLEEVE_ASSETS).forEach(([shirtId, assets]) => {
    const shirt = CLOTHING_ASSET_MAP['shirt'][shirtId];
    if (shirt) {
      Object.keys(shirt).forEach((variant) => {
        ['XS', 'S', 'M', 'L', 'XL', 'XXL'].forEach((sz) => {
          const mappedSz = (sz === 'XS' && !shirt[variant]['XS']) ? 'S' : sz;
          if (shirt[variant]?.[mappedSz] && !shirt[variant][mappedSz]['back_sleeve']) {
            const assetSrc = assets[sz] || assets[mappedSz];
            if (assetSrc) {
              shirt[variant][mappedSz]['back_sleeve'] = {
                source: assetSrc,
                transform: { x: 0, y: 0, scale: 1 },
              };
            }
          }
        });
      });
    }
  });
}

export const SHIRT_BACK_CUFF_ASSETS: Record<string, Record<string, any>> = {
  'classic-white-shirt': {
    XS: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/classic white shirt/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/classic white shirt/back patch/bphy.avif'),
  },
  'blue-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bpal.png'),
    S: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bpal.png'),
    M: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bpal.png'),
    L: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bpal.png'),
    XL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bphy.png'),
    XXL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bphy.png'),
  },
  'olive-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bphy.avif'),
  },
  'black-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bphy.avif'),
  },
  'dawn-blue-linen-shirt': {
    XS: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bphy.avif'),
  },
  'white-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/classic white shirt/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/classic white shirt/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/classic white shirt/back patch/bphy.avif'),
  },
  'pink-linen-shirt': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bphy.avif'),
  },
  'pumkin-linen-shirt': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bphy.avif'),
  },
  'yellow-linen-shirt': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bpal.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bpal.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bpal.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bpal.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bphy.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bphy.avif'),
  },
};

export const SHIRT_LOOSE_HEM_ASSETS: Record<string, any> = {
  'classic-white-shirt': require('../assets/clothes/shirts/classic white shirt/loose patch tummy/a23.avif'),
  'white-linen-shirt': require('../assets/clothes/shirts/classic white shirt/loose patch tummy/a23.avif'),
  'white-shirt': require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/loose patch tummy/a23.avif'),
  'blue-linen-shirt': require('../assets/clothes/shirts/classic collar normal shirt blue color avif/loose patch tummy/a23.avif'),
  'olive-linen-shirt': require('../assets/clothes/shirts/classic collar normal  shirt olive avif/loose patch tummy/a23.avif'),
  'black-linen-shirt': require('../assets/clothes/shirts/classic collar shirt normal black avif/loose patch tummy/a23.avif'),
  'dawn-blue-linen-shirt': require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/loose patch tummy/a23.avif'),
  'pink-linen-shirt': require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/loose patch tummy/a23.avif'),
  'notch-collar-powder-pink': require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/loose patch tummy/a23.avif'),
  'pumkin-linen-shirt': require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/loose patch tummy/a23.png'),
  'notch-collar-pumpkin': require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/loose patch tummy/a23.png'),
  'yellow-linen-shirt': require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/loose patch tummy/a23.avif'),
  'notch-collar-butter-yellow': require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/loose patch tummy/a23.avif'),
};

// Auto-attach cuff back patches (bpal/bphy) into CLOTHING_ASSET_MAP for all full-sleeve shirts, sizes, and variants
if (CLOTHING_ASSET_MAP['shirt']) {
  Object.entries(SHIRT_BACK_CUFF_ASSETS).forEach(([shirtId, assets]) => {
    const shirt = CLOTHING_ASSET_MAP['shirt'][shirtId];
    if (shirt) {
      Object.keys(shirt).forEach((variant) => {
        ['XS', 'S', 'M', 'L', 'XL', 'XXL'].forEach((sz) => {
          const mappedSz = (sz === 'XS' && !shirt[variant]['XS']) ? 'S' : sz;
          const patchEntry = shirt[variant]?.[mappedSz];
          if (patchEntry && !('cuff' in patchEntry)) {
            const sleeveType = resolveSleeveType(shirtId);
            if (sleeveType !== 'half') {
              const assetSrc = assets[sz] || assets[mappedSz];
              if (assetSrc) {
                patchEntry['cuff'] = {
                  source: assetSrc,
                  transform: { x: 0, y: 0, scale: 1 },
                };
              }
            }
          }
        });
      });
    }
  });
}

/**
 * Universal Collar Back Patch Assets (bp12 for XS/S, bp3 for M/L/XL/XXL)
 * Supports standard open collars and tie variants (bpt12 / bpt3)
 */
export const UNIVERSAL_BACK_COLLAR_PATCHES = {
  bp12: require('../assets/clothes/shirts/classic white shirt/back patch/bp12.avif'),
  bp3: require('../assets/clothes/shirts/classic white shirt/back patch/bp3.avif'),
};

export const SHIRT_BACK_COLLAR_ASSETS: Record<
  string,
  {
    standard: { bp12: any; bp3: any };
    tie?: { bp12: any; bp3: any };
  }
> = {
  'white-linen-shirt': {
    standard: {
      bp12: require('../assets/clothes/shirts/classic white shirt/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/classic white shirt/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/classic white shirt/tie collar/bpt12.avif'),
      bp3: require('../assets/clothes/shirts/classic white shirt/tie collar/bpt3.avif'),
    },
  },
  'black-linen-shirt': {
    standard: {
      bp12: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/classic collar shirt normal black avif/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/classic collar shirt normal black avif/tie collar/bpt12.avif'),
      bp3: require('../assets/clothes/shirts/classic collar shirt normal black avif/tie collar/bpt3.avif'),
    },
  },
  'blue-linen-shirt': {
    standard: {
      bp12: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp12.png'),
      bp3: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/back patch/bp3.png'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/tie collar/bpt12.avif'),
      bp3: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/tie collar/bpt3.avif'),
    },
  },
  'olive-linen-shirt': {
    standard: {
      bp12: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/tie collar/bpt12.avif'),
      bp3: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/tie collar/bpt3.avif'),
    },
  },
  'white-shirt': {
    standard: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tie collar/bpt12.png'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tie collar/bpt3.png'),
    },
  },
  'notch-collar-powder-pink': {
    standard: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tie collar/bpt12.png'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tie collar/bpt3.png'),
    },
  },
  'notch-collar-pumpkin': {
    standard: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tie collar/bpt12.png'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tie collar/bpt3.png'),
    },
  },
  'notch-collar-butter-yellow': {
    standard: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tie collar/bpt12.png'),
      bp3: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tie collar/bpt3.png'),
    },
  },
  'dawn-blue-linen-shirt': {
    standard: {
      bp12: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp12.avif'),
      bp3: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/back patch/bp3.avif'),
    },
    tie: {
      bp12: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tie collar/bpt12.png'),
      bp3: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tie collar/bpt3.png'),
    },
  },
};

export const SHIRT_TIE_COLLAR_ASSETS: Record<string, { c1t: any; c2t: any; c3t: any }> = {
  'white-linen-shirt': {
    c1t: require('../assets/clothes/shirts/classic white shirt/tie collar/c1t.avif'),
    c2t: require('../assets/clothes/shirts/classic white shirt/tie collar/c2t.avif'),
    c3t: require('../assets/clothes/shirts/classic white shirt/tie collar/c3t.avif'),
  },
  'black-linen-shirt': {
    c1t: require('../assets/clothes/shirts/classic collar shirt normal black avif/tie collar/c1t.avif'),
    c2t: require('../assets/clothes/shirts/classic collar shirt normal black avif/tie collar/c2t.avif'),
    c3t: require('../assets/clothes/shirts/classic collar shirt normal black avif/tie collar/c3t.avif'),
  },
  'blue-linen-shirt': {
    c1t: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/tie collar/c1t.avif'),
    c2t: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/tie collar/c2t.avif'),
    c3t: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/tie collar/c3t.avif'),
  },
  'olive-linen-shirt': {
    c1t: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/tie collar/c1t.avif'),
    c2t: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/tie collar/c2t.avif'),
    c3t: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/tie collar/c3t.avif'),
  },
  'white-shirt': {
    c1t: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tie collar/c1t.png'),
    c2t: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tie collar/c2t.png'),
    c3t: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/tie collar/c3t.png'),
  },
  'notch-collar-powder-pink': {
    c1t: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tie collar/c1t.png'),
    c2t: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tie collar/c2t.png'),
    c3t: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/tie collar/c3t.png'),
  },
  'notch-collar-pumpkin': {
    c1t: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tie collar/c1t.png'),
    c2t: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tie collar/c2t.png'),
    c3t: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/tie collar/c3t.png'),
  },
  'notch-collar-butter-yellow': {
    c1t: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tie collar/c1t.png'),
    c2t: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tie collar/c2t.png'),
    c3t: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/tie collar/c3t.png'),
  },
  'dawn-blue-linen-shirt': {
    c1t: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tie collar/c1t.png'),
    c2t: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tie collar/c2t.png'),
    c3t: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/tie collar/c3t.png'),
  },
};

// Tie-variant back collar patches (bpt12/bpt3) are swapped at render time in getGarmentPatches
// only when the size entry in CLOTHING_ASSET_MAP defines a `back` patch.
// Manual removals or transform edits to `back` in CLOTHING_ASSET_MAP are always preserved.

/**
 * Shoulder assets for all wardrobe shirts across all sizes
 * S: sh3 (eliminates skinny shoulder skin gaps), M: sh2, L: sh3, XL: sh4, XXL: sh4
 * Guarantees proper deltoid/armpit coverage with each shirt's own size-calibrated assets.
 */
export const SHIRT_SHOULDER_ASSETS: Record<string, Record<string, any>> = {
  'white-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic white shirt/sh3.avif'),
    S: require('../assets/clothes/shirts/classic white shirt/sh3.avif'),
    M: require('../assets/clothes/shirts/classic white shirt/sh2.avif'),
    L: require('../assets/clothes/shirts/classic white shirt/sh2.avif'),
    XL: require('../assets/clothes/shirts/classic white shirt/sh1.avif'),
    XXL: require('../assets/clothes/shirts/classic white shirt/sh1.avif'),
  },
  'black-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif'),
    S: require('../assets/clothes/shirts/classic collar shirt normal black avif/sh3.avif'),
    M: require('../assets/clothes/shirts/classic collar shirt normal black avif/sh2.avif'),
    L: require('../assets/clothes/shirts/classic collar shirt normal black avif/sh2.avif'),
    XL: require('../assets/clothes/shirts/classic collar shirt normal black avif/sh1.avif'),
    XXL: require('../assets/clothes/shirts/classic collar shirt normal black avif/sh1.avif'),
  },
  'blue-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png'),
    S: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/sh3.png'),
    M: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/sh2.png'),
    L: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/sh2.png'),
    XL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/sh1.png'),
    XXL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/sh1.png'),
  },
  'olive-linen-shirt': {
    XS: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif'),
    S: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/sh3.avif'),
    M: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/sh2.avif'),
    L: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/sh2.avif'),
    XL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/sh1.avif'),
    XXL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/sh1.avif'),
  },
  'white-shirt': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh4.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh4.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh2.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh3.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh1.avif'),
  },
  'notch-collar-powder-pink': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh4.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh4.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh2.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh3.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh1.avif'),
  },
  'notch-collar-pumpkin': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh4.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh4.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh2.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh3.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh1.avif'),
  },
  'notch-collar-butter-yellow': {
    XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh4.avif'),
    S: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh4.avif'),
    M: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh2.avif'),
    L: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh3.avif'),
    XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh1.avif'),
    XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh1.avif'),
  },
  'dawn-blue-linen-shirt': {
    XS: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif'),
    S: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh3.avif'),
    M: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh2.avif'),
    L: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh2.avif'),
    XL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh1.avif'),
    XXL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh1.avif'),
  },
};

/**
 * Fitted shirt assets used automatically when a jacket/outerwear is draped over a shirt.
 * Normal-fit shirts switch to slim fitted sleeves and open torso fitted patterns under jackets.
 */
export const SHIRT_FITTED_ASSETS: Record<string, {
  shoulder: any;
  sleeve?: Record<string, any>;
  torso: Record<string, any>;
}> = {
  'black-linen-shirt': {
    shoulder: require('../assets/clothes/shirts/classic collar shirt normal black avif/sh1.avif'),
    sleeve: {
      XS: require('../assets/clothes/shirts/classic collar shirt normal black avif/full slv fitted/sf1.avif'),
      S: require('../assets/clothes/shirts/classic collar shirt normal black avif/full slv fitted/sf1.avif'),
      M: require('../assets/clothes/shirts/classic collar shirt normal black avif/full slv fitted/mf1.avif'),
      L: require('../assets/clothes/shirts/classic collar shirt normal black avif/full slv fitted/af1.avif'),
      XL: require('../assets/clothes/shirts/classic collar shirt normal black avif/full slv fitted/hf1.avif'),
      XXL: require('../assets/clothes/shirts/classic collar shirt normal black avif/full slv fitted/hf1.avif'),
    },
    torso: {
      XS: require('../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/classic collar shirt normal black avif/open torso fitted/f5.avif'),
    },
  },
  'blue-linen-shirt': {
    shoulder: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/sh1.png'),
    sleeve: {
      XS: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/full slv fitted/sf1.avif'),
      S: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/full slv fitted/sf1.avif'),
      M: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/full slv fitted/mf1.avif'),
      L: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/full slv fitted/af1.avif'),
      XL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/full slv fitted/hf1.avif'),
      XXL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/full slv fitted/hf1.avif'),
    },
    torso: {
      XS: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/classic collar normal shirt blue color avif/open torso fitted/f5.avif'),
    },
  },
  'white-linen-shirt': {
    shoulder: require('../assets/clothes/shirts/classic white shirt/sh1.avif'),
    sleeve: {
      XS: require('../assets/clothes/shirts/classic white shirt/full slv fitted/sf1.avif'),
      S: require('../assets/clothes/shirts/classic white shirt/full slv fitted/sf1.avif'),
      M: require('../assets/clothes/shirts/classic white shirt/full slv fitted/mf1.avif'),
      L: require('../assets/clothes/shirts/classic white shirt/full slv fitted/af1.avif'),
      XL: require('../assets/clothes/shirts/classic white shirt/full slv fitted/hf1.avif'),
      XXL: require('../assets/clothes/shirts/classic white shirt/full slv fitted/hf1.avif'),
    },
    torso: {
      XS: require('../assets/clothes/shirts/classic white shirt/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/classic white shirt/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/classic white shirt/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/classic white shirt/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/classic white shirt/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/classic white shirt/open torso fitted/f5.avif'),
    },
  },
  'olive-linen-shirt': {
    shoulder: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/sh1.avif'),
    sleeve: {
      XS: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/full slv fitted/sf1.avif'),
      S: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/full slv fitted/sf1.avif'),
      M: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/full slv fitted/mf1.avif'),
      L: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/full slv fitted/af1.avif'),
      XL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/full slv fitted/hf1.avif'),
      XXL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/full slv fitted/hf1.avif'),
    },
    torso: {
      XS: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/classic collar normal  shirt olive avif/open torso fitted/f5.avif'),
    },
  },
  'dawn-blue-linen-shirt': {
    shoulder: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/sh1.avif'),
    sleeve: {
      XS: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/full slv fitted/sf1.avif'),
      S: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/full slv fitted/sf1.avif'),
      M: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/full slv fitted/mf1.avif'),
      L: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/full slv fitted/af1.avif'),
      XL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/full slv fitted/hf1.avif'),
      XXL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/full slv fitted/hf1.avif'),
    },
    torso: {
      XS: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/Mandarin Collar Shirt  normal dawn blue avif/open torso fitted/f5.avif'),
    },
  },
  'white-shirt': {
    shoulder: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/sh1.avif'),
    torso: {
      XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt white avif/open torso fitted/f5.avif'),
    },
  },
  'notch-collar-powder-pink': {
    shoulder: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/sh1.avif'),
    torso: {
      XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pink avif/open torso fitted/f5.avif'),
    },
  },
  'notch-collar-pumpkin': {
    shoulder: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/sh1.avif'),
    torso: {
      XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt pumkin avif/open torso fitted/f5.avif'),
    },
  },
  'notch-collar-butter-yellow': {
    shoulder: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/sh1.avif'),
    torso: {
      XS: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f1.avif'),
      S: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f1.avif'),
      M: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f2.avif'),
      L: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f3.avif'),
      XL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f4.avif'),
      XXL: require('../assets/clothes/shirts/Normal body Notch Collar shirt yellow avif/open torso fitted/f5.avif'),
    },
  },
};

// Auto-attach calibrated shoulder patches into CLOTHING_ASSET_MAP for all shirts, sizes, and variants
if (CLOTHING_ASSET_MAP['shirt']) {
  Object.entries(SHIRT_SHOULDER_ASSETS).forEach(([shirtId, shoulderMap]) => {
    const shirt = CLOTHING_ASSET_MAP['shirt'][shirtId];
    if (shirt) {
      Object.keys(shirt).forEach((variant) => {
        ['XS', 'S', 'M', 'L', 'XL', 'XXL'].forEach((sz) => {
          if (!shirt[variant][sz]) {
            const baseSz = shirt[variant]['M'] ? 'M' : (shirt[variant]['S'] ? 'S' : Object.keys(shirt[variant])[0]);
            if (baseSz && shirt[variant][baseSz]) {
              shirt[variant][sz] = {};
              for (const [k, v] of Object.entries(shirt[variant][baseSz])) {
                shirt[variant][sz][k] = typeof v === 'object' && v !== null ? { ...(v as any) } : v;
              }
            }
          }
          const patchEntry = shirt[variant]?.[sz];
          if (patchEntry) {
            const assetSrc = shoulderMap[sz];
            if (assetSrc) {
              patchEntry['shoulder'] = {
                source: assetSrc,
                transform: patchEntry['shoulder']?.transform || { x: 0, y: 0, scale: 1 },
              };
            }
          }
        });
      });
    }
  });
}

/**
 * Dynamic registry for garments fetched via API or custom uploads
 */
export const DYNAMIC_GARMENT_REGISTRY: Record<string, Record<string, any>> = {};
export const DYNAMIC_SHIRT_REGISTRY: Record<string, any> = {};

/**
 * Universal dynamic garment registration supporting shirts, t-shirts, jackets, trousers, etc.
 * Supports:
 * - Single image URI or { uri: '...' }
 * - Specific patch dictionaries ({ torso, sleeve, shoulder, etc. })
 * - Size-specific maps ({ sizes: { S: {...}, M: {...}, XXL: {...} } })
 * - Direct variants
 */
export const registerDynamicGarment = (
  category: string,
  id: string,
  garmentAssets: any
) => {
  const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const VARIANTS = category === 'shirt'
    ? ['buttoned_tucked', 'untucked', 'unbuttoned_untucked']
    : ['normal', 'untucked', 'unbuttoned_untucked'];

  const entry: Record<string, any> = {};

  VARIANTS.forEach((variant) => {
    entry[variant] = {};
    SIZES.forEach((sz) => {
      entry[variant][sz] = {};

      if (category === 'shirt') {
        const rules = SHIRT_DRAPING_RULES[variant]?.[sz] || SHIRT_DRAPING_RULES['buttoned_tucked']?.[sz] || {};
        Object.entries(rules).forEach(([part, rule]) => {
          let src =
            garmentAssets.variants?.[variant]?.[sz]?.[part] ||
            garmentAssets.sizes?.[sz]?.[part] ||
            garmentAssets[sz]?.[part] ||
            garmentAssets[part] ||
            (part === 'back_sleeve' ? (garmentAssets.variants?.[variant]?.[sz]?.['chest'] || garmentAssets.sizes?.[sz]?.['chest'] || garmentAssets['chest']) : null) ||
            (part === 'cuff' ? (garmentAssets.variants?.[variant]?.[sz]?.['cuff'] || garmentAssets.sizes?.[sz]?.['cuff'] || garmentAssets['cuff'] || garmentAssets['bpal']) : null) ||
            (part === 'buttons' ? garmentAssets['button'] : null);

          // Dynamic back collar patch selection for API garments:
          if (part === 'back') {
            const isSmall = sz === 'XS' || sz === 'S';
            if (isSmall) {
              src = garmentAssets.bp12 || garmentAssets.back_patch_12 || garmentAssets.back12 || src || UNIVERSAL_BACK_COLLAR_PATCHES.bp12;
            } else {
              src = garmentAssets.bp3 || garmentAssets.back_patch_3 || garmentAssets.back3 || src || UNIVERSAL_BACK_COLLAR_PATCHES.bp3;
            }
          }

          if (typeof src === 'string') src = { uri: src };
          if (src) {
            entry[variant][sz][part] = {
              source: src,
              transform: { ...rule.transform },
              ...(rule.maskBottom !== undefined ? { maskBottom: rule.maskBottom } : {}),
            };
          }
        });
      } else {
        // Other categories: tshirt, trouser, jacket, shoes, accessories
        const rawPartMap =
          garmentAssets.variants?.[variant]?.[sz] ||
          garmentAssets.sizes?.[sz] ||
          garmentAssets[sz] ||
          garmentAssets.patches ||
          garmentAssets;

        if (typeof rawPartMap === 'object' && rawPartMap !== null) {
          Object.entries(rawPartMap).forEach(([part, val]: [string, any]) => {
            if (part === 'sizes' || part === 'variants' || part === 'id' || part === 'category') return;
            let src = val?.source || val;
            if (typeof src === 'string') src = { uri: src };
            if (src) {
              entry[variant][sz][part] = {
                source: src,
                transform: val?.transform || { x: 0, y: 0, scale: 1 },
                ...(val?.maskBottom !== undefined ? { maskBottom: val.maskBottom } : {}),
              };
            }
          });
        }
      }
    });
  });

  if (!DYNAMIC_GARMENT_REGISTRY[category]) {
    DYNAMIC_GARMENT_REGISTRY[category] = {};
  }
  DYNAMIC_GARMENT_REGISTRY[category][id] = entry;

  if (category === 'shirt') {
    DYNAMIC_SHIRT_REGISTRY[id] = entry;
  }

  if (!CLOTHING_ASSET_MAP[category]) {
    CLOTHING_ASSET_MAP[category] = {};
  }
  CLOTHING_ASSET_MAP[category][id] = entry;

  return entry;
};

/**
 * Automatically registers an API shirt with the exact golden draping logic of 'dawn-blue-linen-shirt'.
 * Supports single patch images, size-specific images, or URL maps.
 */
export const registerApiShirt = (
  shirtId: string,
  shirtAssets: {
    torso?: any;
    tummy?: any;
    shoulder?: any;
    sleeve?: any;
    back_sleeve?: any;
    chest?: any;
    collar?: any;
    buttons?: any;
    back?: any;
    sizes?: Record<string, Record<string, any>>;
    variants?: Record<string, any>;
    [key: string]: any;
  }
) => {
  return registerDynamicGarment('shirt', shirtId, shirtAssets);
};

export const getGarmentPatches = (
  category: string,
  id: string,
  variant: string,
  size: string = 'M',
  bodyType: string = 'Medium',
  hasJacket: boolean = false
): RenderPatch[] => {
  const patches: RenderPatch[] = [];
  const meta = (GARMENT_META as any)[category];
  if (!meta) return patches;

  const variantMeta = (meta.variants as any)[variant];
  let occludes = variantMeta?.occludes || [];
  if (category === 'jacket' && (!occludes || occludes.length === 0)) {
    occludes = ['shirt_sleeve', 'shirt_back_sleeve', 'tshirt_sleeve', 'tshirt_chest', 'shirt_shoulder', 'tshirt_shoulder', 'shirt_cuff', 'shirt_back_cuff', 'tshirt_cuff'];
  }

  let assetVariant = variant;
  const isTieVariant = variant.endsWith('_tie');

  // Support dynamic API garments across all categories
  let categoryMap = CLOTHING_ASSET_MAP[category] || {};
  if (!categoryMap[id]) {
    if (DYNAMIC_GARMENT_REGISTRY[category]?.[id]) {
      categoryMap = { ...categoryMap, [id]: DYNAMIC_GARMENT_REGISTRY[category][id] };
    } else if (category === 'shirt' && DYNAMIC_SHIRT_REGISTRY[id]) {
      categoryMap = { ...categoryMap, [id]: DYNAMIC_SHIRT_REGISTRY[id] };
    }
  }

  let garmentMap = categoryMap[id];
  if (!garmentMap) return patches;

  if (!garmentMap[assetVariant]) {
    if (isTieVariant) {
      assetVariant = assetVariant.slice(0, -4);
    }
    // Support 'mid' trouser variant alias -> 'normal' (mid-rise) when 'mid' is requested
    if (category === 'trouser' && assetVariant === 'mid' && !garmentMap['mid'] && garmentMap['normal']) {
      assetVariant = 'normal';
    }
    if (!garmentMap[assetVariant]) {
      if (assetVariant === 'unbuttoned_untucked' && garmentMap['untucked']) {
        assetVariant = 'untucked';
      } else if (assetVariant === 'untucked' && garmentMap['unbuttoned_untucked']) {
        assetVariant = 'unbuttoned_untucked';
      } else {
        const availableVariants = Object.keys(garmentMap || {});
        if (availableVariants.length > 0) {
          assetVariant = availableVariants[0];
        }
      }
    }
  }

  const sizeMap = garmentMap[assetVariant]?.[size] ||
    (size === 'XS' ? garmentMap[assetVariant]?.['S'] : null) ||
    garmentMap[assetVariant]?.['M'];
  if (!sizeMap) return patches;

  // Build effectiveSizeMap, apply custom-added patch roles, and inject back_sleeve/cuff if not omitted/null
  const manualOverrides = getGarmentOverrides(category, id, assetVariant, size);
  const effectiveSizeMap: Record<string, any> = { ...sizeMap };

  Object.entries(manualOverrides).forEach(([overridePart, overrideCfg]) => {
    if (overrideCfg?.isCustomAdded && !overrideCfg.disabled && !(overridePart in effectiveSizeMap)) {
      effectiveSizeMap[overridePart] = {
        source: overrideCfg.source,
        transform: {
          x: overrideCfg.x ?? 0,
          y: overrideCfg.y ?? 0,
          scale: overrideCfg.scale ?? 1,
          scaleX: overrideCfg.scaleX ?? 1,
          rotation: overrideCfg.rotation ?? 0,
          ...(overrideCfg.anchor ? { anchor: overrideCfg.anchor } : {}),
        },
        maskTop: overrideCfg.maskTop,
        maskBottom: overrideCfg.maskBottom,
      };
    }
  });
  if (category === 'shirt' && !('back_sleeve' in effectiveSizeMap)) {
    const bsAsset = SHIRT_BACK_SLEEVE_ASSETS[id]?.[size] ||
      (size === 'XS' ? SHIRT_BACK_SLEEVE_ASSETS[id]?.['S'] : null) ||
      SHIRT_BACK_SLEEVE_ASSETS[id]?.['M'];
    if (bsAsset) {
      effectiveSizeMap['back_sleeve'] = {
        source: bsAsset,
        transform: { x: 0, y: 0, scale: 1 },
      };
    }
  }
  if (category === 'shirt' && !('cuff' in effectiveSizeMap)) {
    const sleeveType = resolveSleeveType(id);
    if (sleeveType !== 'half') {
      const cuffAsset = SHIRT_BACK_CUFF_ASSETS[id]?.[size] ||
        (size === 'XS' ? SHIRT_BACK_CUFF_ASSETS[id]?.['S'] : null) ||
        SHIRT_BACK_CUFF_ASSETS[id]?.['M'];
      if (cuffAsset) {
        effectiveSizeMap['cuff'] = {
          source: cuffAsset,
          transform: { x: 0, y: 0, scale: 1 },
        };
      }
    }
  }

  // If a shirt size explicitly defines `back` and is rendered with a tie variant, swap to tie back collar (bpt12/bpt3)
  if (category === 'shirt' && effectiveSizeMap['back']) {
    const isSmall = size === 'XS' || size === 'S';
    const isTie = isTieVariant || assetVariant.includes('tie') || assetVariant.includes('bpt');
    if (isTie && SHIRT_BACK_COLLAR_ASSETS[id]?.tie) {
      const tieBack = isSmall ? SHIRT_BACK_COLLAR_ASSETS[id].tie!.bp12 : SHIRT_BACK_COLLAR_ASSETS[id].tie!.bp3;
      if (tieBack) {
        const existingBack = effectiveSizeMap['back'];
        effectiveSizeMap['back'] = typeof existingBack === 'object' && existingBack !== null
          ? { ...existingBack, source: tieBack }
          : { source: tieBack, transform: { x: 0, y: 0, scale: 1 } };
      }
    }
  }

  for (const [part, data] of Object.entries(effectiveSizeMap)) {
    if (part === 'transform' || !data) continue; // Skip old top-level transforms or explicitly nulled parts

    const partOverride = manualOverrides[part];
    if (partOverride && partOverride.enabled !== false && partOverride.disabled) {
      continue;
    }

    // Skip collar_button (buttonc.avif is a bottom fly/crotch button that must never render on trouser chain)
    if (category === 'shirt' && part === 'collar_button') {
      continue;
    }

    // Full-sleeve shirts: do not inject redundant chest patches under back_sleeve when torso is present
    if (category === 'shirt' && part === 'back_sleeve' && effectiveSizeMap['torso']) {
      continue;
    }

    // Shirts: prevent redundant double torso+tummy layers across all shirts.
    // For L/XL/XXL buttoned_tucked on full-sleeve shirts, tuck tummy (tmy3/4/5) provides full waist coverage without upper-arm flaps.
    // For half-sleeve shirts: when no jacket/sweater is worn (normal fit), M/L/XL/XXL buttoned_tucked use tuck tummy (tmy2..5)
    // for natural relaxed drape; when a jacket/sweater IS worn (hasJacket), use fitted mid-tuck torso (t1..5) flush at scaleX=1.
    if (category === 'shirt') {
      const isFullSleeve = resolveSleeveType(id) === 'full';
      const isHalfSleeve = resolveSleeveType(id) === 'half';
      const isLargePlus = size === 'L' || size === 'XL' || size === 'XXL';
      const isMidOrLarger = size === 'M' || isLargePlus;
      const useHalfNormalTummy = isHalfSleeve && !hasJacket && isMidOrLarger && assetVariant.startsWith('buttoned_tucked') && !!effectiveSizeMap['tummy'];
      const useFullTummy = isFullSleeve && isLargePlus && assetVariant.startsWith('buttoned_tucked') && !!effectiveSizeMap['tummy'];
      if ((useFullTummy || useHalfNormalTummy) && part === 'torso') {
        continue;
      }
      if (!useFullTummy && !useHalfNormalTummy && part === 'tummy' && effectiveSizeMap['torso']) {
        continue;
      }
    }

    // T-shirts: torso / tuck_torso already renders the full chest, collar, sleeves, waist, and hem.
    // Skip redundant tummy, chest, sleeve, and neck layers when torso or tuck_torso is present to prevent multi-layer folds and ridges.
    if (category === 'tshirt' && (effectiveSizeMap['torso'] || effectiveSizeMap['tuck_torso'])) {
      if (part === 'tummy' || part === 'chest' || part === 'sleeve' || part === 'neck') {
        continue;
      }
    }

    // Collar back patch (bp12 / bp3) drapes naturally behind the neck (z=0) inside the collar stand.
    const collarType = resolveCollarType(id, data as any);
    const isTie = isTieVariant || assetVariant.includes('tie') || assetVariant.includes('bpt');

    // data can be an object with {source, transform} (new format) or just the source (old format)
    let source = (data as any)?.source || data;
    let patchTransform = (data as any)?.transform ? { ...(data as any).transform } : { x: 0, y: 0, scale: 1 };
    let maskBottom = (data as any)?.maskBottom;
    let maskTop = (data as any)?.maskTop;

    const hasManualSourceOverride = !!(partOverride && partOverride.enabled !== false && partOverride.source !== undefined);

    // Size-calibrated Shoulder Selection (only fill if not explicitly defined in CLOTHING_ASSET_MAP or manualOverride)
    if (category === 'shirt' && part === 'shoulder' && !hasManualSourceOverride) {
      if (hasJacket && SHIRT_FITTED_ASSETS[id]?.shoulder) {
        source = SHIRT_FITTED_ASSETS[id].shoulder;
      } else if (resolveSleeveType(id) === 'half' && SHIRT_SHOULDER_ASSETS[id]) {
        source = SHIRT_SHOULDER_ASSETS[id][size] || SHIRT_SHOULDER_ASSETS[id]['M'] || source;
      } else if (!source && SHIRT_SHOULDER_ASSETS[id]) {
        source = SHIRT_SHOULDER_ASSETS[id][size] || SHIRT_SHOULDER_ASSETS[id]['M'] || source;
      }
    }

    // Dynamic Fitted vs Normal-Fit Asset Switching when Jacket is draped (all shirts + API metadata support)
    if (category === 'shirt' && hasJacket && !hasManualSourceOverride) {
      const fittedAssets = SHIRT_FITTED_ASSETS[id];
      if (fittedAssets) {
        if (part === 'sleeve' && fittedAssets.sleeve) {
          source = fittedAssets.sleeve[size] || fittedAssets.sleeve['M'] || source;
        } else if (part === 'torso' && !assetVariant.startsWith('buttoned_tucked') && fittedAssets.torso) {
          source = fittedAssets.torso[size] || fittedAssets.torso['M'] || source;
        }
      } else {
        // Generic API-fetched shirt support: prefer fitted_* keys when provided
        const fittedKey = `fitted_${part}`;
        if (effectiveSizeMap[fittedKey]) {
          source = effectiveSizeMap[fittedKey]?.source || effectiveSizeMap[fittedKey];
        }
      }
    }

    // Dynamic Back-Collar Patch Selection (bp12 for XS/S, bp3 for M/L/XL/XXL) when not manually overridden:
    if (category === 'shirt' && part === 'back' && !hasManualSourceOverride) {
      const isSmall = size === 'XS' || size === 'S';
      const isFullOpen = resolveSleeveType(id) === 'full' && (assetVariant === 'untucked' || assetVariant === 'unbuttoned_untucked') && collarType !== 'mandarin';
      if (SHIRT_BACK_COLLAR_ASSETS[id] && (!source || isTie || isFullOpen || resolveSleeveType(id) === 'half' || (size === 'M' && collarType !== 'mandarin'))) {
        const collarPair = isTie && SHIRT_BACK_COLLAR_ASSETS[id].tie
          ? SHIRT_BACK_COLLAR_ASSETS[id].tie!
          : SHIRT_BACK_COLLAR_ASSETS[id].standard;
        source = isSmall ? collarPair.bp12 : collarPair.bp3;
      } else if (!source) {
        // Dynamic / API shirt back collar patch resolution:
        const backData = (data as any);
        if (isSmall) {
          source = backData?.bp12 || backData?.back12 || effectiveSizeMap['bp12']?.source || effectiveSizeMap['bp12'] || source;
        } else {
          source = backData?.bp3 || backData?.back3 || effectiveSizeMap['bp3']?.source || effectiveSizeMap['bp3'] || source;
        }
      }
    }

    // Category-level fitting engine rule (Priority 3 fallback under manualOverride & garmentConfig)
    let categoryConfig: { transform?: any; maskBottom?: number; maskTop?: number } | undefined;
    if (category === 'shirt') {
      categoryConfig = resolveShirtPartTransform(
        id,
        part,
        assetVariant,
        size,
        hasJacket
      );
      // Apply calibrated S/M collar back stand, half-sleeve normal/fitted drape, and S full-sleeve shoulder/sleeve drape unless manually overridden
      const isNotManuallyOverridden = !(partOverride && partOverride.enabled !== false);
      if (isNotManuallyOverridden && categoryConfig?.transform) {
        if (part === 'back' && (size === 'XS' || size === 'S' || size === 'M') && collarType !== 'mandarin') {
          patchTransform = { ...patchTransform, ...categoryConfig.transform };
        }
        if (part === 'back' && resolveSleeveType(id) === 'full' && (assetVariant === 'untucked' || assetVariant === 'unbuttoned_untucked') && collarType !== 'mandarin') {
          patchTransform = { ...patchTransform, x: 0, y: 1, scale: 1.01, scaleX: 1.03 };
        }
        if (part === 'sleeve' && !hasJacket && resolveSleeveType(id) === 'full' && (assetVariant === 'untucked' || assetVariant === 'unbuttoned_untucked')) {
          patchTransform = { ...patchTransform, scaleX: 1 };
        }
        if (hasJacket && (part === 'torso' || part === 'tummy')) {
          patchTransform = {
            ...patchTransform,
            x: categoryConfig.transform.x ?? 0,
            y: categoryConfig.transform.y ?? 0,
            scale: categoryConfig.transform.scale ?? 1.0,
            scaleX: categoryConfig.transform.scaleX ?? 1.0,
          };
        }
        if (!hasJacket && resolveSleeveType(id) === 'half') {
          if (part === 'shoulder') {
            const halfShY: Record<string, number> = { XS: -1, S: -1, M: -1.5, L: -1.5, XL: -1.5, XXL: -1.5 };
            const halfShScaleX: Record<string, number> = { XS: 1.0, S: 1.0, M: 1.02, L: 1.02, XL: 1.03, XXL: 1.04 };
            patchTransform = {
              ...patchTransform,
              y: halfShY[size] ?? -1.5,
              scale: 1,
              scaleX: halfShScaleX[size] ?? 1.02,
            };
          } else if (part === 'sleeve') {
            patchTransform = {
              ...patchTransform,
              scaleX: Math.max(patchTransform.scaleX || 1, size === 'XXL' ? 1.03 : 1.02),
            };
          } else if (assetVariant.startsWith('buttoned_tucked') && (part === 'torso' || part === 'tummy')) {
            const halfNormalScaleX: Record<string, number> = { XS: 1.05, S: 1.05, M: 1.04, L: 1.07, XL: 1.06, XXL: 1.09 };
            patchTransform = {
              ...patchTransform,
              scaleX: halfNormalScaleX[size] ?? 1.05,
            };
          } else if ((assetVariant === 'untucked' || assetVariant === 'unbuttoned_untucked') && part === 'torso') {
            if (size === 'XL' || size === 'XXL') {
              patchTransform = {
                ...patchTransform,
                scaleX: Math.max(patchTransform.scaleX || 1, 1.08),
              };
            }
          }
        }
        if (!hasJacket && (size === 'XS' || size === 'S') && resolveSleeveType(id) === 'full' && (part === 'shoulder' || part === 'sleeve')) {
          if (!patchTransform.scaleX || patchTransform.scaleX === 1) {
            patchTransform = { ...patchTransform, scaleX: categoryConfig.transform.scaleX };
          }
        }
      }
    }

    // Dynamic closed tie collar swap for shirts that have per-shirt tie collar assets
    if (category === 'shirt' && isTie && part === 'collar' && !hasManualSourceOverride) {
      const tieCollar = SHIRT_TIE_COLLAR_ASSETS[id];
      if (tieCollar) {
        if (size === 'XL') {
          source = tieCollar.c2t;
        } else if (size === 'XXL') {
          source = tieCollar.c3t;
          patchTransform = { ...patchTransform, y: (patchTransform.y ?? 0) + 2, scaleX: 0.96 };
        } else {
          source = tieCollar.c1t;
        }
      }
    }

    let z: number = meta.layer; // BASE: TROUSER=100, TSHIRT=110, SHIRT=200

    // Fine tune Z
    if (category === 'shirt') {
      if (part === 'back') z = 0; // Behind body/neck (inner collar back band for formal shirts)
      if (part === 'back_sleeve') z = 10; // In front of avatarUri (zIndex: 5) to cover bare arms
      if (part === 'cuff' || part === 'back_cuff') z = 0; // Behind body arm (zIndex: 1) so inner cuff layer sits behind wrist
    }
    if (category === 'tshirt') {
      if (part === 'back') z = 0; // Behind body (only collar back patch); chest is front patch at sequence position 2
      if (part === 'tuck_torso') z = 94; // Tucked T-shirt torso renders cleanly under trousers (100/102/105)
    }
    if (category === 'shirt') {
      if (part === 'shoulder') z = 200; // Base shoulder drape under sleeve
      if (part === 'sleeve') z = 215; // SHIRT_SLEEVE: renders OVER shoulder (200) for uniform, seamless sleeve color
      if (part === 'collar') z = 220; // Collar lapels drape over shoulder (200) and chest (94/200)
      if (part === 'buttons') z = 225; // Buttons render over collar chest placket (220)
      // If buttoned_tucked, tuck torso and curved tummy cleanly under the trousers (100) and waistband (105)
      if (assetVariant.startsWith('buttoned_tucked')) {
        if (part === 'torso') z = 94; // Base torso under tummy
        if (part === 'tummy') z = 95; // Curved tummy drape over torso, under trousers
        if (part === 'buttons') z = 96; // Tucked buttons render over tucked torso/tummy, behind trousers (100-105)
      }
    }
    if (category === 'trouser') {
      if (part === 'torso') z = 100; // 1. Base torso component for each size
      if (part === 'legs' || part === 'leg') z = 102; // 2. Leg components attached over torso
      if (part === 'tummy') z = 105; // 3. Tummy component layered last for final drape
    }
    if (category === 'belt') {
      if (part === 'belt') z = 106; // Belt strap over trouser waistband (105)
      if (part === 'loop') z = 107; // Belt loops over belt strap (106)
    }
    if (category === 'jacket') {
      if (part === 'back') z = 0; // Behind body
      if (part === 'cuff' || part === 'back_cuff') z = 0; // Behind body arm so inner cuff layer sits behind wrist
      if (part === 'shirt_neck') z = 239; // Shirt collar peeking cleanly inside sweater crewneck
      if (part === 'collar') z = 242; // Sweater/jacket collar over torso and shirt_neck
      if (part === 'sleeve' || part === 'arms') z = 245; // On top of inner top sleeves (shirt sleeve is 215)
    }
    if (category === 'watch') {
      z = 200; // Under shirt sleeve (215) so sleeve cuff renders over watch
    }

    const merged = mergePatchConfig({
      defaultConfig: { x: 0, y: 0, scale: 1, scaleX: 1, rotation: 0 },
      categoryConfig,
      garmentConfig: {
        source,
        transform: patchTransform,
        maskBottom,
        maskTop,
        zIndex: z,
      },
      manualOverride: partOverride,
    });
    if (merged.disabled || !merged.source) continue;

    patches.push({
      id: `${category}_${id}_${part}`,
      category,
      part,
      source: merged.source,
      z: merged.zIndex ?? z,
      occludes,
      xOffset: merged.transform.x,
      yOffset: merged.transform.y,
      scale: merged.transform.scale,
      scaleX: merged.transform.scaleX,
      rotation: merged.transform.rotation,
      anchor: merged.transform.anchor,
      maskBottom: merged.maskBottom,
      maskTop: merged.maskTop,
      maskLeft: (data as any)?.maskLeft,
      maskRight: (data as any)?.maskRight,
      isCustomAdded: !!partOverride?.isCustomAdded,
      isOverridden: !!(partOverride && partOverride.enabled !== false),
    });
  }

  // Enforce user's exact T-shirt sequence:
  // 1 tummy, 2 chest, 3 neckline, 4 arms fitted for jacket, 5 normal arms, 6 shoulder, 7 tuck torso, 8 torso
  if (category === 'tshirt') {
    const TSHIRT_ORDER: Record<string, number> = {
      back: 0,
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
    patches.sort((a, b) => (TSHIRT_ORDER[a.part] || 50) - (TSHIRT_ORDER[b.part] || 50));
  }

  // Enforce sequential Trouser draping: 1 torso, 2 leg/legs, 3 tummy
  if (category === 'trouser') {
    const TROUSER_ORDER: Record<string, number> = {
      torso: 1,
      legs: 2,
      leg: 2,
      tummy: 3,
    };
    patches.sort((a, b) => (TROUSER_ORDER[a.part] || 50) - (TROUSER_ORDER[b.part] || 50));
  }

  return patches;
};

// Dummy exports for missing legacy functions
export const getClothingPatch = (category: string, id: string, size: string): any[] => [];

