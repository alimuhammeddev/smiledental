import Link from "next/link";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <path
        d="M13 27.5c3.2 4.6 7 6.9 11 6.9s7.8-2.3 11-6.9"
        fill="none"
        stroke="var(--color-champagne)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <text
        x="24"
        y="25.5"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="21"
        fontStyle="italic"
        fill="currentColor"
      >
        S
      </text>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const color = tone === "light" ? "text-ivory" : "text-forest";
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${color} ${className}`} aria-label="Smile on the Square, home">
      <Monogram className="size-10 shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="font-display text-[1.45rem] font-medium tracking-tight">
          Smile <em className="font-normal">on the</em> Square
        </span>
        <span className={`mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.24em] ${tone === "light" ? "text-champagne-200" : "text-gold-ink"}`}>
          Your complete dental suite
        </span>
      </span>
    </Link>
  );
}
