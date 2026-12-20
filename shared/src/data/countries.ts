import type { CountryTemplate } from '../types.js';

export const COUNTRIES: CountryTemplate[] = [
  {
    id: 'valoria',
    name: 'Valorya Federasyonu',
    flag: '🦅',
    passiveTitle: 'Süper Güç Ağırlığı',
    passiveDescription: 'Oyun boyu 1 kez bir oylamada kendi oyunu 2x saydırır.',
    isActivePower: true,
  },
  {
    id: 'alpinya',
    name: 'Alpinya Konfederasyonu',
    flag: '🏔️',
    passiveTitle: 'Tarafsızlık Altını',
    passiveDescription: 'Çekimser (ABSTAIN) bastığı her önerge oylamasında +15 puan alır.',
    isActivePower: false,
  },
  {
    id: 'kragonia',
    name: 'Kragona Halk Cumhuriyeti',
    flag: '🌋',
    passiveTitle: 'Kaos Diplomasisi',
    passiveDescription: 'Turda en az bir önerge reddedilirse +15 puan alır (Uzun modda Kaos +10).',
    isActivePower: false,
  },
  {
    id: 'meridya',
    name: 'Meridya Cumhuriyeti',
    flag: '🌉',
    passiveTitle: 'Mekik Diplomasisi',
    passiveDescription: 'Turda kurduğu ilk aktif gizli pakttan ekstra +20 puan alır.',
    isActivePower: false,
  },
  {
    id: 'aurelia',
    name: 'Aurelia Ruhani Prensliği',
    flag: '🕊️',
    passiveTitle: 'Manevi Otorite',
    passiveDescription: 'Tur sonu "En İyi Diplomat" oylamasında aldığı her oy ekstra +10 puan verir.',
    isActivePower: false,
  },
  {
    id: 'zenova',
    name: 'Zenova İmparatorluğu',
    flag: '⚙️',
    passiveTitle: 'Uzlaşı Mühendisi',
    passiveDescription: 'Başkasının önergesine EVET deyip önerge geçerse +15 puan alır (tur başı maks +30).',
    isActivePower: false,
  },
  {
    id: 'montclair',
    name: 'Montclair Cumhuriyeti',
    flag: '🎭',
    passiveTitle: 'Diplomatik Grev',
    passiveDescription: 'Oyun boyu 1 kez bir ülkenin o turdaki tüm oylarını Çekimser’e çevirir.',
    isActivePower: true,
  },
  {
    id: 'veldon',
    name: 'Veldon Adalar Birliği',
    flag: '⛵',
    passiveTitle: 'Acil Çıkış Protokolü',
    passiveDescription: 'Oyun boyu 1 kez oylama sonucundan kendini muaf tutup +20 puan alır.',
    isActivePower: true,
  },
  {
    id: 'solaris',
    name: 'Solaris Birleşik Eyaletleri',
    flag: '☀️',
    passiveTitle: 'Kürsü Karizması',
    passiveDescription: 'Kendi önergesi gündeme (kulis/oylama aşamasına) girerse otomatik +15 puan alır.',
    isActivePower: false,
  },
  {
    id: 'nordvar',
    name: 'Nordvar Kutup Birliği',
    flag: '🛡️',
    passiveTitle: 'Demir Veto',
    passiveDescription: 'VETO kartı kullandığında puan kaybetmez (diğer ülkeler -10 puan öder).',
    isActivePower: false,
  },
];

export const COUNTRY_MAP = Object.fromEntries(
  COUNTRIES.map((c) => [c.id, c])
) as Record<CountryTemplate['id'], CountryTemplate>;
