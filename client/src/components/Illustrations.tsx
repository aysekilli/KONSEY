import React from 'react';

interface SketchProps {
  className?: string;
}

/** El çizimi Küresel Konsey arması: sekizgen mühür, pusula yıldızı ve tokmak çizgisi */
export const AssemblyEmblem: React.FC<SketchProps> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    {/* Sekizgen konsey mührü */}
    <polygon
      points="40,10 59,18 67,37 59,56 40,64 21,56 13,37 21,18"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="40" cy="37" r="19" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
    <circle cx="40" cy="37" r="11" stroke="currentColor" strokeWidth="1.3" />
    {/* Dört yönlü konsey pusula yıldızı */}
    <path
      d="M40 21L43.2 33.8L56 37L43.2 40.2L40 53L36.8 40.2L24 37L36.8 33.8L40 21Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <circle cx="40" cy="37" r="2.2" fill="currentColor" />
    {/* Alt kürsü ve tokmak çizgisi */}
    <path d="M24 69h32M30 73h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/** El çizimi telgraf / kriz dosyası */
export const TelegraphSketch: React.FC<SketchProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M9 11h27l3 4v22H9V11Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M14 19h19M14 25h15M14 31h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M31 11v6h8" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="35" cy="30" r="4" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/** El çizimi başkan tokmağı */
export const GavelSketch: React.FC<SketchProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M14 16l9-9 8 8-9 9-8-8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M26 20l13 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M8 38h20M11 34h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M9 27l3 2M15 24l1 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

/** El çizimi ataşlı gizli dosya */
export const FolderClipSketch: React.FC<SketchProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path d="M6 12h11l3 3h14v18H6V12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M26 8v10a3 3 0 0 1-6 0v-8a1.5 1.5 0 0 1 3 0v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** El çizimi katlanmış gizli kulis notu */
export const PassedNoteSketch: React.FC<SketchProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M8 16l16 11 16-11v18H8V16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M8 16h32" stroke="currentColor" strokeWidth="1.5" />
    <path d="M18 11c3-2 9-2 12 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="2 2" />
  </svg>
);

/** El çizimi defne madalyası */
export const LaurelMedalSketch: React.FC<SketchProps> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="21" r="10" stroke="currentColor" strokeWidth="1.6" />
    <path d="M24 15l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L24 15Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M18 30l-3 11 9-4 9 4-3-11" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

/** Başlık altı organik mürekkep çizgisi */
export const InkUnderline: React.FC<SketchProps> = ({ className = 'w-40 h-3' }) => (
  <svg viewBox="0 0 180 12" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true">
    <path
      d="M2 7.5C42 3.5 94 10 135 5.5C154 3.5 168 5 178 6.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);
