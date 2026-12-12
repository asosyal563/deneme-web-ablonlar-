import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Package } from 'lucide-react';

interface ChainSpineProps {
  children: ReactNode;
}

export function ChainSpine({ children }: ChainSpineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Sürekli dikey zincir/ray kılavuzu (Masaüstü ve tablette kesintisiz bağ) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-0 bottom-0 left-8 lg:left-12 z-10 w-px bg-slate-300/35"
      >
        <motion.div
          style={{ scaleY: shouldReduceMotion ? 1 : scaleY, originY: 0 }}
          className="w-full h-full bg-gradient-to-b from-amber-500 via-amber-400 to-amber-500"
        />
      </div>
      {children}
    </div>
  );
}

interface ChainMilestoneProps {
  index: string;
  label: string;
  dark?: boolean;
}

export function ChainMilestone({ index, label, dark = false }: ChainMilestoneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="relative flex items-center gap-3 mb-6">
      {/* Bağlantı halkası - yalnızca masaüstü dikey ray üzerinde hizalı */}
      <motion.span
        initial={shouldReduceMotion ? false : { scale: 0.8, opacity: 0.4 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={`hidden md:inline-flex items-center justify-center w-7 h-7 rounded-md font-mono text-xs font-semibold tabular-nums border transition-colors ${
          dark
            ? 'bg-slate-900 border-amber-500/60 text-amber-400'
            : 'bg-white border-amber-500/70 text-slate-900 shadow-xs'
        }`}
      >
        {index}
      </motion.span>
      <div className="flex items-center gap-2 text-xs font-medium tracking-wide">
        <span className="md:hidden font-mono text-amber-500 tabular-nums">{index}</span>
        <span className={dark ? 'text-slate-300' : 'text-slate-600'}>{label}</span>
      </div>
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({ children, className = '', delay = 0 }: RevealBlockProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({ target, suffix = '', durationMs = 1100 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      if (isInView) setValue(target);
      return;
    }
    let start: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, durationMs, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-slate-300 p-6 text-center ${className}`}
      >
        <Package className="w-8 h-8 text-amber-500 mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-200">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      loading="lazy"
      className={className}
    />
  );
}
