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

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1d4ed8]">How It Works</p>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071124] tracking-tight"
              >
                From WhatsApp Enquiry to Neat Delivery in 5 Simple Steps
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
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
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#071124] text-[#f6c445] text-sm font-semibold hover:bg-[#132952] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Start Step 1 on WhatsApp</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Desktop Horizontal Connected Timeline (lg+) */}
        <ScrollReveal delay={0.08}>
          <div className="hidden lg:block mt-12 relative">
            {/* Horizontal Track Line */}
            <div
              aria-hidden="true"
              className="absolute top-7 left-10 right-10 h-0.5 bg-gradient-to-r from-[#1d4ed8]/30 via-[#f6c445] to-[#1d4ed8]/30"
            />
            <ol className="grid grid-cols-5 gap-5 relative">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="flex flex-col">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="relative z-10 w-14 h-14 rounded-2xl bg-[#071124] text-[#f6c445] flex items-center justify-center shadow-md shadow-navy-900/15 ring-4 ring-white">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#1d4ed8] tabular-nums">
                        Step {step.number}
                      </span>
                    </div>
                    <div className="flex-1 rounded-2xl bg-[#f8fafc] border border-slate-200 p-5 hover:border-[#1d4ed8]/40 hover:shadow-sm transition-all">
                      <h3 className="font-display text-lg font-semibold text-[#071124]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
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
            className="absolute left-7 top-6 bottom-6 w-0.5 bg-slate-200"
          />
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="relative flex items-start gap-4">
                <div className="relative z-10 w-11 h-11 rounded-xl bg-[#071124] text-[#f6c445] flex items-center justify-center shrink-0 ring-4 ring-white">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 rounded-2xl bg-[#f8fafc] border border-slate-200 p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#1d4ed8] tabular-nums">
                    Step {step.number}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-[#071124]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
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
