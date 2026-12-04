import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const faqItems = [
  {
    question: 'How fast can you deliver a practical record or assignment?',
    answer:
      'We offer same-day / 24-hour delivery for one 100-page practical record, and urgent handwritten or online assignments can be completed within hours. Share your syllabus photos, page count, and deadline on WhatsApp (8019612300) early so we can confirm your exact delivery slot immediately.',
  },
  {
    question: 'What are your starting prices for record writing and assignments?',
    answer:
      'Practical record writing starts at ₹400 per record, and assignments (both handwritten assignments and separate online assignment assistance) start at ₹50 per assignment. Final pricing depends on the subject, number of pages or experiments, diagrams needed, format, and submission timeline.',
  },
  {
    question: 'How do you deliver handwritten records and assignments across Hyderabad?',
    answer:
      'We have a team of 100 members working all over Hyderabad, so once your record or assignment is completed, we can quickly send it by Rapido directly to your nearby location anywhere in Hyderabad. You can also coordinate near our base at VST Colony, Road No. 5, Tarnaka, Habsiguda.',
  },
  {
    question: 'Where is Record Writing 4YLL located in Hyderabad?',
    answer:
      'Our base is at VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad, Telangana, with a team of 100 members working all over Hyderabad so we can dispatch completed work via Rapido to your nearby location. Digital online assignments and thesis files are also delivered directly via WhatsApp and email.',
  },
  {
    question: 'Which courses and subjects do you cover?',
    answer:
      'We support Intermediate (MPC & BiPC), Engineering (B.Tech & Diploma), Pharmacy (B.Pharm & Pharm.D), MBBS & Medical, Nursing, Degree (B.Sc, B.Com, BBA, BCA, BA), and Post-Graduation courses—covering Physics, Chemistry, Botany, Zoology, Anatomy, Management, Finance, Law, Psychology, Programming, Statistics/SPSS, Computer Science, Mathematics, and more.',
  },
  {
    question: 'Are handwritten assignments and online assignments handled separately?',
    answer:
      'Yes. Handwritten practical records and handwritten assignments are handled separately from Online Assignment Assistance (typed Word/PDF files, programming/coding assignments, and submission formatting), and Thesis & Dissertation Support is maintained as its own dedicated specialist division.',
  },
  {
    question: 'How do I request a price quote for Thesis, Dissertation, Diagrams, or Projects?',
    answer:
      'Because thesis formatting, PhD/Medical dissertation support, mini/major projects, academic charts, and detailed diagrams vary widely by scope and university rules, we share custom quotations upfront once you send your guidelines and deadline on WhatsApp (8019612300) or via email (recordwriting4yll@gmail.com).',
  },
  {
    question: 'How do I get started with my order?',
    answer:
      'Simply message us on WhatsApp at 8019612300 (or use our Quick Quote Builder or Contact Enquiry Form) with your course, subject, quantity, and submission date. Share clear photos or PDFs of your syllabus/manual, receive your clear price details, and confirm.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 bg-[#071124] border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-300">Questions Students Ask</p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(
              `Hello ${siteConfig.businessName}, I have a question regarding your services.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask directly on WhatsApp</span>
          </a>
        </div>

        <div className="mt-10 space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="rounded-xl bg-[#0d1d3a] border border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-300 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/10"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
