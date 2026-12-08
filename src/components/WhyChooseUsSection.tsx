import {
  GraduationCap,
  IndianRupee,
  BookOpenCheck,
  Compass,
  FileText,
  MapPin,
  MessageCircle,
  Layers,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const strengthItems = [
  {
    icon: GraduationCap,
    title: 'Multiple Academic Course Categories',
    description:
      'Dedicated coverage across Intermediate MPC & BiPC, Engineering, Pharmacy, MBBS, Nursing, Degree, and Post-Graduation streams.',
  },
  {
    icon: IndianRupee,
    title: 'Student-Friendly Starting Prices',
    description:
      'Transparent starting rates with practical records starting at ₹400 per record and assignments starting at ₹50 per assignment.',
  },
  {
    icon: BookOpenCheck,
    title: 'Handwritten Record Services',
    description:
      'Consistent, legible handwriting from index to last page, plus readymade Intermediate records for TS & AP MPC/BiPC students.',
  },
  {
    icon: Compass,
    title: 'Neatly Prepared Diagrams',
    description:
      'Clean pencil-drawn Anatomy, Botany, Zoology, Physics, Chemistry, and Engineering diagrams with ruler-aligned right-side labelling.',
  },
  {
    icon: FileText,
    title: 'Different Assignment Formats',
    description:
      'Separate divisions for handwritten A4/booklet assignments and typed digital Word/PDF or coding assignments completed in hours.',
  },
  {
    icon: MapPin,
    title: 'Hyderabad-Based Service',
    description:
      'Anchored at Habsiguda, Tarnaka with 100+ writers working across Hyderabad for rapid Rapido dispatch and college pickup/delivery.',
  },
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Communication',
    description:
      'Direct coordination on WhatsApp (8019612300) to share syllabus photos, check availability, and confirm exact quotes without friction.',
  },
  {
    icon: Layers,
    title: 'Support for Varied Academic Needs',
    description:
      'Beyond records and assignments, request custom quotations for Thesis & Dissertation formatting, Mini/Major Projects, Charts, and Typing.',
  },
];

const cardTones = [
  'bg-[#F7F0E8]',
  'bg-[#F2DCE6]',
  'bg-[#E9DFF0]',
  'bg-[#E7E0D5]',
];

/**
 * Why Choose Us styled on Powder Blue (#DDE5F1) background with alternating Warm Cream,
 * Blush Pink, Soft Lavender, and Warm Stone cards, Deep Navy (#17243D) headings, and Champagne Gold icons.
 */
export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="py-16 sm:py-20 bg-[#DDE5F1] text-[#302B32] border-b border-[#17243D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
              Why Students Choose {siteConfig.businessName}
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
            >
              Built Around Student Deadlines, Neat Presentation &amp; Honest Pricing
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
              Every service is structured for real college evaluation standards—with clear upfront
              quotes and no invented claims.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {strengthItems.map((item, idx) => {
            const Icon = item.icon;
            const tone = cardTones[idx % cardTones.length];
            return (
              <ScrollReveal key={item.title} delay={Math.min(idx * 0.04, 0.24)}>
                <article
                  className={`h-full rounded-2xl ${tone} border border-[#17243D]/15 p-6 shadow-md shadow-[#17243D]/8 hover:border-[#D94F87] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#17243D] text-[#C5A46D] flex items-center justify-center shadow-xs">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#17243D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
