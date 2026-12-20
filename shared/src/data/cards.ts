import type { CardDefinition, CardType } from '../types.js';

export const CARDS: Record<CardType, CardDefinition> = {
  VETO: {
    type: 'VETO',
    name: 'VETO',
    shortLabel: 'VETO',
    description:
      'Oylama aşamasında seçili önergeyi anında reddeder. Kullanım bedeli -10 puandır (Nordvar Kutup Birliği hariç).',
    playablePhases: ['VOTING'],
  },
  AMENDMENT: {
    type: 'AMENDMENT',
    name: 'AMENDMENT (Ek Madde)',
    shortLabel: 'EK MADDE',
    description:
      'Kulis aşamasında gündemdeki bir önergenin sonuna tek cümlelik resmi ekleme yapıştırır.',
    playablePhases: ['CAUCUS'],
  },
  POINT_OF_ORDER: {
    type: 'POINT_OF_ORDER',
    name: 'POINT OF ORDER (Usul İtirazı)',
    shortLabel: 'USUL İTİRAZI',
    description:
      'Kulis aşamasında bir delegeye 20 sn kırmızı savunma damgası basar ve o tur kart kullanmasını kilitler.',
    playablePhases: ['CAUCUS'],
  },
  LOBBY_INTEL: {
    type: 'LOBBY_INTEL',
    name: 'LOBİ BASKISI',
    shortLabel: 'İSTİHBARAT',
    description:
      'Uzun modda bir ülkenin gizli ajanda kategorilerini (Kelime / Oylama / Diplomasi / Gösterge) açığa çıkarır.',
    playablePhases: ['PROPOSAL', 'CAUCUS', 'VOTING'],
    longModeOnly: true,
  },
};
