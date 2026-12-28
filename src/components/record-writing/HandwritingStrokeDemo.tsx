import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw, PenTool } from 'lucide-react';

/**
 * Live animated SVG handwriting & fountain-pen stroke demonstration.
 * Compositor-friendly (SVG pathLength + CSS transforms) and respects prefers-reduced-motion.
 */
export function HandwritingStrokeDemo() {
  const prefersReduced = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  const lines = [
    { d: 'M 24 62 Q 70 54, 118 60 T 218 58 T 326 61 T 420 56', delay: 0.15, duration: 0.9, bold: true },
    { d: 'M 24 96 Q 68 92, 110 97 T 204 94 T 302 98 T 448 94', delay: 0.85, duration: 0.95, bold: false },
    { d: 'M 24 128 Q 74 124, 132 130 T 236 126 T 340 129 T 432 125', delay: 1.55, duration: 0.95, bold: false },
    { d: 'M 24 160 Q 66 157, 116 162 T 212 159 T 308 161 T 386 158', delay: 2.25, duration: 0.85, bold: false },
    { d: 'M 24 196 Q 82 191, 146 196 T 250 194', delay: 2.85, duration: 0.65, bold: true },
  ];

  return (
    <div className="rounded-2xl bg-[#FBF7F0] border border-[#D4AF37]/50 shadow-lg overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-5 py-3 bg-[#0B1B34] text-white border-b border-[#D4AF37]/40">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <PenTool className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
          <span>Ruled Margin &amp; Pen Stroke Preview</span>
        </div>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FDE68A] hover:text-white transition-colors cursor-pointer"
          aria-label="Replay handwriting animation"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Replay</span>
        </button>
      </div>

      <div className="relative p-5 bg-[linear-gradient(to_bottom,transparent_31px,rgba(29,78,216,0.12)_32px)] bg-[length:100%_32px]">
        {/* Vertical margin line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-12 w-px bg-[#0D9488]/45"
        />
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[51px] w-px bg-[#0D9488]/25"
        />

        <svg
          key={replayKey}
          viewBox="0 0 490 228"
          className="w-full h-auto block relative z-10"
          role="img"
          aria-label="Animated preview showing neat fountain pen ink strokes aligned cleanly along ruled record margins"
        >
          {/* Experiment Heading Label */}
          <text
            x="24"
            y="34"
            fill="#0B1B34"
            fontFamily="Georgia, serif"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            EXP. 01 — AIM, PROCEDURE &amp; OBSERVATION
          </text>
          <motion.line
            x1="24"
            y1="42"
            x2="310"
            y2="42"
            stroke="#0D9488"
            strokeWidth="2"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Ink strokes drawn smoothly like handwriting */}
          {lines.map((line, i) => (
            <motion.path
              key={i}
              d={line.d}
              fill="none"
              stroke={line.bold ? '#0B1B34' : '#1D4ED8'}
              strokeWidth={line.bold ? 2.8 : 1.9}
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.35 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                delay: prefersReduced ? 0 : line.delay,
                duration: prefersReduced ? 0 : line.duration,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Neat Check Seal */}
          <motion.g
            initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: prefersReduced ? 0 : 3.4, duration: 0.4 }}
          >
            <rect
              x="342"
              y="174"
              width="124"
              height="38"
              rx="8"
              fill="#EAF6F5"
              stroke="#0D9488"
              strokeWidth="1.5"
            />
            <text
              x="404"
              y="197"
              textAnchor="middle"
              fill="#0B1B34"
              fontFamily="system-ui, sans-serif"
              fontSize="11"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              MARGIN VERIFIED
            </text>
          </motion.g>

          {/* Subtle gliding pen dot */}
          {!prefersReduced && (
            <motion.circle
              r="4.5"
              fill="#D4AF37"
              stroke="#0B1B34"
              strokeWidth="1.5"
              initial={{ cx: 24, cy: 62, opacity: 0 }}
              animate={{
                cx: [24, 420, 24, 448, 24, 432, 24, 386, 24, 250],
                cy: [62, 56, 96, 94, 128, 125, 160, 158, 196, 194],
                opacity: [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
              }}
              transition={{ duration: 3.6, ease: 'easeInOut' }}
            />
          )}
        </svg>

        <div className="mt-2 pt-3 border-t border-[#0B1B34]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[#475569]">
          <span>Blue ink body · Black headings · Double-margin neatness</span>
          <span className="text-[#0D9488] font-semibold">Consistent hand style</span>
        </div>
      </div>
    </div>
  );
}
