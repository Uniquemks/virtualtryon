/**
 * Universal Fitting Engine for Virtual Try-On
 * 
 * Provides reference-standard fitting profiles for half-sleeve and full-sleeve shirts,
 * API-ready garment contract validation, and automated transform calculation.
 */

export type SleeveType = 'half' | 'full';
export type CollarType = 'classic' | 'mandarin' | 'notch' | 'band';
export type FittingProfileId = 'halfSleeve' | 'fullSleeve';

export interface TransformSpec {
  x: number;
  y: number;
  scale: number;
  scaleX?: number;
}

export interface PartFittingRule {
  transform: TransformSpec;
  maskBottom?: number;
  maskTop?: number;
  zIndex?: number;
}

export interface ShirtFittingConfig {
  garmentId: string;
  sleeveType: SleeveType;
  collarType?: CollarType;
  referenceProfile: FittingProfileId;
  scaleOverrides?: Record<string, Partial<TransformSpec>>;
  offsetOverrides?: Record<string, { x?: number; y?: number }>;
  requiresWristCuffs: boolean;
}

export interface ApiGarmentPayload {
  id: string;
  name: string;
  category: string;
  sleeveType?: SleeveType;
  collarType?: CollarType;
  variants?: Record<string, any>;
  sizes?: Record<string, any>;
  patches?: Record<string, any>;
  metadata?: Record<string, any>;
}

export interface ValidationReport {
  isValid: boolean;
  garmentId: string;
  sleeveType: SleeveType;
  collarType: CollarType;
  referenceProfile: FittingProfileId;
  errors: string[];
  warnings: string[];
}

/**
 * Mathematically calibrated dynamic back-collar transforms across all body sizes.
 * Dual-patch system: bp12 (XS, S) and bp3 (M, L, XL, XXL)
 * Eliminates background air protrusions and ensures 100% neck hugging symmetry.
 */
export function resolveCollarBackTransform(size: string): TransformSpec {
  switch (size?.toUpperCase()) {
    case 'XS':
    case 'S':
      return { x: 0, y: 0, scale: 1, scaleX: 1 };
    case 'M':
      return { x: 0, y: 0, scale: 1.01, scaleX: 1 };
    case 'L':
    case 'XL':
      return { x: 0, y: 1, scale: 1, scaleX: 0.985 };
    case 'XXL':
      return { x: 0, y: 2, scale: 1, scaleX: 0.985 };
    default:
      return { x: 0, y: 1, scale: 1, scaleX: 0.985 };
  }
}

/**
 * Universal Reference Profile A: Half-Sleeve Fitting Profile
 * Standardized from verified reference garment: "Notch Collar Shirt White" (white-shirt)
 * 
 * Characteristics:
 * - Natural 1:1 body-flush drape across S, M, L, XL, XXL
 * - No wrist cuffs (requiresWristCuffs = false)
 * - Controlled tuck maskBottom (10px) on torso/buttons for clean trouser waistband integration
 * - Sleeve drape aligned with bicep/tricep without outward lateral displacement
 */
export const HALF_SLEEVE_FITTING_PROFILE: Record<string, Record<string, Record<string, PartFittingRule>>> = {
  buttoned_tucked: {
    S: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 }, maskBottom: 10 },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('S') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
    M: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 }, maskBottom: 10 },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('M') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
    L: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.045 }, maskBottom: 10 },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      back: { transform: resolveCollarBackTransform('L') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
    XL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.055 }, maskBottom: 10 },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: resolveCollarBackTransform('XL') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
    XXL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 }, maskBottom: 10 },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.025 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
      back: { transform: resolveCollarBackTransform('XXL') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
    },
  },
  untucked: {
    S: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('S') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    M: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('M') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    L: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.045 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      back: { transform: resolveCollarBackTransform('L') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.055 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: resolveCollarBackTransform('XL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XXL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.025 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
      back: { transform: resolveCollarBackTransform('XXL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
  },
  unbuttoned_untucked: {
    S: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('S') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    M: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('M') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    L: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.045 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      back: { transform: resolveCollarBackTransform('L') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.055 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: resolveCollarBackTransform('XL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
    XXL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.025 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
      back: { transform: resolveCollarBackTransform('XXL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
    },
  },
};

/**
 * Universal Reference Profile B: Full-Sleeve Fitting Profile
 * Standardized from verified reference garment: "Dawn Blue Linen Shirt" (dawn-blue-linen-shirt)
 * 
 * Characteristics:
 * - Natural drape supporting wrist cuffs (requiresWristCuffs = true)
 * - Calibrated size-specific torso drape (S: 1.03x, M: 1.02x, XL: 1.03x)
 * - Shoulder-to-wrist continuous sleeve line
 * - Flush adjustment when worn under outerwear/jackets
 */
export const FULL_SLEEVE_FITTING_PROFILE: Record<string, Record<string, Record<string, PartFittingRule>>> = {
  buttoned_tucked: {
    S: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.045 }, maskBottom: 10 },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('S') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
      cuff: { transform: { x: 0, y: 0, scale: 1 } },
    },
    M: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 }, maskBottom: 10 },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1 } },
      tummy: { transform: { x: 0, y: 0, scale: 0.9, scaleX: 1 } },
      back: { transform: resolveCollarBackTransform('M') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
      cuff: { transform: { x: 0, y: 0, scale: 1 } },
    },
    L: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 }, maskBottom: 10 },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      back: { transform: resolveCollarBackTransform('L') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1.01 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
    XL: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 }, maskBottom: 10 },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      back: { transform: resolveCollarBackTransform('XL') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
    XXL: {
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 }, maskBottom: 10 },
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      back: { transform: resolveCollarBackTransform('XXL') },
      buttons: { transform: { x: 0, y: 0, scale: 1 }, maskBottom: 10 },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
  },
  untucked: {
    S: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.045 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: resolveCollarBackTransform('S') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1 } },
    },
    M: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: resolveCollarBackTransform('M') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1 } },
    },
    L: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
      back: { transform: resolveCollarBackTransform('L') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
    XL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 } },
      back: { transform: resolveCollarBackTransform('XL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
    XXL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.075 } },
      back: { transform: resolveCollarBackTransform('XXL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
  },
  unbuttoned_untucked: {
    S: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.045 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.01 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: resolveCollarBackTransform('S') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1 } },
    },
    M: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      back: { transform: resolveCollarBackTransform('M') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1 } },
    },
    L: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.02 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.04 } },
      back: { transform: resolveCollarBackTransform('L') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
    XL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.03 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.07 } },
      back: { transform: resolveCollarBackTransform('XL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
    XXL: {
      shoulder: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      torso: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.035 } },
      sleeve: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
      tummy: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.075 } },
      back: { transform: resolveCollarBackTransform('XXL') },
      collar: { transform: { x: 0, y: 0, scale: 1 } },
      cuff: { transform: { x: 0, y: 0, scale: 1, scaleX: 1.0 } },
    },
  },
};

/**
 * Universal sleeve-type registry for known wardrobe garments.
 * Future API garments supply sleeveType in their payload metadata.
 */
export const SHIRT_FITTING_REGISTRY: Record<string, ShirtFittingConfig> = {
  // --- HALF-SLEEVE SHIRTS ---
  'white-shirt': {
    garmentId: 'white-shirt',
    sleeveType: 'half',
    collarType: 'notch',
    referenceProfile: 'halfSleeve',
    requiresWristCuffs: false,
  },
  'notch-collar-powder-pink': {
    garmentId: 'notch-collar-powder-pink',
    sleeveType: 'half',
    collarType: 'notch',
    referenceProfile: 'halfSleeve',
    requiresWristCuffs: false,
  },
  'notch-collar-pumpkin': {
    garmentId: 'notch-collar-pumpkin',
    sleeveType: 'half',
    collarType: 'notch',
    referenceProfile: 'halfSleeve',
    requiresWristCuffs: false,
  },
  'notch-collar-butter-yellow': {
    garmentId: 'notch-collar-butter-yellow',
    sleeveType: 'half',
    collarType: 'notch',
    referenceProfile: 'halfSleeve',
    requiresWristCuffs: false,
  },

  // --- FULL-SLEEVE SHIRTS ---
  'dawn-blue-linen-shirt': {
    garmentId: 'dawn-blue-linen-shirt',
    sleeveType: 'full',
    collarType: 'mandarin',
    referenceProfile: 'fullSleeve',
    requiresWristCuffs: true,
  },
  'blue-linen-shirt': {
    garmentId: 'blue-linen-shirt',
    sleeveType: 'full',
    collarType: 'classic',
    referenceProfile: 'fullSleeve',
    requiresWristCuffs: true,
  },
  'olive-linen-shirt': {
    garmentId: 'olive-linen-shirt',
    sleeveType: 'full',
    collarType: 'classic',
    referenceProfile: 'fullSleeve',
    requiresWristCuffs: true,
  },
  'black-linen-shirt': {
    garmentId: 'black-linen-shirt',
    sleeveType: 'full',
    collarType: 'classic',
    referenceProfile: 'fullSleeve',
    requiresWristCuffs: true,
  },
  'white-linen-shirt': {
    garmentId: 'white-linen-shirt',
    sleeveType: 'full',
    collarType: 'classic',
    referenceProfile: 'fullSleeve',
    requiresWristCuffs: true,
  },
};

/**
 * Resolves the collar type of a garment using metadata, registry, or patch inspection.
 */
export function resolveCollarType(
  garmentId: string,
  metadata?: Record<string, any>,
  patchAssetPath?: string
): CollarType {
  if (metadata?.collarType) return metadata.collarType;
  if (SHIRT_FITTING_REGISTRY[garmentId]?.collarType) {
    return SHIRT_FITTING_REGISTRY[garmentId].collarType!;
  }
  if (patchAssetPath) {
    const lower = patchAssetPath.toLowerCase();
    if (lower.includes('mandarin') || lower.includes('band')) return 'mandarin';
    if (lower.includes('notch')) return 'notch';
  }
  return 'classic';
}

/**
 * Resolves the sleeve type of a garment using metadata, registry, or patch inspection.
 */
export function resolveSleeveType(
  garmentId: string,
  metadata?: Record<string, any>,
  patchAssetPath?: string
): SleeveType {
  // 1. Direct explicit metadata (e.g. from API)
  if (metadata?.sleeveType === 'half' || metadata?.sleeveType === 'full') {
    return metadata.sleeveType;
  }

  // 2. Registry lookup
  if (SHIRT_FITTING_REGISTRY[garmentId]) {
    return SHIRT_FITTING_REGISTRY[garmentId].sleeveType;
  }

  // 3. Asset path inspection heuristic (non-destructive)
  if (patchAssetPath) {
    const lower = patchAssetPath.toLowerCase();
    if (lower.includes('half') || lower.includes('short') || lower.includes('notch collar')) {
      return 'half';
    }
  }

  // 4. Default safe fallback
  return 'full';
}

/**
 * Resolves the appropriate fitting rule for a given shirt part.
 */
export function resolveShirtPartTransform(
  garmentId: string,
  part: string,
  variant: string,
  size: string,
  hasJacket: boolean = false,
  metadata?: Record<string, any>
): { transform: TransformSpec; maskBottom?: number; maskTop?: number } {
  const sleeveType = resolveSleeveType(garmentId, metadata);
  const profile = sleeveType === 'half' ? HALF_SLEEVE_FITTING_PROFILE : FULL_SLEEVE_FITTING_PROFILE;

  const ruleVariant = profile[variant] || profile['buttoned_tucked'] || {};
  const ruleSize = ruleVariant[size] || ruleVariant['M'] || {};
  const partRule = ruleSize[part] || (part === 'chest' ? ruleSize['back_sleeve'] : undefined);

  let transform: TransformSpec = partRule
    ? { ...partRule.transform }
    : { x: 0, y: 0, scale: 1, scaleX: 1 };
  let maskBottom = partRule?.maskBottom;
  let maskTop = partRule?.maskTop;

  // Outerwear / Jacket flush constraint (Mode B: Fitted with jacket)
  // When a jacket is being worn over a shirt, the shirt torso must stay flush (scale: 1, scaleX: 1)
  // When no jacket is worn (Mode A: Relaxed), the calibrated profile scaleX (e.g. 1.03) provides natural drape volume.
  if (hasJacket && (part === 'torso' || part === 'tummy')) {
    transform = {
      ...transform,
      x: 0,
      y: 0,
      scale: 1.0,
      scaleX: 1.0,
    };
  }

  // Tucking mask bottom constraint for trousers
  if (variant.startsWith('buttoned_tucked')) {
    if (part === 'buttons') {
      maskBottom = 10;
    } else if (part === 'torso' || part === 'tummy') {
      if (maskBottom === undefined) maskBottom = 10;
    }
  }

  // Open collar button maskTop constraint:
  // For open/unbuttoned shirts, mask unfastened collar button from bare neck skin
  if (part === 'buttons' && !variant.endsWith('_tie')) {
    if (maskTop === undefined) {
      maskTop = 23;
    }
  }

  // Dynamic collar back patch (bp12 / bp3) stand draping constraint:
  // For classic and notch collars, dynamically calibrate rear collar stand using resolveCollarBackTransform(size)
  // so the collar band hugs the neck contour symmetrically and fills the stand gap next to the collar lapels
  // without protruding into the background air.
  // For mandarin / band collars (Dawn Blue Linen), original unscaled stand { x: 0, y: 0, scale: 1, scaleX: 1 } is preserved.
  if (part === 'back') {
    const collarType = resolveCollarType(garmentId, metadata);
    if (collarType === 'classic' || collarType === 'notch') {
      const calibrated = resolveCollarBackTransform(size);
      transform = {
        ...transform,
        x: calibrated.x,
        y: calibrated.y,
        scale: calibrated.scale,
        scaleX: calibrated.scaleX,
      };
    } else if (collarType === 'mandarin') {
      transform = {
        ...transform,
        x: 0,
        y: 0,
        scale: 1,
        scaleX: 1,
      };
    }
  }

  return { transform, maskBottom, maskTop };
}

/**
 * Validates an incoming API garment payload against try-on architectural requirements.
 */
export function validateApiGarmentPayload(payload: ApiGarmentPayload): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!payload.id) errors.push('Missing required garment ID.');
  if (!payload.name) errors.push('Missing required garment name.');
  if (payload.category !== 'shirt' && payload.category !== 'shirts') {
    warnings.push(`Expected category 'shirt', got '${payload.category}'.`);
  }

  const sleeveType = resolveSleeveType(payload.id, payload.metadata || payload);
  const collarType = resolveCollarType(payload.id, payload.metadata || payload);
  const referenceProfile: FittingProfileId = sleeveType === 'half' ? 'halfSleeve' : 'fullSleeve';

  return {
    isValid: errors.length === 0,
    garmentId: payload.id || 'unknown',
    sleeveType,
    collarType,
    referenceProfile,
    errors,
    warnings,
  };
}
