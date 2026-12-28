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
    bg: 'bg-[#EAF6F5]',
  },
  {
    number: '02',
    title: 'Share Requirements',
    description:
      'Send your course, subject, quantity, page count, submission date, and reference photos of your lab manual or syllabus on WhatsApp.',
    icon: Camera,
    bg: 'bg-[#EEF4FA]',
  },
  {
    number: '03',
    title: 'Get a Quote',
    description:
      'Our team reviews your scope and confirms transparent pricing, turnaround time, and writer availability directly via WhatsApp.',
    icon: FileSpreadsheet,
    bg: 'bg-[#F1F5F9]',
  },
  {
    number: '04',
    title: 'Confirm Your Order',
    description:
      'Review the quoted price, formatting instructions, and timeline, then confirm your order details so our writers begin cleanly.',
    icon: CheckCircle2,
    bg: 'bg-[#F8F5EE]',
  },
  {
    number: '05',
    title: 'Delivery',
    description:
      'Your checked work is dispatched via Rapido across Hyderabad, arranged for college pickup/delivery, or sent digitally for online files.',
    icon: Truck,
    bg: 'bg-[#EAF6F5]',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-20 bg-[#F8F5EE] text-[#0F172A] border-b border-[#EAF6F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0B1B34]/10 pb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                Simple 5-Step Process
              </p>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
              >
                From WhatsApp Enquiry to Neat Delivery in 5 Simple Steps
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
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
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Start Step 01</span>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.number}
                  className={`rounded-2xl ${step.bg} border border-[#0B1B34]/12 shadow-sm hover:shadow-md p-6 flex flex-col justify-between transition-shadow`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="w-9 h-9 rounded-xl bg-[#0B1B34] text-[#D4AF37] flex items-center justify-center text-xs font-bold tabular-nums">
                        {step.number}
                      </span>
                      <Icon className="w-5 h-5 text-[#0B1B34]/70" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold text-[#0B1B34]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#0F172A]/85 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
}
