export enum RenderLayer {
  BODY = 0,
  TROUSER = 100,
  SHORTS = 100,
  BELT = 106,
  TSHIRT = 110,
  SHIRT = 200,
  WATCH = 200,
  SHIRT_SLEEVE = 215,
  TIE = 226,
  SWEATER = 220,
  SCARF = 230,
  JACKET = 240,
  COAT = 250,
  SHOES = 90,
  BAG = 350,
  CAP = 400,
  ACCESSORY = 450
}

export const GARMENT_META = {
  tshirt: {
    layer: RenderLayer.TSHIRT,
    variants: {
      untucked: {
        occludes: []
      }
    }
  },
  shirt: {
    layer: RenderLayer.SHIRT,
    variants: {
      buttoned_tucked: {
        occludes: ['tshirt_torso', 'tshirt_tummy', 'tshirt_shoulder', 'tshirt_sleeve', 'tshirt_chest', 'tshirt_neck', 'tshirt_back']
      },
      unbuttoned_untucked: {
        occludes: ['tshirt_shoulder', 'tshirt_sleeve', 'tshirt_back']
      },
      untucked: {
        occludes: ['tshirt_shoulder', 'tshirt_sleeve', 'tshirt_back']
      },
      buttoned_tucked_tie: {
        occludes: ['tshirt_torso', 'tshirt_tummy', 'tshirt_shoulder', 'tshirt_sleeve', 'tshirt_chest', 'tshirt_neck', 'tshirt_back']
      },
      unbuttoned_untucked_tie: {
        occludes: ['tshirt_shoulder', 'tshirt_sleeve', 'tshirt_back']
      }
    }
  },
  trouser: {
    layer: RenderLayer.TROUSER,
    variants: {
      normal: {
        occludes: []
      }
    }
  },
  shorts: {
    layer: RenderLayer.SHORTS,
    variants: {
      normal: {
        occludes: []
      }
    }
  },
  sweater: {
    layer: RenderLayer.SWEATER,
    variants: {
      normal: { occludes: [] }
    }
  },
  coat: {
    layer: RenderLayer.COAT,
    variants: {
      normal: { occludes: [] }
    }
  },
  jacket: {
    layer: RenderLayer.JACKET,
    variants: {
      normal: { occludes: ['shirt_sleeve', 'shirt_back_sleeve', 'tshirt_sleeve', 'tshirt_chest', 'shirt_shoulder', 'tshirt_shoulder', 'shirt_cuff', 'shirt_back_cuff', 'tshirt_cuff'] },
      unbuttoned_untucked: { occludes: ['shirt_sleeve', 'shirt_back_sleeve', 'tshirt_sleeve', 'tshirt_chest', 'shirt_shoulder', 'tshirt_shoulder', 'shirt_cuff', 'shirt_back_cuff', 'tshirt_cuff'] },
      untucked: { occludes: ['shirt_sleeve', 'shirt_back_sleeve', 'tshirt_sleeve', 'tshirt_chest', 'shirt_shoulder', 'tshirt_shoulder', 'shirt_cuff', 'shirt_back_cuff', 'tshirt_cuff'] }
    }
  },
  tie: {
    layer: RenderLayer.TIE,
    variants: {
      normal: { occludes: [] }
    }
  },
  belt: {
    layer: RenderLayer.BELT,
    variants: {
      normal: { occludes: [] }
    }
  },
  scarf: {
    layer: RenderLayer.SCARF,
    variants: {
      normal: { occludes: [] }
    }
  },
  shoes: {
    layer: RenderLayer.SHOES,
    variants: {
      normal: { occludes: [] }
    }
  },
  cap: {
    layer: RenderLayer.CAP,
    variants: {
      normal: { occludes: [] }
    }
  },
  bag: {
    layer: RenderLayer.BAG,
    variants: {
      normal: { occludes: [] }
    }
  },
  watch: {
    layer: RenderLayer.WATCH,
    variants: {
      normal: { occludes: [] }
    }
  },
  glasses: {
    layer: RenderLayer.ACCESSORY,
    variants: {
      normal: { occludes: [] }
    }
  }
};
