import { Calculator, FileText, BookOpen, PenTool, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { EstimateEnquiryForm } from './EstimateEnquiryForm';
import { siteConfig } from '../config/siteConfig';

const startingPriceGuides = [
  {
    icon: BookOpen,
    title: 'Handwritten Records',
    tag: 'From ₹400',
    note: 'Practical & lab records across Inter, Engineering, Pharmacy, MBBS, Nursing & Degree. 24-hour delivery available for one 100-page record.',
    bg: 'bg-[#EAF6F5] border-[#0D9488]/20',
  },
  {
    icon: PenTool,
    title: 'Assignments',
    tag: 'From ₹50',
    note: 'Both handwritten sheets/booklets and online typed/digital assignment assistance completed within hours.',
    bg: 'bg-[#F8F5EE] border-[#0B1B34]/15',
  },
  {
    icon: FileText,
    title: 'Other Services',
    tag: 'Custom quotation',
    note: 'Diagrams, art & craft, charts, Major/Minor project support, document formatting, and thesis/dissertation work.',
    bg: 'bg-[#F1F5F9] border-[#0B1B34]/15',
  },
];

export function QuickPriceEstimator() {
  return (
    <section
      id="price-estimator"
      aria-labelledby="price-estimator-heading"
      className="py-16 sm:py-20 bg-[#EEF4FA] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Starting Price Reference */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                  <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>WhatsApp Price Enquiry</span>
                </p>
                <h2
                  id="price-estimator-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
                >
                  Request a Custom Price Estimate
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  Share your service type, page count, course, and year/semester below. We do not
                  display calculated totals because exact pricing depends on diagrams, subject
                  complexity, and submission date.
                </p>
              </div>

              <div className="space-y-3">
                {startingPriceGuides.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`rounded-2xl border shadow-sm p-4 flex items-start gap-3.5 ${item.bg}`}
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-[#0B1B34]">
                            {item.title}
                          </h3>
                          <span className="text-xs font-bold text-[#0D9488] bg-[#F4F7FB] border border-[#D4AF37]/60 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                            {item.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#0F172A]/85 leading-relaxed">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#0B1B34] text-[#F4F7FB] border border-[#D4AF37]/45 shadow-md p-5 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#D4AF37]">
                  How Quotation Works
                </p>
                <ul className="space-y-2 text-xs text-[#EEF4FA] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter your page count for records and assignments (optional for other services).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Your formatted requirements open directly in WhatsApp ({siteConfig.displayPhone}).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Tap Send manually in WhatsApp to receive our exact quote and delivery date.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Interactive Estimate Enquiry Form */}
            <div className="lg:col-span-7 rounded-2xl bg-[#F8F5EE] border border-[#0B1B34]/15 shadow-md p-5 sm:p-7">
              <div className="pb-4 mb-5 border-b border-[#0B1B34]/12 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1B34]">
                  Get Price Estimate
                </h3>
                <span className="text-xs font-semibold text-[#0D9488] tabular-nums">
                  WhatsApp: {siteConfig.displayPhone}
                </span>
              </div>
              <EstimateEnquiryForm idPrefix="home-estimate" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
