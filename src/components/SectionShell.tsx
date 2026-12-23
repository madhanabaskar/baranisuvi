import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionShellProps {
  id?: string;
  eyebrow?: string;
  label?: string;
  title?: string;
  variant?: 'ivory' | 'blush';
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  eyebrow,
  label,
  title,
  variant = 'ivory',
  children,
  className = '',
}: SectionShellProps) {
  const bgClass = variant === 'blush' ? 'bg-[#6D3147]' : 'bg-[#5B273A]';

  return (
    <section
      id={id}
      className={`relative overflow-hidden py-12 sm:py-16 px-5 sm:px-8 ${bgClass} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto max-w-4xl"
      >
        {(eyebrow || label || title) && (
          <header className="mb-7 sm:mb-9 text-center">
            {(eyebrow || label) && (
              <div className="mb-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#F7C6D4]">
                {eyebrow && <span className="whitespace-nowrap">{eyebrow}</span>}
                {eyebrow && label && (
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#F7C6D4]/70" />
                )}
                {label && <span className="whitespace-nowrap">{label}</span>}
              </div>
            )}
            {title && (
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.5rem] font-medium leading-[1.2] text-[#FFF9FB]">
                {title}
              </h2>
            )}
            <div className="mx-auto mt-3.5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#F7C6D4]/45" />
              <span className="text-xs drop-shadow-[0_0_8px_rgba(255,249,251,0.65)]">🤍</span>
              <span className="h-px w-10 bg-[#F7C6D4]/45" />
            </div>
          </header>
        )}

        {children}
      </motion.div>
    </section>
  );
}
