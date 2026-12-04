import { OutfitCombo } from '../../types/outfit';

export const timelessStyle: OutfitCombo = {
  id: 'timeless-style',
  name: 'Timeless Style',
  thumbnail: require('../../assets/thumbnail img for  wardrobe/Timeless Style.png'),
  supportedSizes: ['S', 'M', 'L', 'XL', 'XXL'],
  items: {
    tshirt: 'white-tshirt',
    tshirtVariant: 'buttoned_tucked',
    shirt: 'white-shirt',
    variant: 'unbuttoned_untucked',
    trouser: 'white-cargo',
    shoes: 'red-shoes',
    watch: 'watch',
    cap: 'cap',
    glasses: 'goggles3'
  }
};
