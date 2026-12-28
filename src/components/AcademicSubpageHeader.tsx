import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface AcademicSubpageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  breadcrumbLabel: string;
  actions?: ReactNode;
  aside?: ReactNode;
}

export function AcademicSubpageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  actions,
  aside,
}: AcademicSubpageHeaderProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#071224] via-[#0B1B34] to-[#12326B] text-white border-b border-[#14B8A6]/35 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.16),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[380px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.1),transparent_70%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-18">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-[#CBD5E1]">
          <Link to="/" className="hover:text-[#2DD4BF] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
          <span className="text-[#FDE68A] font-semibold">{breadcrumbLabel}</span>
        </nav>

        <div className={`grid grid-cols-1 ${aside ? 'lg:grid-cols-12 gap-10 items-center' : ''}`}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={aside ? 'lg:col-span-7' : 'max-w-3xl'}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD4BF]">
              {eyebrow}
            </p>
            <h1 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold text-white leading-[1.12] tracking-tight">
              {title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
              {description}
            </p>
            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </motion.div>

          {aside && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
