import type {
  CharacterAppearance,
  CharacterTemplate,
  EyewearStyle,
  HairStyle,
  NeckwearStyle,
  PinStyle,
  SuitStyle,
} from '../types.js';

export const CHARACTERS: CharacterTemplate[] = [
  {
    id: 'ambassador-tux',
    name: 'Büyükelçi Siyah Smokin',
    title: 'Kıdemli Protokol Elçisi',
    attire: 'Siyah smokin, papyon ve altın yaka rozeti',
    accentColor: '#C6973F',
  },
  {
    id: 'envoy-blazer',
    name: 'Özel Temsilci Lacivert',
    title: 'Kriz Masası Sözcüsü',
    attire: 'Lacivert kruvaze ceket, ipek fular',
    accentColor: '#4E7A9E',
  },
  {
    id: 'chancellor-monocle',
    name: 'Şansölye Monokl',
    title: 'Eski Usul Stratejist',
    attire: 'Frak, yelek, altın zincirli monokl',
    accentColor: '#B5893A',
  },
  {
    id: 'minister-sash',
    name: 'Dışişleri Bakanı Kuşak',
    title: 'Devlet Töreni Temsilcisi',
    attire: 'Resmi diplomatik üniforma ve devlet kuşağı',
    accentColor: '#9E2A2B',
  },
  {
    id: 'attache-glasses',
    name: 'Başataşe Çerçeve',
    title: 'İstihbarat & Dosya Uzmanı',
    attire: 'Antrasit takım, ince tel gözlük',
    accentColor: '#3D7A63',
  },
  {
    id: 'delegate-coat',
    name: 'Delege Kaşmir Palto',
    title: 'Kulis ve Müzakere Ustası',
    attire: 'Omuzda kaşmir palto, bordo kravat',
    accentColor: '#7A2E3A',
  },
  {
    id: 'counsel-tie',
    name: 'Hukuk Müşaviri Bordo',
    title: 'Tüzük & Veto Hakimi',
    attire: 'Kömür grisi takım, bordo çizgili kravat',
    accentColor: '#8C651E',
  },
  {
    id: 'chair-pearl',
    name: 'Genel Kurul Hanımefendisi',
    title: 'Zirve Oturum Başkanı',
    attire: 'Zümrüt ceket, inci kolye ve broş',
    accentColor: '#2E8B57',
  },
];

export const CHARACTER_MAP = Object.fromEntries(
  CHARACTERS.map((c) => [c.id, c])
) as Record<CharacterTemplate['id'], CharacterTemplate>;

export const SUIT_OPTIONS: Array<{ id: SuitStyle; label: string; color: string }> = [
  { id: 'tuxedo', label: 'Siyah Smokin', color: '#181A1F' },
  { id: 'navy-blazer', label: 'Lacivert Kruvaze', color: '#1B324B' },
  { id: 'emerald-jacket', label: 'Zümrüt Ceket', color: '#18382B' },
  { id: 'burgundy-coat', label: 'Bordo Palto', color: '#3B1E24' },
  { id: 'charcoal-suit', label: 'Antrasit Takım', color: '#2B3036' },
];

export const NECKWEAR_OPTIONS: Array<{ id: NeckwearStyle; label: string }> = [
  { id: 'bowtie', label: 'Papyon' },
  { id: 'tie', label: 'Kravat' },
  { id: 'sash', label: 'Devlet Kuşağı' },
  { id: 'pearl', label: 'İnci Kolye' },
  { id: 'scarf', label: 'İpek Fular' },
];

export const EYEWEAR_OPTIONS: Array<{ id: EyewearStyle; label: string }> = [
  { id: 'none', label: 'Yok' },
  { id: 'glasses', label: 'Tel Gözlük' },
  { id: 'monocle', label: 'Monokl' },
];

export const HAIR_STYLE_OPTIONS: Array<{ id: HairStyle; label: string }> = [
  { id: 'classic', label: 'Klasik' },
  { id: 'parted', label: 'Yandan Ayrık' },
  { id: 'bun', label: 'Topuz' },
  { id: 'short', label: 'Kısa Kesim' },
];

export const HAIR_COLORS = ['#1E1B18', '#3B281E', '#6E472B', '#B8894A', '#9A958E'];

export const SKIN_TONES = ['#F2D6BE', '#E5BF9C', '#D5A780', '#B58059', '#7D5134'];

export const AVATAR_BG_COLORS = [
  '#B91C1C', // Kırmızı
  '#1D4ED8', // Kraliyet Mavisi
  '#047857', // Zümrüt Yeşili
  '#7E22CE', // Mor
  '#C2410C', // Turuncu
  '#0E7490', // Camgöbeği
  '#BE185D', // Pembe / Fuşya
  '#A16207', // Hardal Altın
  '#4338CA', // Çivit Mavi
  '#4D7C0F', // Zeytin Yeşili
];

export const PIN_OPTIONS: Array<{ id: PinStyle; label: string; color: string }> = [
  { id: 'gold', label: 'Altın', color: '#C6973F' },
  { id: 'crimson', label: 'Yakut', color: '#9E2A2B' },
  { id: 'emerald', label: 'Zümrüt', color: '#2E8B57' },
  { id: 'none', label: 'Yok', color: 'transparent' },
];

export const DEFAULT_CHARACTER_APPEARANCE: CharacterAppearance = {
  suit: 'tuxedo',
  neckwear: 'bowtie',
  eyewear: 'none',
  hairStyle: 'classic',
  hairColor: HAIR_COLORS[0],
  skinTone: SKIN_TONES[1],
  pin: 'gold',
};

export function createRandomAppearance(): CharacterAppearance {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  return {
    suit: pick(SUIT_OPTIONS).id,
    neckwear: pick(NECKWEAR_OPTIONS).id,
    eyewear: pick(EYEWEAR_OPTIONS).id,
    hairStyle: pick(HAIR_STYLE_OPTIONS).id,
    hairColor: pick(HAIR_COLORS),
    skinTone: pick(SKIN_TONES),
    pin: pick(PIN_OPTIONS).id,
  };
}

export function sanitizeAppearance(
  raw?: Partial<CharacterAppearance> | null
): CharacterAppearance {
  const suit = SUIT_OPTIONS.some((o) => o.id === raw?.suit)
    ? (raw!.suit as SuitStyle)
    : DEFAULT_CHARACTER_APPEARANCE.suit;
  const neckwear = NECKWEAR_OPTIONS.some((o) => o.id === raw?.neckwear)
    ? (raw!.neckwear as NeckwearStyle)
    : DEFAULT_CHARACTER_APPEARANCE.neckwear;
  const eyewear = EYEWEAR_OPTIONS.some((o) => o.id === raw?.eyewear)
    ? (raw!.eyewear as EyewearStyle)
    : DEFAULT_CHARACTER_APPEARANCE.eyewear;
  const hairStyle = HAIR_STYLE_OPTIONS.some((o) => o.id === raw?.hairStyle)
    ? (raw!.hairStyle as HairStyle)
    : DEFAULT_CHARACTER_APPEARANCE.hairStyle;
  const hairColor =
    raw?.hairColor && HAIR_COLORS.includes(raw.hairColor)
      ? raw.hairColor
      : DEFAULT_CHARACTER_APPEARANCE.hairColor;
  const skinTone =
    raw?.skinTone && SKIN_TONES.includes(raw.skinTone)
      ? raw.skinTone
      : DEFAULT_CHARACTER_APPEARANCE.skinTone;
  const pin = PIN_OPTIONS.some((o) => o.id === raw?.pin)
    ? (raw!.pin as PinStyle)
    : DEFAULT_CHARACTER_APPEARANCE.pin;
  const bgColor =
    raw?.bgColor && AVATAR_BG_COLORS.includes(raw.bgColor) ? raw.bgColor : undefined;

  return { suit, neckwear, eyewear, hairStyle, hairColor, skinTone, pin, bgColor };
}
