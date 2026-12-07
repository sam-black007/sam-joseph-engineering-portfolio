interface DomainBadgeProps {
  label: string;
  tone?: "neutral" | "teal" | "navy" | "caution";
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<DomainBadgeProps["tone"]>, string> = {
  neutral: "border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]",
  teal: "border-[#0F766E]/30 bg-[#F0FDFA] text-[#115E59]",
  navy: "border-[#0B1F3A]/20 bg-[#0B1F3A] text-[#FFFFFF]",
  caution: "border-[#B45309]/30 bg-[#FFFBEB] text-[#92400E]",
};

export function DomainBadge({
  label,
  tone = "neutral",
  className = "",
}: DomainBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono-tech text-[11px] font-medium tracking-tight ${TONE_CLASSES[tone]} ${className}`}
    >
      {label}
    </span>
  );
}
