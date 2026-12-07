interface SectionHeaderProps {
  index?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  index,
  title,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      {index ? (
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          {index}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-[#0B1F3A] sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-3xl text-base leading-relaxed text-[#475569]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
