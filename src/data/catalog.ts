export type EditionId = 'special' | 'signature' | 'leaf';
export type PurchasableEditionId = 'special' | 'signature';
export type BoxFormatId = 'sampler' | 'collector' | 'patron';
export type PairingId = 'wine' | 'coffee';

export interface BoxFormatOption {
  id: BoxFormatId;
  label: string;
  sticks: number;
  note: string;
  multiplier: number;
}

export interface EditionSpec {
  label: string;
  value: string;
}

export interface EditionGalleryImage {
  src: string;
  alt: string;
  caption: string;
  aspect: 'portrait' | 'landscape';
}

export interface EditionEntry {
  id: EditionId;
  name: string;
  indonesianSubtitle: string;
  categoryMeta: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  gallery: EditionGalleryImage[];
  galleryNotes: { title: string; detail: string }[];
  description: string;
  basePriceIDR: number;
  basePriceUSD: number;
  purchasable: boolean;
  specs: EditionSpec[];
}

export interface PairingJourney {
  id: PairingId;
  label: string;
  subtitle: string;
  headline: string;
  summary: string;
  recommendedPour: string;
  thirds: {
    stage: string;
    title: string;
    notes: string;
  }[];
  intensities: {
    label: string;
    score: number;
    descriptor: string;
  }[];
}

// Authentic client product photography (preserved original files under /public/assets/aistudio/)
export const PHOTO_BESPOKE_HUMIDOR = '/assets/aistudio/photo_9_2026-12-16_18-02-31_22abfa01.jpg';
export const PHOTO_DELI_LEAF_FRAMED = '/assets/aistudio/photo_7_2026-12-16_17-34-46_b21c7421.jpg';
export const PHOTO_SPECIAL_ROBUSTO_MACRO = '/assets/aistudio/photo_4_2026-12-16_18-02-31_01f58b92.jpg';
export const PHOTO_SPECIAL_SONGKET_OPEN = '/assets/aistudio/photo_3_2026-12-16_18-02-31_47e7b37c.jpg';
export const PHOTO_SPECIAL_MAIMOON_BOXES = '/assets/aistudio/photo_2_2026-12-16_18-02-31_6de1365c.jpg';
export const PHOTO_SPECIAL_TOPDOWN_BOX = '/assets/aistudio/photo_3_2026-12-16_17-35-05_eb026fcf.jpg';
export const PHOTO_SPECIAL_ANGLED_BOX = '/assets/aistudio/photo_2_2026-12-16_17-35-05_88f14fe9.jpg';
export const PHOTO_SIGNATURE_EMERALD_CASE = '/assets/aistudio/photo_4_2026-12-16_17-34-46_b6fdf73b.jpg';
export const PHOTO_SIGNATURE_TORPEDO_TRAY = '/assets/aistudio/photo_1_2026-12-16_18-02-31_2c76bf23.jpg';
export const PHOTO_SIGNATURE_CRYSTAL_TUBE = '/assets/aistudio/photo_8_2026-12-16_18-02-31_6cb8fb32.jpg';

// Geographic North Sumatra dawn plantation landscape
export const HERITAGE_LANDSCAPE_IMAGE =
  '/src/assets/images/tanah_deli_heritage_1797428388717.jpg';

export const HERO_IMAGE = PHOTO_BESPOKE_HUMIDOR;
export const PAIRING_IMAGE = PHOTO_SIGNATURE_CRYSTAL_TUBE;

export const BOX_FORMATS: BoxFormatOption[] = [
  {
    id: 'sampler',
    label: 'Sampler · 3 Sticks',
    sticks: 3,
    note: 'Cedar-lined tasting sleeve',
    multiplier: 1,
  },
  {
    id: 'collector',
    label: 'Collector Case · 10 Sticks',
    sticks: 10,
    note: 'Hand-finished Maimoon Palace cedar box',
    multiplier: 3.1,
  },
  {
    id: 'patron',
    label: 'Patron Humidor · 20 Sticks',
    sticks: 20,
    note: 'Custom-engraved lacquer cabinet with cutter & lighter',
    multiplier: 5.9,
  },
];

export const EDITIONS: Record<EditionId, EditionEntry> = {
  special: {
    id: 'special',
    name: 'Special Edition',
    indonesianSubtitle: 'Maimoon Palace · 138th Anniversary',
    categoryMeta: 'RC Royal Cigar · 138th Anniversary · Maimoon Palace',
    image: PHOTO_SPECIAL_MAIMOON_BOXES,
    imageAlt:
      'Royal yellow Maimoon Palace 138th Anniversary Edition cigar boxes by RC Royal Cigar on crimson brocade',
    imageCaption: '138th Anniversary Maimoon Palace royal yellow lacquer presentation boxes',
    gallery: [
      {
        src: PHOTO_SPECIAL_MAIMOON_BOXES,
        alt: 'Royal yellow Maimoon Palace 138th Anniversary Edition cigar boxes embossed with the palace crest',
        caption: 'Royal Yellow Lacquer — Maimoon Palace 138th Anniversary Edition',
        aspect: 'portrait',
      },
      {
        src: PHOTO_SPECIAL_SONGKET_OPEN,
        alt: 'Open 10-stick cedar box of 138th Anniversary Edition cigars draped with woven blue Malay songket ribbon and Warisan Sebuah Negeri card',
        caption: 'Cedar 10-Stick Chest with Woven Songket Ribbon & Warisan Sebuah Negeri Card',
        aspect: 'portrait',
      },
      {
        src: PHOTO_SPECIAL_ROBUSTO_MACRO,
        alt: 'Close-up of a hand-made Robusto cigar wrapped in golden brocade and crimson 138th Anniversary Edition band inside the RC Royal Cigar wooden box',
        caption: 'Hand-Made Robusto · Gold Brocade & Crimson 138th Anniversary Band',
        aspect: 'portrait',
      },
      {
        src: PHOTO_SPECIAL_TOPDOWN_BOX,
        alt: 'Overhead view of ten 138th Anniversary Edition cigars inside individually divided cedar slots with embossed RC Royal Cigar lid',
        caption: 'Individual Cedar Dividers & Embossed RC Royal Cigar Crest',
        aspect: 'portrait',
      },
      {
        src: PHOTO_SPECIAL_ANGLED_BOX,
        alt: 'Angled presentation of the open 138th Anniversary Maimoon Palace Robusto box on dark wood',
        caption: '100% Deli Tobacco · Hand-Finished in Small Medan Batches',
        aspect: 'portrait',
      },
    ],
    galleryNotes: [
      {
        title: '01. Istana Maimun Commemoration',
        detail:
          'Presented in royal Deli yellow lacquer honoring the 138th Anniversary of Maimoon Palace in Medan.',
      },
      {
        title: '02. Songket & Brocade Dress',
        detail:
          'Each hand-made Robusto is dressed in golden embossed brocade, crimson anniversary ring, and woven songket ribbon.',
      },
      {
        title: '03. Cedar-Divided Maturation',
        detail:
          'Rested inside individual wooden cedar channels to preserve earthy volcanic depth, woody warmth, and clean draw.',
      },
    ],
    description:
      'Our flagship commemorative release honoring Istana Maimun and the heritage of Tanah Deli. Rolled by hand from authorized PTPN Deli leaf, the 138th Anniversary Maimoon Palace Robusto delivers layered volcanic earth, warm cedarwood, and refined clove spice with international composure.',
    basePriceIDR: 485000,
    basePriceUSD: 32,
    purchasable: true,
    specs: [
      { label: 'House Crest', value: 'RC Royal Cigar · Warisan Tanah Deli' },
      { label: 'Edition', value: '138th Anniversary Maimoon Palace' },
      { label: 'Vitola', value: 'Robusto · 100% Tobacco Hand Made' },
      { label: 'Profile', value: 'Earthy · Woody · Spicy' },
      { label: 'Smoke Time', value: '55 – 65 Minutes' },
    ],
  },
  signature: {
    id: 'signature',
    name: 'Signature Edition',
    indonesianSubtitle: 'RC Royal Cigar · Emerald & Reserve',
    categoryMeta: 'House Blend · Gold Foil Tube · Emerald Case & Bespoke Humidor',
    image: PHOTO_SIGNATURE_EMERALD_CASE,
    imageAlt:
      'Deep emerald green and gold RC Royal Cigar Warisan Tanah Deli 5-stick box with embossed gold-wrapped cigars',
    imageCaption: 'Emerald & Gold lacquer presentation case embossed with Warisan Tanah Deli',
    gallery: [
      {
        src: PHOTO_SIGNATURE_EMERALD_CASE,
        alt: 'Emerald green lacquer presentation case embossed in gold with RC Royal Cigar Warisan Tanah Deli holding gold-wrapped cigars',
        caption: 'Emerald & Gold Collector Case — RC Royal Cigar Warisan Tanah Deli',
        aspect: 'portrait',
      },
      {
        src: PHOTO_SIGNATURE_CRYSTAL_TUBE,
        alt: 'Single RC Royal Cigar wrapped in ornate embossed gold foil sealed inside a crystal presentation tube in a dark mahogany study',
        caption: 'Gold-Foil Reserve Single Sealed in Crystal Presentation Tube',
        aspect: 'portrait',
      },
      {
        src: PHOTO_BESPOKE_HUMIDOR,
        alt: 'Custom engraved black lacquer Royal Deli Authentic Cigar humidor containing six cigars, matte black guillotine cutter, and torch lighter',
        caption: 'Bespoke Patron Humidor — Custom Brass Plaque, Cutter & Torch Lighter',
        aspect: 'landscape',
      },
      {
        src: PHOTO_SIGNATURE_TORPEDO_TRAY,
        alt: 'Freshly hand-rolled unbanded dark maduro torpedo cigars resting in a raw cedar rolling tray beside the yellow anniversary chest',
        caption: 'Small-Batch Hand-Rolled Maduro Torpedos Straight from the Cedar Tray',
        aspect: 'portrait',
      },
    ],
    galleryNotes: [
      {
        title: '01. Emerald & Gold Presentation',
        detail:
          'Signature 5-stick emerald lacquer case and gold-foil crystal tubes crafted for effortless gifting and travel.',
      },
      {
        title: '02. Bespoke Patron Engraving',
        detail:
          'Available in custom black-lacquer humidors complete with engraved brass nameplate, guillotine cutter, and lighter.',
      },
      {
        title: '03. Dual Pairing Harmony',
        detail:
          'Blended by Elbunno Patron to transition seamlessly between rich Sumatra coffee and aged red wine.',
      },
    ],
    description:
      'Crafted as the signature expression of Warisan Tanah Deli. Whether enjoyed from a gold-foil crystal tube, our emerald-and-gold lacquer case, or a bespoke custom-engraved Patron humidor, every hand-rolled stick offers silky Indonesian volcanic terroir, roasted cedar, and warm spice.',
    basePriceIDR: 345000,
    basePriceUSD: 23,
    purchasable: true,
    specs: [
      { label: 'Wrapper', value: 'Authentic Sumatra Deli Leaf' },
      { label: 'Formats', value: 'Crystal Tube · Emerald Case · Bespoke Box' },
      { label: 'Craft', value: 'Hand-Rolled Home Production, Medan' },
      { label: 'Profile', value: 'Woody · Roasted Spice · Earth' },
      { label: 'Smoke Time', value: '45 – 55 Minutes' },
    ],
  },
  leaf: {
    id: 'leaf',
    name: 'Daun Tembakau Asli Deli',
    indonesianSubtitle: 'Authentic Sumatra Deli Leaf Specimen',
    categoryMeta: 'Botanical Provenance · PTPN Estates · North Sumatra',
    image: PHOTO_DELI_LEAF_FRAMED,
    imageAlt:
      'Authentic cured Deli tobacco wrapper leaf preserved inside an ornate gold-and-ebony museum frame labeled TEMBAKAU DELI',
    imageCaption: 'Framed authentic Tembakau Deli specimen leaf — prized for silk-fine veins',
    gallery: [
      {
        src: PHOTO_DELI_LEAF_FRAMED,
        alt: 'Authentic cured Deli tobacco leaf mounted behind glass in a gold-and-ebony frame labeled TEMBAKAU DELI',
        caption: 'Preserved Specimen — Authentic Cured Daun Tembakau Deli',
        aspect: 'portrait',
      },
      {
        src: PHOTO_SIGNATURE_TORPEDO_TRAY,
        alt: 'Unbanded hand-rolled dark Sumatra Deli torpedo cigars revealing natural wrapper vein texture in cedar tray',
        caption: 'From Raw Deli Leaf to Hand-Rolled Unbanded Maduro Torpedo',
        aspect: 'portrait',
      },
    ],
    galleryNotes: [
      {
        title: '01. Indonesian Volcanic Terroir',
        detail:
          'Mineral-rich alluvial soil around Medan yields ultra-thin elastic leaves unmatched anywhere else.',
      },
      {
        title: '02. Prized Across Europe',
        detail:
          'For over a century, European auction houses revered Deli Dekblad as the gold standard of cigar wrappers.',
      },
      {
        title: '03. Sanctioned PTPN Access',
        detail:
          'Officially authorized by the Mayor of Medan for PTPN tobacco and honored by the Sultan of Deli at Istana Maimun.',
      },
    ],
    description:
      'Before a single cigar is rolled, the legend begins in the soil of North Sumatra. Authentic Daun Tembakau Asli Deli is celebrated worldwide for its weightless elasticity, fine hairline veins, and cool combustion—giving Indonesian cigars a natural stature that rivals Cuba on the global stage.',
    basePriceIDR: 0,
    basePriceUSD: 0,
    purchasable: false,
    specs: [
      { label: 'Origin', value: 'PTPN Estates, Tanah Deli' },
      { label: 'Soil Character', value: 'Volcanic Alluvial Loam' },
      { label: 'Leaf Grade', value: 'Dekblad (Wrapper Class)' },
      { label: 'Curing', value: 'Air-Cured & Fermented in Medan' },
      { label: 'Patronage', value: 'Walikota Medan & Istana Maimun' },
    ],
  },
};

export const PAIRING_JOURNEYS: Record<PairingId, PairingJourney> = {
  wine: {
    id: 'wine',
    label: 'Aged Red Wine',
    subtitle: 'Evening Ritual · Tannin & Cedar Harmony',
    headline: 'Velvet Tannins Meet Volcanic Earth',
    summary:
      'Dry red wines with oak maturation—Cabernet Sauvignon, aged Rioja, or Tawny Port—lift the cedarwood warmth of Deli leaf while softening its peppered clove spice into a long, velvety finish.',
    recommendedPour: 'Aged Cabernet Sauvignon, Pinot Noir, or 10-Year Tawny Port at 16°C',
    thirds: [
      {
        stage: 'First Third',
        title: 'Damp Volcanic Earth & Cedar',
        notes:
          'A dry, clean opening of forest floor and toasted cedar bark that mirrors French oak barrel notes.',
      },
      {
        stage: 'Second Third',
        title: 'Dark Berry & Warm Clove',
        notes:
          'Mid-smoke complexity deepens—red wine fruitiness frames subtle Sumatran nutmeg, clove, and dark leather.',
      },
      {
        stage: 'Final Third',
        title: 'Spiced Cacao & Long Smoke',
        notes:
          'Black pepper and bittersweet cocoa settle cleanly without harshness, inviting unhurried final sips.',
      },
    ],
    intensities: [
      { label: 'Earthy Terroir', score: 9, descriptor: 'Volcanic loam & mineral depth' },
      { label: 'Woody Cedar', score: 8, descriptor: 'Dry teak & seasoned oak' },
      { label: 'Spiced Finish', score: 8, descriptor: 'Clove bud & cracked pepper' },
      { label: 'Wine Resonance', score: 9, descriptor: 'Softens tannin, amplifies fruit' },
    ],
  },
  coffee: {
    id: 'coffee',
    label: 'Sumatra Coffee',
    subtitle: 'Daylight Ritual · Highland Roast Synergy',
    headline: 'Two Treasures of the Same Island',
    summary:
      'When paired with single-origin Sumatra Mandheling or Gayo espresso, the earthy-woody backbone of Tanah Deli tobacco blooms with roasted hazelnut, caramel crema, and warm aromatic spice.',
    recommendedPour: 'Double Espresso or V60 Sumatra Mandheling, Medium-Dark Roast',
    thirds: [
      {
        stage: 'First Third',
        title: 'Toasted Wood & Crema',
        notes:
          'Silky Deli smoke coats the palate with sweet cedar, echoing the syrupy body of Sumatran highland coffee.',
      },
      {
        stage: 'Second Third',
        title: 'Roasted Spice & Dark Cocoa',
        notes:
          'Bright coffee acidity unlocks layers of roasted cacao nibs, cinnamon bark, and warm Indonesian spice.',
      },
      {
        stage: 'Final Third',
        title: 'Deep Earth & Clean Ember',
        notes:
          'A grounded, mineral finish with zero bitterness—leaving roasted walnut and clean cedarwood on the breath.',
      },
    ],
    intensities: [
      { label: 'Earthy Terroir', score: 9, descriptor: 'Shared North Sumatra soil' },
      { label: 'Woody Cedar', score: 8, descriptor: 'Warm roasted hardwood' },
      { label: 'Spiced Finish', score: 8, descriptor: 'Cardamom & sweet clove' },
      { label: 'Coffee Resonance', score: 10, descriptor: 'Seamless roast & crema balance' },
    ],
  },
};

export const HERITAGE_CHAPTERS = [
  {
    index: '01',
    title: 'The Leaf That Built Medan',
    body: 'Before skyscrapers rose across North Sumatra, the city of Medan was shaped and financed by the extraordinary wealth of Deli tobacco. Estates across Tanah Deli forged one of Southeast Asia’s most celebrated agricultural legacies.',
  },
  {
    index: '02',
    title: 'Rivals to Cuba in European Houses',
    body: 'In the auction halls of Amsterdam and Bremen, Deli leaf commanded global prestige as the premier cigar wrapper. Its weightless elasticity and Indonesian volcanic terroir give our craft an identity that stands proudly alongside Cuba.',
  },
  {
    index: '03',
    title: 'Sanctioned by PTPN & Walikota Medan',
    body: 'Though Warisan Tanah Deli remains an intimate, hand-rolled home production, our commitment to authenticity earned official authorization from the Mayor of Medan to source genuine Deli tobacco from PTPN heritage plantations.',
  },
  {
    index: '04',
    title: 'Honored at Istana Maimun',
    body: 'Our craft carries the cultural blessing and formal recognition of the Sultan of Deli at Istana Maimun—commemorated in our 138th Anniversary Maimoon Palace release.',
  },
];

export const ATELIER_ARCHIVE_TRIPTYCH = [
  {
    src: PHOTO_SPECIAL_MAIMOON_BOXES,
    alt: 'Maimoon Palace 138th Anniversary Edition royal yellow boxes by RC Royal Cigar',
    kicker: 'Special Edition',
    title: 'Maimoon Palace 138th Anniversary',
  },
  {
    src: PHOTO_SIGNATURE_TORPEDO_TRAY,
    alt: 'Unbanded hand-rolled dark maduro torpedo cigars resting in a raw cedar rolling tray',
    kicker: 'Home Production',
    title: 'Hand-Rolled on Cedar Trays in Medan',
  },
  {
    src: PHOTO_DELI_LEAF_FRAMED,
    alt: 'Framed authentic Tembakau Deli tobacco wrapper leaf specimen',
    kicker: 'Botanical Provenance',
    title: 'Authentic Daun Tembakau Asli Deli',
  },
];
