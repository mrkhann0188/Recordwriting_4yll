import { Link } from 'react-router-dom';
import {
  Atom,
  Dna,
  Cpu,
  Pill,
  Stethoscope,
  HeartPulse,
  BookOpen,
  GraduationCap,
  ArrowRight,
  MessageCircle,
  Check,
} from 'lucide-react';
import { coursesList, type CourseIconKey } from '../data/coursesData';
import { ScrollReveal } from './ScrollReveal';
import { useEstimateModal } from '../context/EstimateModalContext';

const iconMap: Record<CourseIconKey, typeof BookOpen> = {
  mpc: Atom,
  bipc: Dna,
  engineering: Cpu,
  pharmacy: Pill,
  mbbs: Stethoscope,
  nursing: HeartPulse,
  degree: BookOpen,
  pg: GraduationCap,
};

const cardTints = [
  'bg-[#EAF6F5] border-[#0D9488]/20',
  'bg-[#EEF4FA] border-[#0B1B34]/15',
  'bg-[#F1F5F9] border-[#0B1B34]/15',
  'bg-[#F8F5EE] border-[#0B1B34]/15',
];

function mapCourseToEstimateOption(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('intermediate') || lower.includes('mpc') || lower.includes('bipc'))
    return 'Intermediate';
  if (lower.includes('engineering')) return 'Engineering';
  if (lower.includes('pharmacy')) return 'Pharmacy';
  if (lower.includes('mbbs') || lower.includes('medical')) return 'MBBS / Medical';
  if (lower.includes('nursing')) return 'Nursing';
  if (lower.includes('degree')) return 'Degree';
  if (lower.includes('post') || lower.includes('pg') || lower.includes('master'))
    return 'Postgraduate';
  return 'Other';
}

interface CoursesSectionProps {
  compactHeader?: boolean;
}

export function CoursesSection({ compactHeader = false }: CoursesSectionProps) {
  const { openEstimateModal } = useEstimateModal();

  return (
    <section
      id="courses-supported"
      aria-labelledby="courses-supported-heading"
      className="py-16 sm:py-20 bg-[#F4F7FB] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!compactHeader && (
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0B1B34]/12 pb-6">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                  Courses We Support · 8 Streams
                </p>
                <h2
                  id="courses-supported-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
                >
                  Dedicated Academic Support Across 8 Core Streams
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  Whether you are preparing Intermediate practical records, Engineering lab manuals,
                  Medical charts, or PG dissertations, pick your course below to request a quote or
                  explore matching services.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] text-[#F4F7FB] text-xs font-semibold hover:bg-[#071224] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Courses Page</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        )}

        <div
          className={`${compactHeader ? '' : 'mt-10'} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5`}
        >
          {coursesList.map((course, idx) => {
            const Icon = iconMap[course.icon];
            const cardTint = cardTints[idx % cardTints.length];
            return (
              <ScrollReveal key={course.id} delay={Math.min(idx * 0.03, 0.2)}>
                <article
                  className={`h-full rounded-2xl border shadow-sm hover:shadow-md p-6 flex flex-col justify-between transition-all ${cardTint}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0D9488] text-right">
                        {course.badgeText}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                      {course.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#0F172A]/85 leading-relaxed">
                      {course.description}
                    </p>

                    <ul className="mt-4 pt-3.5 border-t border-[#0B1B34]/10 space-y-1.5 text-xs text-[#0F172A]">
                      {course.relevantServices.map((svc) => (
                        <li key={svc} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#0B1B34]/10 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openEstimateModal({
                          serviceType: 'Handwritten Record',
                          course: mapCourseToEstimateOption(course.name),
                        })
                      }
                      className="w-full h-10 rounded-xl inline-flex items-center justify-center gap-1.5 bg-[#0B1B34] hover:bg-[#071224] text-[#F4F7FB] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Get Price Estimate</span>
                    </button>
                    <Link
                      to={course.exploreTo}
                      className="w-full h-10 rounded-xl inline-flex items-center justify-center gap-1.5 bg-[#0D9488] hover:bg-[#0F766E] text-[#F4F7FB] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Explore Services</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
