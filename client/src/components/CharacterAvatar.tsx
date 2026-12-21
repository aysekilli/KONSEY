import React from 'react';
import {
  CHARACTER_MAP,
  DEFAULT_CHARACTER_APPEARANCE,
  PIN_OPTIONS,
  SUIT_OPTIONS,
  type CharacterAppearance,
  type CharacterId,
} from '@konsey/shared';

interface CharacterAvatarProps {
  appearance?: CharacterAppearance | null;
  characterId?: CharacterId | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLS: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-24 w-24',
};

const PRESET_TO_APPEARANCE: Record<CharacterId, CharacterAppearance> = {
  'ambassador-tux': {
    suit: 'tuxedo',
    neckwear: 'bowtie',
    eyewear: 'none',
    hairStyle: 'classic',
    hairColor: '#1E1B18',
    skinTone: '#E5BF9C',
    pin: 'gold',
  },
  'envoy-blazer': {
    suit: 'navy-blazer',
    neckwear: 'scarf',
    eyewear: 'none',
    hairStyle: 'parted',
    hairColor: '#3B281E',
    skinTone: '#E5BF9C',
    pin: 'gold',
  },
  'chancellor-monocle': {
    suit: 'tuxedo',
    neckwear: 'bowtie',
    eyewear: 'monocle',
    hairStyle: 'classic',
    hairColor: '#9A958E',
    skinTone: '#F2D6BE',
    pin: 'gold',
  },
  'minister-sash': {
    suit: 'charcoal-suit',
    neckwear: 'sash',
    eyewear: 'none',
    hairStyle: 'short',
    hairColor: '#1E1B18',
    skinTone: '#D5A780',
    pin: 'crimson',
  },
  'attache-glasses': {
    suit: 'charcoal-suit',
    neckwear: 'tie',
    eyewear: 'glasses',
    hairStyle: 'parted',
    hairColor: '#3B281E',
    skinTone: '#F2D6BE',
    pin: 'emerald',
  },
  'delegate-coat': {
    suit: 'burgundy-coat',
    neckwear: 'tie',
    eyewear: 'none',
    hairStyle: 'classic',
    hairColor: '#1E1B18',
    skinTone: '#E5BF9C',
    pin: 'crimson',
  },
  'counsel-tie': {
    suit: 'navy-blazer',
    neckwear: 'tie',
    eyewear: 'glasses',
    hairStyle: 'short',
    hairColor: '#6E472B',
    skinTone: '#D5A780',
    pin: 'gold',
  },
  'chair-pearl': {
    suit: 'emerald-jacket',
    neckwear: 'pearl',
    eyewear: 'none',
    hairStyle: 'bun',
    hairColor: '#3B281E',
    skinTone: '#F2D6BE',
    pin: 'emerald',
  },
};

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  appearance,
  characterId,
  size = 'md',
  className = '',
}) => {
  const resolved: CharacterAppearance =
    appearance ??
    (characterId && PRESET_TO_APPEARANCE[characterId]) ??
    DEFAULT_CHARACTER_APPEARANCE;

  const suitColor = SUIT_OPTIONS.find((s) => s.id === resolved.suit)?.color ?? '#181A1F';
  const pinColor = PIN_OPTIONS.find((p) => p.id === resolved.pin)?.color ?? '#C6973F';
  const bgColor = resolved.bgColor;
  const label = characterId && CHARACTER_MAP[characterId] ? CHARACTER_MAP[characterId].name : 'Diplomat';

  return (
    <svg
      viewBox="0 0 48 48"
      className={`${SIZE_CLS[size]} shrink-0 rounded-[2px] border border-[#C6973F]/50 bg-[#121C19] ${className}`}
      aria-label={label}
    >
      <rect width="48" height="48" fill={bgColor ?? '#131E1A'} />
      {bgColor ? (
        <circle cx="24" cy="22" r="19" fill="#FFFFFF" fillOpacity="0.16" />
      ) : (
        <circle cx="24" cy="22" r="19" fill="#1C2B25" />
      )}

      {/* Hair back bun if selected */}
      {resolved.hairStyle === 'bun' && (
        <circle cx="24" cy="9.5" r="4.5" fill={resolved.hairColor} />
      )}

      {/* Formal jacket */}
      <path d="M8 48 C9 35, 16 32, 24 32 C32 32, 39 35, 40 48 Z" fill={suitColor} />
      <polygon points="19,32 29,32 24,44" fill="#F2EAD9" />

      {/* Neckwear */}
      {resolved.neckwear === 'bowtie' && (
        <>
          <polygon points="20,34 24,36 20,38" fill="#C6973F" />
          <polygon points="28,34 24,36 28,38" fill="#C6973F" />
          <circle cx="24" cy="36" r="1.4" fill="#181A1F" />
        </>
      )}
      {resolved.neckwear === 'tie' && (
        <polygon points="22.5,33 25.5,33 24.8,44 23.2,44" fill="#9E2A2B" />
      )}
      {resolved.neckwear === 'sash' && (
        <path d="M13 35 L33 48 L37 48 L17 34 Z" fill="#9E2A2B" opacity="0.92" />
      )}
      {resolved.neckwear === 'pearl' && (
        <path
          d="M19 34 Q24 38.5 29 34"
          stroke="#F2EAD9"
          strokeWidth="1.9"
          strokeDasharray="1.5 2"
          fill="none"
        />
      )}
      {resolved.neckwear === 'scarf' && (
        <path d="M19 32 L29 32 L27 38 L21 38 Z" fill="#4E7A9E" />
      )}

      {/* Lapel pin */}
      {resolved.pin !== 'none' && <circle cx="31" cy="39" r="1.4" fill={pinColor} />}

      {/* Neck & Face */}
      <rect x="21" y="26" width="6" height="7" rx="2" fill={resolved.skinTone} />
      <ellipse cx="24" cy="20" rx="7.5" ry="9" fill={resolved.skinTone} />

      {/* Hair Styles */}
      {resolved.hairStyle === 'classic' && (
        <path
          d="M16.2 19 C16 12, 20 9.5, 24 9.5 C28 9.5, 32 12, 31.8 19 C30 15, 27 14, 24 14 C20 14, 18 15.5, 16.2 19 Z"
          fill={resolved.hairColor}
        />
      )}
      {resolved.hairStyle === 'parted' && (
        <path
          d="M16.2 19.5 C16 11.5, 20 9.5, 24.5 9.5 C29 9.5, 32 12, 31.8 19 C29 14.5, 25 13, 21 15.5 C18.5 17, 17 18, 16.2 19.5 Z"
          fill={resolved.hairColor}
        />
      )}
      {resolved.hairStyle === 'bun' && (
        <path
          d="M16.4 18.5 C16.4 12, 20 10, 24 10 C28 10, 31.6 12, 31.6 18.5 C29.5 14.5, 26.8 13.8, 24 13.8 C21.2 13.8, 18.5 14.5, 16.4 18.5 Z"
          fill={resolved.hairColor}
        />
      )}
      {resolved.hairStyle === 'short' && (
        <path
          d="M16.5 17 C16.8 11.5, 20 10, 24 10 C28 10, 31.2 11.5, 31.5 17 C29 14.5, 26.5 14, 24 14 C21.5 14, 19 14.5, 16.5 17 Z"
          fill={resolved.hairColor}
        />
      )}

      {/* Eyes */}
      <circle cx="21" cy="20" r="1" fill="#1F1C18" />
      <circle cx="27" cy="20" r="1" fill="#1F1C18" />

      {/* Eyewear */}
      {resolved.eyewear === 'glasses' && (
        <g stroke="#C6973F" strokeWidth="1" fill="none">
          <rect x="18.2" y="18" width="5" height="3.8" rx="0.8" />
          <rect x="24.8" y="18" width="5" height="3.8" rx="0.8" />
          <line x1="23.2" y1="19.8" x2="24.8" y2="19.8" />
        </g>
      )}
      {resolved.eyewear === 'monocle' && (
        <g>
          <circle cx="27" cy="20" r="2.8" stroke="#C6973F" strokeWidth="1.1" fill="none" />
          <path d="M29.8 20.5 L31 32" stroke="#C6973F" strokeWidth="0.7" />
        </g>
      )}

      {/* Expression */}
      <path
        d="M21.8 24.5 Q24 25.5 26.2 24.5"
        stroke="#8C5B45"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
};
