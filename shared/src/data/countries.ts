import type { CountryTemplate } from '../types.js';

export const COUNTRIES: CountryTemplate[] = [
  {
    id: 'usa',
    name: 'Amerika Birleşik Devletleri',
    flag: '🇺🇸',
    passiveTitle: 'Süper Güç Ağırlığı',
    passiveDescription: 'Oyun boyu 1 kez bir oylamada kendi oyunu 2x saydırır.',
    isActivePower: true,
  },
  {
    id: 'switzerland',
    name: 'İsviçre',
    flag: '🇨🇭',
    passiveTitle: 'Tarafsızlık Altını',
    passiveDescription: 'Çekimser (ABSTAIN) bastığı her önerge oylamasında +15 puan alır.',
    isActivePower: false,
  },
  {
    id: 'north_korea',
    name: 'Kuzey Kore',
    flag: '🇰🇵',
    passiveTitle: 'Kaos Diplomasisi',
    passiveDescription: 'Turda en az bir önerge reddedilirse +15 puan alır (Uzun modda Kaos +10).',
    isActivePower: false,
  },
  {
    id: 'turkey',
    name: 'Türkiye',
    flag: '🇹🇷',
    passiveTitle: 'Mekik Diplomasisi',
    passiveDescription: 'Turda kurduğu ilk aktif gizli pakttan ekstra +20 puan alır.',
    isActivePower: false,
  },
  {
    id: 'vatican',
    name: 'Vatikan',
    flag: '🇻🇦',
    passiveTitle: 'Manevi Otorite',
    passiveDescription: 'Tur sonu "En İyi Diplomat" oylamasında aldığı her oy ekstra +10 puan verir.',
    isActivePower: false,
  },
  {
    id: 'japan',
    name: 'Japonya',
    flag: '🇯🇵',
    passiveTitle: 'Uzlaşı Mühendisi',
    passiveDescription: 'Başkasının önergesine EVET deyip önerge geçerse +15 puan alır (tur başı maks +30).',
    isActivePower: false,
  },
  {
    id: 'france',
    name: 'Fransa',
    flag: '🇫🇷',
    passiveTitle: 'Diplomatik Grev',
    passiveDescription: 'Oyun boyu 1 kez bir ülkenin o turdaki tüm oylarını Çekimser’e çevirir.',
    isActivePower: true,
  },
  {
    id: 'uk',
    name: 'Birleşik Krallık',
    flag: '🇬🇧',
    passiveTitle: 'Acil Brexit',
    passiveDescription: 'Oyun boyu 1 kez oylama sonucundan kendini muaf tutup +20 puan alır.',
    isActivePower: true,
  },
  {
    id: 'brazil',
    name: 'Brezilya',
    flag: '🇧🇷',
    passiveTitle: 'Kürsü Karizması',
    passiveDescription: 'Kendi önergesi gündeme (kulis/oylama aşamasına) girerse otomatik +15 puan alır.',
    isActivePower: false,
  },
  {
    id: 'russia',
    name: 'Rusya',
    flag: '🇷🇺',
    passiveTitle: 'Demir Veto',
    passiveDescription: 'VETO kartı kullandığında puan kaybetmez (diğer ülkeler -10 puan öder).',
    isActivePower: false,
  },
];

export const COUNTRY_MAP = Object.fromEntries(
  COUNTRIES.map((c) => [c.id, c])
) as Record<CountryTemplate['id'], CountryTemplate>;
