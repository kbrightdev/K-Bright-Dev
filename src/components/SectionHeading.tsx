import { KineticHeadline, RevealBlock } from './motion/MotionPrimitives';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
}: SectionHeadingProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  const isLight = tone === 'light';

  return (
    <div className={`flex flex-col gap-3.5 max-w-3xl ${alignmentClasses}`}>
      <p
        className={`text-xs font-semibold tracking-[0.16em] uppercase ${
          isLight ? 'text-wine-red' : 'text-dusty-blush'
        }`}
      >
        {eyebrow}
      </p>

      {/* Montserrat ExtraBold 800 — 30px (1.875rem) for major section headings */}
      <KineticHeadline
        as="h2"
        segments={[{ text: title }]}
        className={`font-sans font-extrabold text-[1.625rem] sm:text-[1.875rem] tracking-[-0.02em] leading-[1.2] ${
          isLight ? 'text-near-black' : 'text-warm-ivory'
        }`}
      />

      {description ? (
        <RevealBlock delay={0.1} yOffset={12}>
          <p
            className={`text-base font-normal leading-[1.68] max-w-2xl ${
              isLight ? 'text-muted-rose' : 'text-secondary-light'
            }`}
          >
            {description}
          </p>
        </RevealBlock>
      ) : null}
    </div>
  );
}
