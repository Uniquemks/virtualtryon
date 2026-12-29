import React, { createContext, useContext, useRef, useState } from 'react';

type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

interface AvatarState {
  size: Size;
  setSize: (size: Size) => void;
  selectedCombo: string | null;
  selectCombo: (comboId: string | null) => void;
  selectedProducts: Record<string, string>;
  setProduct: (category: string, id: string | null) => void;
  showDebug: boolean;
  setShowDebug: (show: boolean | ((prev: boolean) => boolean)) => void;
  bodyType: 'Slim' | 'Medium' | 'Athletic' | 'Heavy';
  setBodyType: (type: 'Slim' | 'Medium' | 'Athletic' | 'Heavy') => void;

  // Custom Generated Avatar States
  avatarUri: string | null;
  avatarMetadata: any | null;
  selfieUri: string | null;
  bodyUri: string | null;
  userName: string;
  userGender: 'Male' | 'Female';
  userHeight: string;

  // Dynamic API Wardrobe States
  dynamicInner: any | null;
  dynamicTop: any | null;
  dynamicBottom: any | null;
  dynamicShoes: any | null;
  dynamicGoggles: any | null;
  dynamicCap: any | null;
  dynamicCategoryItems: Record<string, any[]>;

  // Draping State
  isDraping: boolean;
  setIsDraping: (loading: boolean | ((prev: boolean) => boolean)) => void;

  // Editable Patch Override Version
  patchVersion: number;
  bumpPatchVersion: () => void;

  // Actions
  setCustomAvatar: (uri: string | null, metadata: any | null) => void;
  setSelfieUri: (uri: string | null) => void;
  setBodyUri: (uri: string | null) => void;
  setProfileInfo: (name: string, gender: 'Male' | 'Female', height: string) => void;
  resetAvatar: () => void;
  setDynamicInner: (val: any) => void;
  setDynamicTop: (val: any) => void;
  setDynamicBottom: (val: any) => void;
  setDynamicShoes: (val: any) => void;
  setDynamicGoggles: (val: any) => void;
  setDynamicCap: (val: any) => void;
  setDynamicCategoryItems: (val: Record<string, any[]>) => void;
  clearDynamicSelections: () => void;
}

export const DEFAULT_PRODUCTS: Record<string, string> = {
  tshirt: 'white-tshirt',
  trouser: 'jeans',
  shoes: 'red-shoes'
};

const AvatarContext = createContext<AvatarState | undefined>(undefined);

export const AvatarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [size, setSize] = useState<Size>('M');
  const [selectedCombo, setSelectedCombo] = useState<string | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<Record<string, string>>({
    ...DEFAULT_PRODUCTS
  });
  const [showDebug, setShowDebug] = useState<boolean>(false);
  const [bodyType, setBodyType] = useState<'Slim' | 'Medium' | 'Athletic' | 'Heavy'>('Medium');
  const [isDraping, setIsDraping] = useState<boolean>(false);
  const [patchVersion, setPatchVersion] = useState<number>(0);
  const bumpPatchVersion = () => setPatchVersion(v => v + 1);
  const hasExplicitTshirt = useRef<boolean>(false);

  // Custom states
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [avatarMetadata, setAvatarMetadata] = useState<any | null>(null);
  const [selfieUri, setSelfieUri] = useState<string | null>(null);
  const [bodyUri, setBodyUri] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [userGender, setUserGender] = useState<'Male' | 'Female'>('Male');
  const [userHeight, setUserHeight] = useState<string>('');

  // Dynamic API Wardrobe states
  const [dynamicInner, setDynamicInner] = useState<any | null>(null);
  const [dynamicTop, setDynamicTop] = useState<any | null>(null);
  const [dynamicBottom, setDynamicBottom] = useState<any | null>(null);
  const [dynamicShoes, setDynamicShoes] = useState<any | null>(null);
  const [dynamicGoggles, setDynamicGoggles] = useState<any | null>(null);
  const [dynamicCap, setDynamicCap] = useState<any | null>(null);
  const [dynamicCategoryItems, setDynamicCategoryItems] = useState<Record<string, any[]>>({});

  const selectCombo = (comboId: string | null) => {
    hasExplicitTshirt.current = false;
    setSelectedCombo(comboId);
    if (comboId) {
      // When a combo is selected, clear individual products to rely entirely on the combo's definition
      setSelectedProducts({});
    } else {
      // When combo is cleared/cancelled, restore default draped clothes
      setSelectedProducts({ ...DEFAULT_PRODUCTS });
    }
  };

  const setProduct = (category: string, id: string | null) => {
    if (category === 'tshirt') {
      hasExplicitTshirt.current = id !== null;
    }
    const currentCombo = selectedCombo;
    setSelectedCombo(null); // break combo when custom product is selected
    setSelectedProducts(prev => {
      let base: Record<string, string> = { ...prev };
      if (currentCombo || Object.keys(prev).length === 0) {
        base = { ...DEFAULT_PRODUCTS };
      }
      const next = { ...base };
      if (id === null) {
        delete next[category];
        // If unselecting shirt and no tops remain, restore default tshirt
        if (category === 'shirt' && !next.tshirt) {
          next.tshirt = DEFAULT_PRODUCTS.tshirt;
        }
        // If unselecting tshirt and no tops remain, restore default tshirt
        if (category === 'tshirt' && !next.shirt) {
          next.tshirt = DEFAULT_PRODUCTS.tshirt;
        }
        // If unselecting trouser and no bottom remains, restore default trouser
        if (category === 'trouser') {
          next.trouser = DEFAULT_PRODUCTS.trouser;
        }
      } else {
        // Only auto-remove the initial default tshirt if the user has not explicitly draped a tshirt
        // and was not already wearing a shirt+tshirt combination.
        if (category === 'shirt' && !hasExplicitTshirt.current && !prev.shirt && next.tshirt === DEFAULT_PRODUCTS.tshirt) {
          delete next.tshirt;
        }
        next[category] = id;
      }
      // Ensure bottom and shoes are always present
      if (!next.trouser && !next.shorts) {
        next.trouser = DEFAULT_PRODUCTS.trouser;
      }
      if (!next.shoes) {
        next.shoes = DEFAULT_PRODUCTS.shoes;
      }
      return next;
    });
  };

  const setCustomAvatar = (uri: string | null, metadata: any | null) => {
    setAvatarUri(uri);
    setAvatarMetadata(metadata);

    // Reset any clothing draped on the previous avatar so the newly generated avatar starts clean
    if (uri) {
      hasExplicitTshirt.current = false;
      setSelectedCombo(null);
      clearDynamicSelections();
      setSelectedProducts({ ...DEFAULT_PRODUCTS });
    }

    if (metadata?.detectedSize) {
      const validSizes: Size[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
      const detected = String(metadata.detectedSize).toUpperCase() as Size;
      if (validSizes.includes(detected)) {
        setSize(detected);
        return;
      }
    }
    if (metadata && metadata.sizeCode) {
      // Fallback sizing group matching when detectedSize is absent
      if (metadata.sizeCode === 'A' && metadata.tummyIndex === 4) {
        setSize('XL');
        return;
      }
      const mapping: Record<string, Size> = {
        S: 'S',
        M: 'M',
        A: 'L',
        H: 'XXL',
      };
      const resolvedSize = mapping[metadata.sizeCode] || 'M';
      setSize(resolvedSize);
    }
  };

  const setProfileInfo = (name: string, gender: 'Male' | 'Female', height: string) => {
    setUserName(name);
    setUserGender(gender);
    setUserHeight(height);
  };

  const clearDynamicSelections = () => {
    setDynamicInner(null);
    setDynamicTop(null);
    setDynamicBottom(null);
    setDynamicShoes(null);
    setDynamicGoggles(null);
    setDynamicCap(null);
  };

  const resetAvatar = () => {
    setAvatarUri(null);
    setAvatarMetadata(null);
    setSelfieUri(null);
    setBodyUri(null);
    setUserName('');
    setUserGender('Male');
    setUserHeight('');
    clearDynamicSelections();
    setSelectedCombo(null);
    setSize('M');
    setBodyType('Medium');
    setSelectedProducts({
      ...DEFAULT_PRODUCTS
    });
  };

  return (
    <AvatarContext.Provider value={{ 
      size, setSize, 
      selectedCombo, selectCombo,
      selectedProducts, setProduct,
      showDebug, setShowDebug, bodyType, setBodyType,
      isDraping, setIsDraping,
      patchVersion, bumpPatchVersion,
      avatarUri, avatarMetadata, selfieUri, bodyUri, userName, userGender, userHeight,
      dynamicInner, dynamicTop, dynamicBottom, dynamicShoes, dynamicGoggles, dynamicCap, dynamicCategoryItems,
      setCustomAvatar, setSelfieUri, setBodyUri, setProfileInfo, resetAvatar,
      setDynamicInner, setDynamicTop, setDynamicBottom, setDynamicShoes, setDynamicGoggles, setDynamicCap, setDynamicCategoryItems,
      clearDynamicSelections
    }}>
      {children}
    </AvatarContext.Provider>
  );
};

export const useAvatar = () => {
  const context = useContext(AvatarContext);
  if (!context) throw new Error('useAvatar must be used within an AvatarProvider');
  return context;
};
