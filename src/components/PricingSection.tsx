import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, FileText, BookOpen, GraduationCap, Clock } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function PricingSection() {
  const recordWhatsApp = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to enquire about Record Writing (Starting at ₹400 per record).`,
  );
  const assignmentWhatsApp = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to enquire about Assignment Writing (Starting at ₹50 per assignment).`,
  );
  const quoteWhatsApp = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to request a quotation for Thesis / Dissertation / Project / Diagram services.`,
  );

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-16 sm:py-20 bg-[#0a1730] border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-amber-300 tracking-wide">
            Transparent Starting Rates · Hyderabad
          </p>
          <h2
            id="pricing-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
          >
            Student-Friendly Starting Prices
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            Clear starting pricing for practical records and assignments, with custom quotations for
            specialized academic documentation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Record Writing */}
          <article className="flex flex-col justify-between rounded-2xl bg-[#071124] border border-amber-400/35 p-7">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-amber-300">Record Writing</span>
                <BookOpen className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-xs text-slate-400">Starting at</span>
                <span className="font-display text-4xl sm:text-5xl font-semibold text-white tabular-nums">
                  {siteConfig.pricing.recordWriting.amount}
                </span>
                <span className="text-sm text-slate-300">per record</span>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Covers Intermediate (MPC &amp; BiPC), Physics, Chemistry, Botany, Zoology,
                Engineering, Pharmacy, MBBS, Nursing, Degree, and Post-Graduation practical records.
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-300 border-t border-white/10 pt-5">
                <li className="flex items-start gap-2 text-amber-200 font-medium">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Same-day / 24-hour delivery for one 100-page record</span>
                </li>
                <li>• Clean handwritten practical records &amp; observation books</li>
                <li>• Aligned with college syllabus and lab manual formats</li>
                <li>• Optional labelled academic diagrams and illustrations</li>
              </ul>
            </div>

            <div className="mt-7 pt-4 border-t border-white/10">
              <a
                href={recordWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire for Record Writing</span>
              </a>
            </div>
          </article>

          {/* Card 2: Assignment Writing */}
          <article className="flex flex-col justify-between rounded-2xl bg-[#071124] border border-white/15 p-7">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-amber-300">Assignment Writing</span>
                <FileText className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-xs text-slate-400">Starting at</span>
                <span className="font-display text-4xl sm:text-5xl font-semibold text-white tabular-nums">
                  {siteConfig.pricing.assignmentWriting.amount}
                </span>
                <span className="text-sm text-slate-300">per assignment</span>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Available for both handwritten assignments and separate online typed assignments
                across Intermediate, Engineering, Pharmacy, Medical, Degree, and PG subjects.
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-300 border-t border-white/10 pt-5">
                <li className="flex items-start gap-2 text-amber-200 font-medium">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Fast turnaround: assignments delivered in hours</span>
                </li>
                <li>• Handwritten long-answer and short-answer assignments</li>
                <li>• Separate online typed Word &amp; PDF assignment support</li>
                <li>• Subject-wise support across 13+ academic disciplines</li>
              </ul>
            </div>

            <div className="mt-7 pt-4 border-t border-white/10">
              <a
                href={assignmentWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-semibold hover:bg-white/15 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>Enquire for Assignments</span>
              </a>
            </div>
          </article>

          {/* Card 3: Specialized Services Quotation */}
          <article className="flex flex-col justify-between rounded-2xl bg-[#071124] border border-white/15 p-7">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-amber-300">Specialized Academic Services</span>
                <GraduationCap className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </div>

              <div className="mt-5">
                <span className="font-display text-2xl sm:text-3xl font-semibold text-white leading-snug block">
                  {siteConfig.pricing.specializedLabel}
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Tailored quotations for Thesis &amp; Dissertation support, Mini &amp; Major Academic
                Projects, Diagrams &amp; Drawings, Art &amp; Craft Models, and Document Formatting.
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-300 border-t border-white/10 pt-5">
                <li>• Thesis, PhD, Medical &amp; Dissertation documentation</li>
                <li>• Anatomy, Botany, Zoology &amp; Engineering diagrams</li>
                <li>• Project reports, academic charts, typing &amp; proofreading</li>
              </ul>
            </div>

            <div className="mt-7 pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <a
                href={quoteWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-semibold hover:bg-white/15 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>Request a Quotation</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 py-1"
              >
                <span>Or submit detailed enquiry form</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>

        <p className="mt-6 text-xs sm:text-sm text-slate-400">
          Note: Final prices depend on the subject, quantity, diagram density, formatting standard,
          and required submission timeline. Share your syllabus or instructions on WhatsApp (
          <span className="text-slate-200 tabular-nums">{siteConfig.whatsappRawDisplay}</span>) for
          an exact quote before confirming.
        </p>
      </div>
    </section>
  );
}
