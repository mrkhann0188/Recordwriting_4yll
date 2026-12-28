import { useState } from 'react';
import { SlidersHorizontal, FileCheck2, FileWarning } from 'lucide-react';

export function BeforeAfterFormatShowcase() {
  const [splitPercent, setSplitPercent] = useState(52);

  return (
    <div className="rounded-2xl bg-white border border-[#CBD5E1] shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-[#0B1B34] text-white flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2DD4BF]">
            Formatting Demonstration
          </p>
          <h3 className="font-display text-xl font-bold text-white">
            Before &amp; After Document Formatting Comparison
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
          <span>Drag slider to compare layout</span>
        </span>
      </div>

      <div className="p-6">
        <div className="relative h-[320px] sm:h-[360px] rounded-xl overflow-hidden border border-[#CBD5E1] select-none bg-[#F8FAFC]">
          {/* AFTER — Clean Formatted Layer (Full Background) */}
          <div className="absolute inset-0 bg-white p-6 sm:p-8 flex flex-col justify-between font-sans">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b-2 border-[#0D9488] pb-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488]">
                    Chapter 02 · Formatted Edition
                  </p>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#0B1B34]">
                    Literature Review &amp; Methodology
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF6F5] border border-[#99F6E4] text-[10px] font-bold text-[#0F766E]">
                  <FileCheck2 className="w-3 h-3" aria-hidden="true" />
                  <span>After</span>
                </span>
              </div>

              <div className="grid grid-cols-12 gap-3 text-xs text-[#334155] leading-relaxed">
                <div className="col-span-8 space-y-2">
                  <p className="font-bold text-[#0B1B34]">2.1 Overview of Findings</p>
                  <p>
                    Uniform 1.5 line spacing, Times/Georgia academic headings, justified margins,
                    and standardized APA 7th in-text citations (Patel &amp; Rao, 2024) ready for
                    university submission.
                  </p>
                  <div className="rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] p-2.5">
                    <p className="text-[10px] font-bold text-[#0B1B34] mb-1">
                      Table 2.1 — Structured Comparison
                    </p>
                    <div className="grid grid-cols-3 gap-1 text-[10px] text-[#475569]">
                      <span className="font-semibold text-[#0B1B34]">Parameter</span>
                      <span className="font-semibold text-[#0B1B34]">Standard</span>
                      <span className="font-semibold text-[#0B1B34]">Verified</span>
                      <span>Margins</span>
                      <span>1.0 in / 1.25 in</span>
                      <span className="text-[#0D9488] font-bold">Done</span>
                    </div>
                  </div>
                </div>
                <div className="col-span-4 rounded-lg bg-[#EEF4FA] border border-[#BFDBFE] p-2.5 text-[10px]">
                  <p className="font-bold text-[#1E40AF] mb-1">Checklist</p>
                  <ul className="space-y-1 text-[#334155]">
                    <li>• Auto Table of Contents</li>
                    <li>• Consistent Fonts</li>
                    <li>• Page Numbering</li>
                    <li>• Citation Sync</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-[#64748B] border-t border-[#E2E8F0] pt-2">
              <span>University Template Compliant · Sample Illustration</span>
              <span className="font-bold text-[#0B1B34]">Page 14</span>
            </div>
          </div>

          {/* BEFORE — Unformatted Draft Layer (Clipped by slider) */}
          <div
            className="absolute inset-0 bg-[#EFECE4] p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <div className="space-y-3 text-[#475569] font-mono text-xs leading-tight">
              <div className="flex items-center justify-between">
                <p className="underline text-[#334155] text-sm">chapter 2 lit review draft!!!</p>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#E2DDD2] border border-[#CBD5E1] text-[10px] font-bold text-[#334155] font-sans">
                  <FileWarning className="w-3 h-3" aria-hidden="true" />
                  <span>Before</span>
                </span>
              </div>
              <p className="pl-3">
                2.1 overview... unaligned paragraphs with inconsistent spacing, mixed font sizes,
                missing page numbers and raw pasted references (patel 2024 check link later).
              </p>
              <p className="pl-1 text-[11px]">
                table?? margins: uneven | font: Calibri / Arial mixed | heading styles: none
                | citations: inconsistent format | index: manually typed
              </p>
              <div className="border border-dashed border-[#94A3B8] p-2 text-[11px]">
                [raw draft notes — requires cleanup, proper section hierarchy, table formatting,
                running header/footer, and final PDF export check]
              </div>
            </div>
            <p className="text-[10px] font-sans text-[#64748B]">
              Illustrative formatting comparison — not a customer document.
            </p>
          </div>

          {/* Vertical Divider Line & Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#D4AF37] shadow-md"
            style={{ left: `${splitPercent}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0B1B34] border-2 border-[#D4AF37] text-white flex items-center justify-center shadow-lg">
              <SlidersHorizontal className="w-4 h-4 text-[#2DD4BF]" />
            </div>
          </div>

          <input
            type="range"
            min={12}
            max={88}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            aria-label="Adjust before and after document formatting comparison slider"
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>
      </div>
    </div>
  );
}
