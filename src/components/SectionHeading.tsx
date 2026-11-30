interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3.5 max-w-3xl ${alignmentClasses}`}>
      <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#60A5FA]">
        <span className="font-mono tabular-nums text-[#8CA0C9]">{index}</span>
        <span aria-hidden="true" className="w-6 h-px bg-[#2563EB]/60" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.08] text-white">
        {title}
      </h2>
      {description ? (
        <p className="text-base sm:text-[1.0625rem] leading-[1.65] text-[#9BA8C7] max-w-2xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}
