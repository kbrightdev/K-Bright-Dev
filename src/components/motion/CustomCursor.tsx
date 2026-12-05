import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { EASE_CINEMATIC } from './MotionPrimitives';

type CursorMode = 'default' | 'label' | 'text';

interface ResolvedCursorState {
  mode: CursorMode;
  label: string;
  targetEl: HTMLElement | null;
}

const INTERACTIVE_SELECTOR = [
  '[data-cursor-text]',
  'a[href]',
  'button:not(:disabled)',
  '[role="button"]:not([aria-disabled="true"])',
  'input:not([type="hidden"]):not(:disabled)',
  'textarea:not(:disabled)',
  'select:not(:disabled)',
  'summary',
].join(', ');

const SOCIAL_HOSTS = [
  'github.com',
  'linkedin.com',
  'x.com',
  'twitter.com',
  'instagram.com',
  'dribbble.com',
  'behance.net',
  'youtube.com',
  'facebook.com',
];

function inferLabelFromElement(el: HTMLElement): { mode: CursorMode; label: string } {
  // 1. Explicit data attribute on the target or nearest annotated ancestor
  const explicitAttr = el.getAttribute('data-cursor-text')?.trim();
  if (explicitAttr) {
    return { mode: 'label', label: explicitAttr };
  }

  const tagName = el.tagName.toLowerCase();

  // 2. Form inputs & editable controls
  if (tagName === 'textarea') {
    return { mode: 'text', label: '' };
  }
  if (tagName === 'input') {
    const type = (el.getAttribute('type') || 'text').toLowerCase();
    if (['submit', 'button', 'reset'].includes(type)) {
      return { mode: 'label', label: 'Submit' };
    }
    if (['checkbox', 'radio'].includes(type)) {
      return { mode: 'label', label: 'Toggle' };
    }
    return { mode: 'text', label: '' };
  }
  if (tagName === 'select') {
    return { mode: 'label', label: 'Select' };
  }

  // 3. Collect semantic text signals from element
  const rawText = (
    el.getAttribute('aria-label') ||
    el.getAttribute('title') ||
    el.textContent ||
    ''
  )
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

  const href = (el.getAttribute('href') || '').trim().toLowerCase();

  // 4. Video / media triggers
  if (rawText.includes('play') || rawText.includes('video') || rawText.includes('reel')) {
    return { mode: 'label', label: 'Play' };
  }

  // 5. Downloads & CV links
  if (
    el.hasAttribute('download') ||
    rawText.includes('download') ||
    rawText.includes('resume') ||
    rawText.includes('cv') ||
    href.endsWith('.pdf')
  ) {
    return { mode: 'label', label: 'Download' };
  }

  // 6. Anchor destination / route intelligence
  if (tagName === 'a' && href) {
    if (href.startsWith('mailto:')) {
      return { mode: 'label', label: 'Email' };
    }
    if (href.startsWith('tel:')) {
      return { mode: 'label', label: 'Call' };
    }

    const isExternal =
      el.getAttribute('target') === '_blank' ||
      ((href.startsWith('http://') || href.startsWith('https://')) &&
        typeof window !== 'undefined' &&
        !href.startsWith(window.location.origin.toLowerCase()));

    if (isExternal) {
      const isSocial = SOCIAL_HOSTS.some((host) => href.includes(host));
      return { mode: 'label', label: isSocial ? 'Visit' : 'Open' };
    }

    if (href === '/' && (rawText.includes('k bright') || rawText === 'home')) {
      return { mode: 'label', label: 'Home' };
    }
    if (href.includes('#about') || href.includes('/about')) {
      return { mode: 'label', label: 'Bio' };
    }
    if (href === '#projects' || href === '/projects/' || rawText.includes('all projects')) {
      return { mode: 'label', label: 'Projects' };
    }
    if (href.startsWith('/projects/')) {
      return { mode: 'label', label: 'Details' };
    }
    if (href.includes('#services') || href.includes('/services/')) {
      return { mode: 'label', label: 'Services' };
    }
    if (href.includes('#pricing') || rawText.includes('pricing')) {
      return { mode: 'label', label: 'Pricing' };
    }
    if (href.includes('#faq') || rawText === 'faq') {
      return { mode: 'label', label: 'FAQ' };
    }
    if (href.includes('#contact') || href.includes('/contact')) {
      return { mode: 'label', label: 'Contact' };
    }
  }

  // 7. Action keywords from button/link copy
  if (rawText.includes('copied')) return { mode: 'label', label: 'Copied' };
  if (rawText.includes('copy')) return { mode: 'label', label: 'Copy' };
  if (rawText.includes('inspect') || rawText.includes('preview')) {
    return { mode: 'label', label: 'View' };
  }
  if (rawText.includes('view project') || rawText.includes('view work')) {
    return { mode: 'label', label: 'View' };
  }
  if (
    rawText.includes('view details') ||
    rawText.includes('case details') ||
    rawText.includes('case study') ||
    rawText.includes('service details')
  ) {
    return { mode: 'label', label: 'Details' };
  }
  if (rawText.includes('read') || rawText.includes('explore')) {
    return { mode: 'label', label: 'Explore' };
  }
  if (rawText.includes('close') || rawText.includes('dismiss')) {
    return { mode: 'label', label: 'Close' };
  }
  if (rawText.includes('back to top') || rawText === 'top') {
    return { mode: 'label', label: 'Top' };
  }
  if (rawText.includes('send')) {
    return { mode: 'label', label: 'Send' };
  }
  if (
    rawText.includes('contact') ||
    rawText.includes('inquire') ||
    rawText.includes('discuss') ||
    rawText.includes('build similar') ||
    rawText.includes('request')
  ) {
    return { mode: 'label', label: 'Contact' };
  }
  if (rawText.includes('start a project') || rawText.includes('start')) {
    return { mode: 'label', label: 'Start' };
  }
  if (rawText.includes('select')) {
    return { mode: 'label', label: 'Select' };
  }

  // Accordion state awareness
  const ariaExpanded = el.getAttribute('aria-expanded');
  if (ariaExpanded === 'true') return { mode: 'label', label: 'Collapse' };
  if (ariaExpanded === 'false') return { mode: 'label', label: 'Expand' };

  return { mode: 'label', label: tagName === 'a' ? 'Open' : 'Select' };
}

function resolveCursorState(target: EventTarget | null): ResolvedCursorState {
  if (!(target instanceof Element)) {
    return { mode: 'default', label: '', targetEl: null };
  }

  const interactive = target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
  if (!interactive) {
    return { mode: 'default', label: '', targetEl: null };
  }

  const inferred = inferLabelFromElement(interactive);
  return {
    mode: inferred.mode,
    label: inferred.label,
    targetEl: interactive,
  };
}

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [cursorState, setCursorState] = useState<{ mode: CursorMode; label: string }>({
    mode: 'default',
    label: '',
  });

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);

  const springX = useSpring(rawX, { stiffness: 580, damping: 38, mass: 0.3 });
  const springY = useSpring(rawY, { stiffness: 580, damping: 38, mass: 0.3 });

  const lastPointerPos = useRef<{ x: number; y: number }>({ x: -120, y: -120 });
  const visibleRef = useRef<boolean>(false);
  const activeTargetRef = useRef<HTMLElement | null>(null);
  const lastStateKeyRef = useRef<string>('default:');
  const rafScrollRef = useRef<number | null>(null);

  // Detect fine-pointer desktop capability & reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncCapability = () => {
      setEnabled(mq.matches && !prefersReduced);
    };

    syncCapability();
    mq.addEventListener('change', syncCapability);
    return () => mq.removeEventListener('change', syncCapability);
  }, [prefersReduced]);

  // Toggle html.has-custom-cursor only when active & visible
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (enabled && visible) {
      document.documentElement.classList.add('has-custom-cursor');
    } else {
      document.documentElement.classList.remove('has-custom-cursor');
    }
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled, visible]);

  // Delegated pointer & scroll tracking
  useEffect(() => {
    if (!enabled) return;

    const setCursorVisible = (next: boolean) => {
      if (visibleRef.current !== next) {
        visibleRef.current = next;
        setVisible(next);
      }
    };

    const applyResolvedState = (resolved: ResolvedCursorState) => {
      activeTargetRef.current = resolved.targetEl;
      const key = `${resolved.mode}:${resolved.label}`;
      if (key !== lastStateKeyRef.current) {
        lastStateKeyRef.current = key;
        setCursorState({ mode: resolved.mode, label: resolved.label });
      }
    };

    const updateCoordinates = (clientX: number, clientY: number, targetEl: HTMLElement | null) => {
      let targetX = clientX;
      let targetY = clientY;

      // Subtle magnetic pull on compact interactive elements (capped <= 3.5px so clicking stays 100% accurate)
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.width <= 260 && rect.height <= 76) {
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          targetX += Math.max(-3.5, Math.min(3.5, (centerX - clientX) * 0.08));
          targetY += Math.max(-3.5, Math.min(3.5, (centerY - clientY) * 0.08));
        }
      }

      rawX.set(targetX);
      rawY.set(targetY);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        setCursorVisible(false);
        return;
      }

      lastPointerPos.current = { x: event.clientX, y: event.clientY };
      setCursorVisible(true);

      const resolved = resolveCursorState(event.target);
      applyResolvedState(resolved);
      updateCoordinates(event.clientX, event.clientY, resolved.targetEl);
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const resolved = resolveCursorState(event.target);
      applyResolvedState(resolved);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        setCursorVisible(false);
        return;
      }
      setPressed(true);
    };

    const handlePointerUp = () => {
      setPressed(false);
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
      setPressed(false);
      activeTargetRef.current = null;
      lastStateKeyRef.current = 'default:';
      setCursorState({ mode: 'default', label: '' });
    };

    // Re-resolve hovered element after DOM updates (e.g. FAQ expand/collapse, route switches, copy)
    const handleClickRefresh = (event: MouseEvent) => {
      window.requestAnimationFrame(() => {
        if (!visibleRef.current) return;
        const target =
          document.elementFromPoint(lastPointerPos.current.x, lastPointerPos.current.y) ||
          event.target;
        const resolved = resolveCursorState(target);
        applyResolvedState(resolved);
      });
    };

    const handleScroll = () => {
      if (rafScrollRef.current !== null) return;
      rafScrollRef.current = window.requestAnimationFrame(() => {
        rafScrollRef.current = null;
        if (!visibleRef.current) return;
        const el = document.elementFromPoint(lastPointerPos.current.x, lastPointerPos.current.y);
        const resolved = resolveCursorState(el);
        applyResolvedState(resolved);
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('click', handleClickRefresh, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('blur', handleMouseLeave);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafScrollRef.current !== null) {
        window.cancelAnimationFrame(rafScrollRef.current);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('click', handleClickRefresh);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('blur', handleMouseLeave);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isLabel = cursorState.mode === 'label' && cursorState.label.length > 0;
  const isText = cursorState.mode === 'text';

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.9 : 1,
      }}
      transition={{ duration: 0.16, ease: EASE_CINEMATIC }}
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none will-change-transform"
    >
      <div className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        {isText ? (
          <motion.div
            key="cursor-text-caret"
            initial={{ scaleY: 0.6, opacity: 0.6 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.16, ease: EASE_CINEMATIC }}
            className="w-[2px] h-5 rounded-full bg-dusty-blush shadow-[0_0_12px_rgba(116,1,23,0.75)]"
          />
        ) : isLabel ? (
          <motion.div
            layout
            initial={{ scale: 0.72, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.22, ease: EASE_CINEMATIC }}
            className="flex items-center justify-center min-w-[64px] h-[34px] px-3.5 rounded-full bg-wine-red/95 border border-dusty-blush/55 backdrop-blur-md shadow-[0_12px_28px_-6px_rgba(116,1,23,0.75),0_0_0_1px_rgba(62,0,9,0.4)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={cursorState.label}
                initial={{ opacity: 0, scale: 0.88, y: 2 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -2 }}
                transition={{ duration: 0.14, ease: EASE_CINEMATIC }}
                className="font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-warm-ivory whitespace-nowrap leading-none"
              >
                {cursorState.label}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2, ease: EASE_CINEMATIC }}
            className="relative flex items-center justify-center w-4 h-4 rounded-full bg-wine-red/90 border-[1.5px] border-dusty-blush/85 shadow-[0_0_18px_rgba(116,1,23,0.7)]"
          >
            <span className="w-1 h-1 rounded-full bg-warm-ivory" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
