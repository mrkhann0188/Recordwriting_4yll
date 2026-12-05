import {
  ClipboardList,
  Camera,
  FileSpreadsheet,
  CheckCircle2,
  Truck,
  MessageCircle,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const processSteps = [
  {
    number: '01',
    title: 'Choose Your Service',
    description:
      'Select practical record writing, readymade Inter records, handwritten assignments, online assistance, diagrams, or thesis/project support.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Share Requirements',
    description:
      'Send your course, subject, quantity, page count, submission date, and reference photos of your lab manual or syllabus on WhatsApp.',
    icon: Camera,
  },
  {
    number: '03',
    title: 'Get a Quote',
    description:
      'Our team reviews your scope and confirms transparent pricing, turnaround time, and writer availability directly via WhatsApp.',
    icon: FileSpreadsheet,
  },
  {
    number: '04',
    title: 'Confirm Your Order',
    description:
      'Review the quoted price, formatting instructions, and timeline, then confirm your order details so our writers begin cleanly.',
    icon: CheckCircle2,
  },
  {
    number: '05',
    title: 'Delivery',
    description:
      'Your checked work is dispatched via Rapido across Hyderabad, arranged for college pickup/delivery, or sent digitally for online files.',
    icon: Truck,
  },
];

/**
 * How It Works styled on Warm Cream (#FFF6E8) background with Pure White (#FFFFFF) process cards
 * and Deep Navy (#142B52) connecting lines and icons.
 */
export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-20 bg-[#FFF6E8] text-[#202938] border-b border-[#F5EBDD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D5A642]">How It Works</p>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#142B52] tracking-tight"
              >
                From WhatsApp Enquiry to Neat Delivery in 5 Simple Steps
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
                Straightforward coordination without sign-ups or complicated portals—every price and
                deadline is confirmed clearly before writing begins.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hello ${siteConfig.businessName}, I would like to start an enquiry for my academic work.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#142B52] text-[#FFFFFF] text-sm font-semibold hover:bg-[#244A7C] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
              <span>Start Step 1 on WhatsApp</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Desktop Horizontal Connected Timeline (lg+) */}
        <ScrollReveal delay={0.08}>
          <div className="hidden lg:block mt-12 relative">
            {/* Deep Navy Horizontal Connecting Line */}
            <div
              aria-hidden="true"
              className="absolute top-7 left-10 right-10 h-0.5 bg-[#142B52]/30"
            />
            <ol className="grid grid-cols-5 gap-5 relative">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="flex flex-col">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="relative z-10 w-14 h-14 rounded-2xl bg-[#142B52] text-[#D5A642] flex items-center justify-center shadow-md shadow-[#142B52]/15 ring-4 ring-[#FFF6E8]">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#142B52] tabular-nums">
                        Step {step.number}
                      </span>
                    </div>
                    <div className="flex-1 rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] p-5 shadow-sm hover:border-[#D5A642] hover:shadow-md transition-all">
                      <h3 className="font-display text-lg font-semibold text-[#142B52]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </ScrollReveal>

        {/* Mobile / Tablet Vertical Connected Timeline (< lg) */}
        <ol className="lg:hidden mt-10 relative space-y-5 pl-2">
          <div
            aria-hidden="true"
            className="absolute left-7 top-6 bottom-6 w-0.5 bg-[#142B52]/25"
          />
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="relative flex items-start gap-4">
                <div className="relative z-10 w-11 h-11 rounded-xl bg-[#142B52] text-[#D5A642] flex items-center justify-center shrink-0 ring-4 ring-[#FFF6E8]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] p-4 sm:p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#244A7C] tabular-nums">
                    Step {step.number}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-[#142B52]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#667085] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
