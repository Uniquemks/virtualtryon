/**
 * Patch Management, Asset Abstraction, Priority Merging & Validation Engine
 *
 * Configuration Priority Order (highest -> lowest):
 *   1. Valid saved manual override (runtime edit / replace / add / remove)
 *   2. Garment-specific configuration (CLOTHING_ASSET_MAP / DYNAMIC_GARMENT_REGISTRY)
 *   3. Validated category-level fitting profile (fittingEngine)
 *   4. Default system configuration ({ x: 0, y: 0, scale: 1, scaleX: 1, rotation: 0 })
 */

export type AnchorPreset = 'center' | 'top' | 'bottom' | 'left' | 'right';

export interface PatchTransform {
  x?: number;
  y?: number;
  scale?: number;
  scaleX?: number;
  rotation?: number;
  anchor?: AnchorPreset;
}

export interface PatchAssetMetadata {
  source: any;
  isRemote?: boolean;
  cacheVersion?: number;
  format?: string;
}

export interface ManualPatchOverride {
  enabled?: boolean;
  disabled?: boolean;
  isCustomAdded?: boolean;
  role?: string;
  source?: any;
  cacheVersion?: number;
  x?: number;
  y?: number;
  scale?: number;
  scaleX?: number;
  rotation?: number;
  anchor?: AnchorPreset;
  zIndex?: number;
  maskTop?: number;
  maskBottom?: number;
  dimensions?: { w: number; h: number };
  updatedAt?: string;
}

export interface GarmentOverrideKey {
  category: string;
  garmentId: string;
  variant: string;
  size: string;
}

export interface PatchValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export const REQUIRED_ROLES_BY_CATEGORY: Record<string, string[]> = {
  shirt: ['collar'],
  tshirt: [],
  trouser: ['legs'],
  shorts: ['legs'],
  jacket: ['torso'],
  coat: ['torso'],
  sweater: ['torso'],
  shoes: ['main'],
  cap: ['main'],
  scarf: ['main'],
  tie: ['main'],
  glasses: ['main'],
  watch: ['main'],
  bag: ['main'],
};

const SUPPORTED_IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg'];
const STORAGE_KEY = 'vto_manual_patch_overrides_v1';

// In-memory store (synced with localStorage when available)
let overrideStore: Record<string, Record<string, ManualPatchOverride>> = {};
let storeLoaded = false;

export function buildOverrideKey(
  category: string,
  garmentId: string,
  variant: string,
  size: string
): string {
  return `${category}::${garmentId}::${variant || 'normal'}::${size || 'M'}`;
}

function getStorage(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && (globalThis as any).localStorage) {
      return (globalThis as any).localStorage as Storage;
    }
  } catch {
    // Ignore restricted storage environments
  }
  return null;
}

export function loadManualOverrides(): Record<string, Record<string, ManualPatchOverride>> {
  if (storeLoaded) return overrideStore;
  storeLoaded = true;
  const storage = getStorage();
  if (!storage) return overrideStore;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        overrideStore = parsed;
      }
    }
  } catch (err) {
    console.warn('[patchManager] Failed to load manual overrides from storage:', err);
  }
  return overrideStore;
}

export function saveManualOverrides(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(overrideStore));
  } catch (err) {
    console.warn('[patchManager] Failed to persist manual overrides:', err);
  }
}

export function reloadManualOverridesFromStorage(): Record<string, Record<string, ManualPatchOverride>> {
  storeLoaded = false;
  overrideStore = {};
  return loadManualOverrides();
}

/**
 * Normalizes local `require(...)`, `{ uri }`, data URIs, and remote URLs.
 * Appends a cache-busting query param when `cacheVersion` is set on remote URLs.
 */
export function resolvePatchAssetSource(source: any, cacheVersion?: number): any {
  if (source === null || source === undefined) return null;
  if (typeof source === 'number') return source; // React Native Metro asset ID

  if (typeof source === 'string') {
    const trimmed = source.trim();
    if (!trimmed) return null;
    if (
      cacheVersion &&
      (trimmed.startsWith('http://') || trimmed.startsWith('https://'))
    ) {
      const sep = trimmed.includes('?') ? '&' : '?';
      return { uri: `${trimmed}${sep}v=${cacheVersion}` };
    }
    return { uri: trimmed };
  }

  if (typeof source === 'object') {
    if (typeof source.uri === 'string') {
      const trimmed = source.uri.trim();
      if (!trimmed) return null;
      if (
        cacheVersion &&
        (trimmed.startsWith('http://') || trimmed.startsWith('https://')) &&
        !trimmed.includes(`v=${cacheVersion}`)
      ) {
        const sep = trimmed.includes('?') ? '&' : '?';
        return { ...source, uri: `${trimmed}${sep}v=${cacheVersion}` };
      }
      return source;
    }
    // Expo Web Metro require() can return a module object or asset object
    return source;
  }

  return null;
}

export function isSupportedImageFormat(source: any): boolean {
  if (typeof source === 'number') return true;
  const uri = typeof source === 'string' ? source : source?.uri;
  if (typeof uri !== 'string') {
    // Metro web compiled asset object without string uri
    return typeof source === 'object' && source !== null;
  }
  const lower = uri.toLowerCase();
  if (lower.startsWith('data:image/')) return true;
  if (lower.startsWith('blob:')) return true;
  const cleanPath = lower.split('?')[0].split('#')[0];
  if (SUPPORTED_IMAGE_EXTENSIONS.some(ext => cleanPath.endsWith(ext))) return true;
  // Allow extensionless CDN / signed API URLs
  if (lower.startsWith('http://') || lower.startsWith('https://')) return true;
  return false;
}

export function validatePatchConfig(
  category: string,
  garmentId: string,
  part: string,
  config: ManualPatchOverride
): PatchValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const prefix = `[${category}/${garmentId}:${part}]`;

  if (config.disabled) {
    const required = REQUIRED_ROLES_BY_CATEGORY[category] || [];
    if (required.includes(part)) {
      warnings.push(`${prefix} Disabling a required patch role ('${part}') may leave an incomplete garment.`);
    }
    return { isValid: true, errors, warnings };
  }

  if (config.source !== undefined) {
    const resolved = resolvePatchAssetSource(config.source, config.cacheVersion);
    if (!resolved) {
      errors.push(`${prefix} Patch asset source is missing or empty.`);
    } else if (!isSupportedImageFormat(config.source)) {
      errors.push(`${prefix} Unsupported image format. Supported: ${SUPPORTED_IMAGE_EXTENSIONS.join(', ')}.`);
    }
  } else if (config.isCustomAdded) {
    errors.push(`${prefix} Newly added patch must provide a valid image source.`);
  }

  if (config.scale !== undefined) {
    if (typeof config.scale !== 'number' || !Number.isFinite(config.scale) || config.scale < 0.05 || config.scale > 5) {
      errors.push(`${prefix} Invalid scale (${config.scale}); must be between 0.05 and 5.`);
    }
  }
  if (config.scaleX !== undefined) {
    if (typeof config.scaleX !== 'number' || !Number.isFinite(config.scaleX) || config.scaleX < 0.05 || config.scaleX > 5) {
      errors.push(`${prefix} Invalid scaleX (${config.scaleX}); must be between 0.05 and 5.`);
    }
  }
  if (config.x !== undefined && (typeof config.x !== 'number' || !Number.isFinite(config.x) || Math.abs(config.x) > 2000)) {
    errors.push(`${prefix} Invalid X offset (${config.x}); must be within [-2000, 2000].`);
  }
  if (config.y !== undefined && (typeof config.y !== 'number' || !Number.isFinite(config.y) || Math.abs(config.y) > 2000)) {
    errors.push(`${prefix} Invalid Y offset (${config.y}); must be within [-2000, 2000].`);
  }
  if (config.rotation !== undefined && (typeof config.rotation !== 'number' || !Number.isFinite(config.rotation) || config.rotation < -360 || config.rotation > 360)) {
    errors.push(`${prefix} Invalid rotation (${config.rotation}); must be within [-360, 360].`);
  }
  if (config.zIndex !== undefined && (typeof config.zIndex !== 'number' || !Number.isFinite(config.zIndex) || config.zIndex < -100 || config.zIndex > 1000)) {
    errors.push(`${prefix} Invalid zIndex (${config.zIndex}); must be within [-100, 1000].`);
  }
  if (config.maskTop !== undefined && (config.maskTop < 0 || config.maskTop > 99)) {
    errors.push(`${prefix} Invalid maskTop (${config.maskTop}); must be within [0, 99].`);
  }
  if (config.maskBottom !== undefined && (config.maskBottom < 0 || config.maskBottom > 99)) {
    errors.push(`${prefix} Invalid maskBottom (${config.maskBottom}); must be within [0, 99].`);
  }

  return { isValid: errors.length === 0, errors, warnings };
}

export function getGarmentOverrides(
  category: string,
  garmentId: string,
  variant: string,
  size: string
): Record<string, ManualPatchOverride> {
  loadManualOverrides();
  const exactKey = buildOverrideKey(category, garmentId, variant, size);
  const allSizeKey = buildOverrideKey(category, garmentId, variant, '*');
  return {
    ...(overrideStore[allSizeKey] || {}),
    ...(overrideStore[exactKey] || {}),
  };
}

/**
 * Edit or create a manual override for a patch role.
 * Preserves unrelated patches on the same garment.
 */
export function setPatchOverride(
  category: string,
  garmentId: string,
  variant: string,
  size: string,
  part: string,
  patchEdit: ManualPatchOverride
): PatchValidationResult {
  loadManualOverrides();
  const key = buildOverrideKey(category, garmentId, variant, size);
  const prev = overrideStore[key]?.[part] || {};
  const merged: ManualPatchOverride = {
    ...prev,
    ...patchEdit,
    enabled: patchEdit.enabled !== undefined ? patchEdit.enabled : true,
    updatedAt: new Date().toISOString(),
  };

  const validation = validatePatchConfig(category, garmentId, part, merged);
  if (!validation.isValid) {
    return validation;
  }

  if (!overrideStore[key]) overrideStore[key] = {};
  overrideStore[key][part] = merged;
  saveManualOverrides();
  return validation;
}

/**
 * Replace an existing patch's image without touching its role or unrelated patches.
 * Increments `cacheVersion` to bust stale image caches.
 */
export function replacePatchAsset(
  category: string,
  garmentId: string,
  variant: string,
  size: string,
  part: string,
  newSource: any
): PatchValidationResult {
  loadManualOverrides();
  const key = buildOverrideKey(category, garmentId, variant, size);
  const prev = overrideStore[key]?.[part];
  const nextVersion = (prev?.cacheVersion || 0) + 1;

  return setPatchOverride(category, garmentId, variant, size, part, {
    source: newSource,
    cacheVersion: nextVersion,
    disabled: false,
    enabled: true,
  });
}

/**
 * Non-destructively remove/disable a patch from a garment configuration.
 * Never deletes physical asset files from storage.
 */
export function removePatchFromConfig(
  category: string,
  garmentId: string,
  variant: string,
  size: string,
  part: string
): PatchValidationResult {
  loadManualOverrides();
  const key = buildOverrideKey(category, garmentId, variant, size);
  const existing = overrideStore[key]?.[part];

  // If it was a custom-added patch, delete it cleanly from overrides
  if (existing?.isCustomAdded) {
    delete overrideStore[key][part];
    if (Object.keys(overrideStore[key]).length === 0) {
      delete overrideStore[key];
    }
    saveManualOverrides();
    return { isValid: true, errors: [], warnings: [] };
  }

  return setPatchOverride(category, garmentId, variant, size, part, {
    disabled: true,
    enabled: true,
  });
}

/**
 * Add a brand-new patch (with any semantic role) to an existing garment configuration.
 */
export function addNewPatchToConfig(
  category: string,
  garmentId: string,
  variant: string,
  size: string,
  part: string,
  config: ManualPatchOverride
): PatchValidationResult {
  return setPatchOverride(category, garmentId, variant, size, part, {
    ...config,
    role: part,
    isCustomAdded: true,
    disabled: false,
    enabled: true,
    cacheVersion: (config.cacheVersion || 0) + 1,
  });
}

export function restoreGarmentDefaults(
  category: string,
  garmentId: string,
  variant?: string,
  size?: string
): void {
  loadManualOverrides();
  if (variant && size) {
    delete overrideStore[buildOverrideKey(category, garmentId, variant, size)];
  } else {
    const prefix = `${category}::${garmentId}::`;
    Object.keys(overrideStore).forEach(k => {
      if (k.startsWith(prefix)) {
        delete overrideStore[k];
      }
    });
  }
  saveManualOverrides();
}

export function restoreAllDefaults(): void {
  storeLoaded = true;
  overrideStore = {};
  saveManualOverrides();
}

/**
 * 4-Tier Configuration Priority Merger:
 *   1. Valid saved manual override
 *   2. Garment-specific configuration (CLOTHING_ASSET_MAP)
 *   3. Validated category-level fitting profile (fittingEngine)
 *   4. Default system configuration
 */
export function mergePatchConfig(args: {
  defaultConfig?: PatchTransform;
  categoryConfig?: { transform?: PatchTransform; maskTop?: number; maskBottom?: number; zIndex?: number };
  garmentConfig?: {
    source?: any;
    transform?: PatchTransform;
    maskTop?: number;
    maskBottom?: number;
    zIndex?: number;
  };
  manualOverride?: ManualPatchOverride;
}): {
  source: any;
  transform: Required<Pick<PatchTransform, 'x' | 'y' | 'scale' | 'scaleX' | 'rotation'>> & { anchor?: AnchorPreset };
  maskTop?: number;
  maskBottom?: number;
  zIndex?: number;
  disabled: boolean;
} {
  const { defaultConfig, categoryConfig, garmentConfig, manualOverride } = args;
  const activeOverride = manualOverride && manualOverride.enabled !== false ? manualOverride : undefined;

  if (activeOverride?.disabled) {
    return {
      source: null,
      transform: { x: 0, y: 0, scale: 1, scaleX: 1, rotation: 0 },
      disabled: true,
    };
  }

  const def = defaultConfig || {};
  const catT = categoryConfig?.transform || {};
  const garT = garmentConfig?.transform || {};

  // Priority: manualOverride -> garmentConfig -> categoryConfig -> defaultConfig
  const x = activeOverride?.x ?? garT.x ?? catT.x ?? def.x ?? 0;
  const y = activeOverride?.y ?? garT.y ?? catT.y ?? def.y ?? 0;
  const scale = activeOverride?.scale ?? garT.scale ?? catT.scale ?? def.scale ?? 1;
  const scaleX = activeOverride?.scaleX ?? garT.scaleX ?? catT.scaleX ?? def.scaleX ?? 1;
  const rotation = activeOverride?.rotation ?? garT.rotation ?? catT.rotation ?? def.rotation ?? 0;
  const anchor = activeOverride?.anchor ?? garT.anchor ?? catT.anchor ?? def.anchor;

  const rawSource = activeOverride?.source !== undefined ? activeOverride.source : garmentConfig?.source;
  const source = resolvePatchAssetSource(rawSource, activeOverride?.cacheVersion);

  const maskTop = activeOverride?.maskTop ?? garmentConfig?.maskTop ?? categoryConfig?.maskTop;
  const maskBottom = activeOverride?.maskBottom ?? garmentConfig?.maskBottom ?? categoryConfig?.maskBottom;
  const zIndex = activeOverride?.zIndex ?? garmentConfig?.zIndex ?? categoryConfig?.zIndex;

  return {
    source,
    transform: { x, y, scale, scaleX, rotation, ...(anchor ? { anchor } : {}) },
    maskTop,
    maskBottom,
    zIndex,
    disabled: false,
  };
}
