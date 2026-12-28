export type ServiceIcon3DKey =
  | 'handwritten-records'
  | 'practical-lab'
  | 'assignments'
  | 'project-reports'
  | 'thesis-research'
  | 'ppt-presentations'
  | 'typing-docs'
  | 'charts-models'
  | 'pdf-to-word'
  | 'proofreading';

interface ServiceIcon3DProps {
  icon: ServiceIcon3DKey;
  className?: string;
}

export function ServiceIcon3D({ icon, className = 'w-14 h-14' }: ServiceIcon3DProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B1B34] via-[#112647] to-[#1E3A8A] shadow-lg shadow-[#0B1B34]/20 border border-[#D4AF37]/35 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-10 h-10 drop-shadow-sm" fill="none">
        <defs>
          <linearGradient id={`gold-${icon}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
          <linearGradient id={`teal-${icon}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <linearGradient id={`blue-${icon}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>

        {icon === 'handwritten-records' && (
          <>
            <path d="M12 18L30 13V49L12 53V18Z" fill="#F8FAFC" />
            <path d="M30 13L50 18V53L30 49V13Z" fill="#DCEBFF" />
            <path d="M30 13V49" stroke={`url(#gold-${icon})`} strokeWidth="2.5" />
            <path d="M16 25H26M16 32H26M16 39H23" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round" />
            <path d="M35 25L45 27M35 32L45 34M35 39L43 40" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
            <path d="M40 12L49 6L53 10L44 16L38 18L40 12Z" fill={`url(#gold-${icon})`} />
          </>
        )}

        {icon === 'practical-lab' && (
          <>
            <path d="M24 12H40V16H37V28L49 48C50.2 50 48.8 53 46.4 53H17.6C15.2 53 13.8 50 15 48L27 28V16H24V12Z" fill="#F8FAFC" />
            <path d="M20 41H44L48 48.5C48.7 49.8 47.7 51.5 46.2 51.5H17.8C16.3 51.5 15.3 49.8 16 48.5L20 41Z" fill={`url(#teal-${icon})`} />
            <circle cx="28" cy="45" r="2.2" fill="#F8FAFC" />
            <circle cx="35" cy="47.5" r="1.6" fill="#FDE68A" />
            <rect x="22" y="10" width="20" height="4" rx="2" fill={`url(#gold-${icon})`} />
          </>
        )}

        {icon === 'assignments' && (
          <>
            <rect x="14" y="12" width="29" height="39" rx="4" fill="#CBD5E1" transform="rotate(-6 14 12)" />
            <rect x="18" y="12" width="30" height="40" rx="4" fill="#F8FAFC" />
            <rect x="23" y="19" width="16" height="3.5" rx="1.75" fill={`url(#blue-${icon})`} />
            <path d="M23 28H42M23 34H42M23 40H35" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="45" cy="45" r="8" fill={`url(#teal-${icon})`} />
            <path d="M41.5 45L44 47.5L49 42.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {icon === 'project-reports' && (
          <>
            <path d="M12 20L24 14H48L54 20V50H12V20Z" fill={`url(#blue-${icon})`} />
            <path d="M12 23H54V50C54 51.7 52.7 53 51 53H15C13.3 53 12 51.7 12 50V23Z" fill="#F8FAFC" />
            <rect x="19" y="37" width="5" height="10" rx="1.5" fill="#1D4ED8" />
            <rect x="28" y="31" width="5" height="16" rx="1.5" fill={`url(#teal-${icon})`} />
            <rect x="37" y="27" width="5" height="20" rx="1.5" fill={`url(#gold-${icon})`} />
            <path d="M18 33L29 27L40 24" stroke="#0B1B34" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {icon === 'thesis-research' && (
          <>
            <path d="M10 24L32 13L54 24L32 35L10 24Z" fill={`url(#blue-${icon})`} />
            <path d="M20 29V41C20 44 25.4 47 32 47C38.6 47 44 44 44 41V29L32 35L20 29Z" fill="#F8FAFC" />
            <path d="M51 25V41" stroke={`url(#gold-${icon})`} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="51" cy="43" r="3" fill={`url(#gold-${icon})`} />
          </>
        )}

        {icon === 'ppt-presentations' && (
          <>
            <rect x="10" y="13" width="44" height="30" rx="4" fill="#F8FAFC" stroke={`url(#gold-${icon})`} strokeWidth="2.5" />
            <path d="M10 19H54" stroke="#0B1B34" strokeWidth="2" />
            <circle cx="24" cy="31" r="7" fill={`url(#teal-${icon})`} />
            <path d="M24 31L24 24A7 7 0 0 1 31 31Z" fill={`url(#gold-${icon})`} />
            <path d="M35 27H47M35 33H44" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M26 43L21 53M38 43L43 53M32 43V53" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}

        {icon === 'typing-docs' && (
          <>
            <rect x="10" y="25" width="44" height="26" rx="5" fill="#F8FAFC" />
            <rect x="16" y="12" width="32" height="17" rx="3" fill={`url(#teal-${icon})`} />
            <path d="M21 18H43M21 23H36" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <rect x="15" y="31" width="5" height="4" rx="1" fill="#1E40AF" />
            <rect x="23" y="31" width="5" height="4" rx="1" fill="#1E40AF" />
            <rect x="31" y="31" width="5" height="4" rx="1" fill="#1E40AF" />
            <rect x="39" y="31" width="10" height="4" rx="1" fill={`url(#gold-${icon})`} />
            <rect x="18" y="39" width="28" height="5" rx="2" fill="#0B1B34" />
          </>
        )}

        {icon === 'charts-models' && (
          <>
            <path d="M32 10L51 20V44L32 54L13 44V20L32 10Z" fill={`url(#teal-${icon})`} />
            <path d="M32 10L51 20L32 30L13 20L32 10Z" fill="#99F6E4" />
            <path d="M32 30V54L13 44V20L32 30Z" fill="#0F766E" />
            <path d="M32 30V54L51 44V20L32 30Z" fill={`url(#blue-${icon})`} />
            <circle cx="32" cy="30" r="3.5" fill={`url(#gold-${icon})`} />
          </>
        )}

        {icon === 'pdf-to-word' && (
          <>
            <rect x="10" y="14" width="21" height="29" rx="3" fill={`url(#gold-${icon})`} />
            <text x="13" y="33" fontSize="9.5" fontWeight="800" fill="#0B1B34" fontFamily="sans-serif">PDF</text>
            <rect x="33" y="21" width="21" height="29" rx="3" fill={`url(#blue-${icon})`} />
            <text x="36" y="40" fontSize="9.5" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">DOC</text>
            <path d="M27 16H38L34 12M38 16L34 20" stroke={`url(#teal-${icon})`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {icon === 'proofreading' && (
          <>
            <rect x="12" y="12" width="31" height="39" rx="4" fill="#F8FAFC" />
            <path d="M18 22H36M18 29H36M18 36H29" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="39" cy="39" r="10" fill={`url(#blue-${icon})`} stroke={`url(#gold-${icon})`} strokeWidth="2.5" />
            <path d="M35 39L38 42L44 36" stroke="#2DD4BF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M46.5 46.5L53 53" stroke={`url(#gold-${icon})`} strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}
