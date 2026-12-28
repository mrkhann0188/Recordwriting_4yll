import type { BlueprintVariant } from '../data/galleryData';

interface GalleryBlueprintSvgProps {
  variant: BlueprintVariant;
  category: string;
}

export function GalleryBlueprintSvg({ variant, category }: GalleryBlueprintSvgProps) {
  return (
    <div className="relative w-full h-full bg-[#EEF4FA] flex flex-col justify-between p-5 select-none overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#0B1B34" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475569]">
        <span className="text-[#0B1B34]">{category}</span>
        <span>Preview Slot</span>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center py-4">
        <svg
          viewBox="0 0 200 130"
          className="w-44 h-28 text-[#0B1B34]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          {(variant === 'record-book' || variant === 'engineering-lab' || variant === 'pharmacy-lab') && (
            <>
              <rect x="26" y="16" width="148" height="98" stroke="#0B1B34" strokeOpacity="0.65" />
              <line x1="100" y1="16" x2="100" y2="114" stroke="#D4AF37" strokeOpacity="0.75" />
              <line x1="38" y1="34" x2="88" y2="34" stroke="#0B1B34" strokeOpacity="0.5" />
              <line x1="38" y1="46" x2="84" y2="46" stroke="#0B1B34" strokeOpacity="0.3" />
              <line x1="38" y1="58" x2="88" y2="58" stroke="#0B1B34" strokeOpacity="0.3" />
              <line x1="38" y1="70" x2="78" y2="70" stroke="#0B1B34" strokeOpacity="0.3" />
              <rect x="112" y="30" width="50" height="34" stroke="#0B1B34" strokeOpacity="0.5" />
              <polyline points="118,58 130,44 142,50 156,36" stroke="#0D9488" strokeWidth="1.8" />
              <line x1="112" y1="78" x2="162" y2="78" stroke="#0B1B34" strokeOpacity="0.35" />
              <line x1="112" y1="90" x2="152" y2="90" stroke="#0B1B34" strokeOpacity="0.25" />
            </>
          )}

          {variant === 'mpc-physics' && (
            <>
              <rect x="28" y="18" width="144" height="94" stroke="#0B1B34" strokeOpacity="0.6" />
              <line x1="46" y1="92" x2="154" y2="92" stroke="#0B1B34" strokeOpacity="0.45" />
              <line x1="46" y1="32" x2="46" y2="92" stroke="#0B1B34" strokeOpacity="0.45" />
              <path d="M 46 84 Q 80 34, 114 64 T 152 36" stroke="#0D9488" strokeWidth="1.8" />
              <circle cx="80" cy="54" r="3" fill="#D4AF37" />
              <circle cx="114" cy="64" r="3" fill="#D4AF37" />
              <circle cx="144" cy="40" r="3" fill="#D4AF37" />
            </>
          )}

          {(variant === 'bipc-botany' || variant === 'bio-diagram') && (
            <>
              <circle cx="100" cy="65" r="38" stroke="#0B1B34" strokeOpacity="0.65" />
              <circle cx="100" cy="65" r="24" stroke="#D4AF37" strokeOpacity="0.6" strokeDasharray="3 3" />
              <circle cx="100" cy="65" r="9" stroke="#0D9488" strokeWidth="1.6" />
              <line x1="138" y1="50" x2="170" y2="42" stroke="#0B1B34" strokeOpacity="0.55" />
              <line x1="136" y1="74" x2="170" y2="82" stroke="#0B1B34" strokeOpacity="0.55" />
              <line x1="62" y1="55" x2="30" y2="48" stroke="#0B1B34" strokeOpacity="0.55" />
            </>
          )}

          {(variant === 'mbbs-anatomy' || variant === 'anatomy-diagram') && (
            <>
              <rect x="34" y="16" width="132" height="98" stroke="#0B1B34" strokeOpacity="0.55" />
              <ellipse cx="92" cy="65" rx="26" ry="34" stroke="#0D9488" strokeWidth="1.6" />
              <path d="M 92 31 C 102 48, 82 82, 92 99" stroke="#0B1B34" strokeOpacity="0.6" />
              <line x1="118" y1="48" x2="152" y2="42" stroke="#0B1B34" strokeOpacity="0.55" />
              <line x1="118" y1="65" x2="152" y2="65" stroke="#0B1B34" strokeOpacity="0.55" />
              <line x1="118" y1="82" x2="152" y2="88" stroke="#0B1B34" strokeOpacity="0.55" />
            </>
          )}

          {variant === 'handwritten-sheet' && (
            <>
              <rect x="46" y="14" width="108" height="102" stroke="#0B1B34" strokeOpacity="0.65" />
              <line x1="64" y1="14" x2="64" y2="116" stroke="#0D9488" strokeOpacity="0.55" />
              <line x1="72" y1="32" x2="140" y2="32" stroke="#0B1B34" strokeOpacity="0.7" />
              <line x1="72" y1="46" x2="140" y2="46" stroke="#0B1B34" strokeOpacity="0.4" />
              <line x1="72" y1="58" x2="134" y2="58" stroke="#0B1B34" strokeOpacity="0.4" />
              <line x1="72" y1="70" x2="140" y2="70" stroke="#0B1B34" strokeOpacity="0.4" />
              <line x1="72" y1="82" x2="128" y2="82" stroke="#0B1B34" strokeOpacity="0.4" />
              <line x1="72" y1="94" x2="136" y2="94" stroke="#0B1B34" strokeOpacity="0.4" />
            </>
          )}

          {variant === 'project-report' && (
            <>
              <rect x="42" y="16" width="84" height="98" stroke="#0B1B34" strokeOpacity="0.7" />
              <rect x="74" y="24" width="84" height="90" fill="#F4F7FB" stroke="#0B1B34" strokeOpacity="0.45" />
              <line x1="88" y1="46" x2="144" y2="46" stroke="#D4AF37" strokeOpacity="0.9" />
              <line x1="88" y1="60" x2="136" y2="60" stroke="#0B1B34" strokeOpacity="0.4" />
              <line x1="88" y1="72" x2="140" y2="72" stroke="#0B1B34" strokeOpacity="0.4" />
              <rect x="88" y="84" width="54" height="16" stroke="#0D9488" strokeOpacity="0.55" />
            </>
          )}
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium text-[#475569] border-t border-[#0B1B34]/15 pt-2.5">
        <span>Record Writing 4YLL</span>
        <span>Awaiting Photo</span>
      </div>
    </div>
  );
}
