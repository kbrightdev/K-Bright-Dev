import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export function useFinePointer(): boolean {
  const prefersReduced = useReducedMotion();
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced) {
      setIsFine(false);
      return;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [prefersReduced]);

  return isFine && !prefersReduced;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-wine-red via-dusty-blush to-soft-rose pointer-events-none"
    />
  );
}

interface KineticSegment {
  text: string;
  accent?: boolean;
}

interface KineticHeadlineProps {
  segments: KineticSegment[];
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function KineticHeadline({
  segments,
  as = 'h1',
  id,
  className = '',
  immediate = false,
  delay = 0,
}: KineticHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const fullText = segments.map((s) => s.text).join('');

  if (prefersReduced) {
    const Tag = as;
    return (
      <Tag id={id} className={className}>
        {segments.map((seg, i) =>
          seg.accent ? (
            <span key={i} className="text-dusty-blush">
              {seg.text}
            </span>
          ) : (
            <span key={i}>{seg.text}</span>
          )
        )}
      </Tag>
    );
  }

  let wordCounter = 0;
  const wordTokens = segments.flatMap((seg) =>
    seg.text.split(/(\s+)/).map((token) => ({
      token,
      accent: Boolean(seg.accent),
    }))
  );

  const Tag = as;

  return (
    <Tag id={id} aria-label={fullText} className={className}>
      {wordTokens.map((item, idx) => {
        if (/^\s+$/.test(item.token) || item.token === '') {
          return <span key={`ws-${idx}`}>{item.token}</span>;
        }
        const currentWordIndex = wordCounter++;
        const wordDelay = delay + Math.min(currentWordIndex, 14) * 0.036;

        return (
          <span
            key={`w-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.04em] -mb-[0.04em]"
          >
            <motion.span
              className={`inline-block ${item.accent ? 'text-dusty-blush' : ''}`}
              initial={{ y: '108%', opacity: 0 }}
              {...(immediate
                ? { animate: { y: '0%', opacity: 1 } }
                : {
                    whileInView: { y: '0%', opacity: 1 },
                    viewport: { once: true, amount: 0.2 },
                  })}
              transition={{
                duration: 0.56,
                delay: wordDelay,
                ease: EASE_CINEMATIC,
              }}
            >
              {item.token}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

interface MaskedRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function MaskedReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: MaskedRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 0.2 },
            })}
        transition={{ duration: 0.55, delay, ease: EASE_CINEMATIC }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
  immediate = false,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset, scale: 0.988 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0, scale: 1 } }
        : {
            whileInView: { opacity: 1, y: 0, scale: 1 },
            viewport: { once: true, amount: 0.14 },
          })}
      transition={{ duration: 0.52, delay, ease: EASE_CINEMATIC }}
    >
      {children}
    </motion.div>
  );
}

interface MagneticWrapperProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = '',
  strength = 0.24,
}: MagneticWrapperProps) {
  const isFine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.5 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isFine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-9, Math.min(9, dx * strength)));
    y.set(Math.max(-7, Math.min(7, dy * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={isFine ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TiltSpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltMax?: number;
}

export function TiltSpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(116, 1, 23, 0.22)',
  tiltMax = 3.2,
}: TiltSpotlightCardProps) {
  const isFine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isFine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    mouseX.set(localX);
    mouseY.set(localY);

    const px = localX / rect.width - 0.5;
    const py = localY / rect.height - 0.5;
    rotateXRaw.set(-py * tiltMax * 2);
    rotateYRaw.set(px * tiltMax * 2);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <div style={isFine ? { perspective: 1000 } : undefined} className="h-full">
      <motion.div
        ref={ref}
        onMouseEnter={() => isFine && setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          isFine
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className={`relative h-full ${className}`}
      >
        {isFine ? (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-0"
          />
        ) : null}
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </motion.div>
    </div>
  );
}

interface ScrollZoomFrameProps {
  children: ReactNode;
  className?: string;
}

export function ScrollZoomFrame({ children, className = '' }: ScrollZoomFrameProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(smoothProgress, [0, 1], [0.7, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
