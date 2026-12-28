import { type ReactNode, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DCard({ children, className = '', maxTilt = 7 }: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * maxTilt * 2,
      rotateY: (px - 0.5) * maxTilt * 2,
      glowX: px * 100,
      glowY: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  };

  return (
    <div className="perspective-1200 h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          y: tilt.active ? -5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24, mass: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative h-full overflow-hidden will-change-transform ${className}`}
      >
        {/* Subtle teal/gold specular highlight following pointer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(20, 184, 166, 0.14), rgba(212, 175, 55, 0.08) 45%, transparent 72%)`,
          }}
        />
        <div className="relative z-10 h-full flex flex-col">{children}</div>
      </motion.div>
    </div>
  );
}
