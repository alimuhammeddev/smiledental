import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "outline-light" | "light" | "link" | "link-light";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full text-[0.92rem] font-semibold tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-soft)] focus-visible:outline-offset-4 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory px-6 py-3.5 hover:bg-forest-700",
  gold: "bg-champagne text-forest-950 px-6 py-3.5 hover:bg-champagne-200",
  outline: "border border-forest/25 text-forest px-6 py-3.5 hover:border-forest hover:bg-forest hover:text-ivory",
  "outline-light": "border border-ivory/30 text-ivory px-6 py-3.5 hover:border-ivory hover:bg-ivory hover:text-forest",
  light: "bg-ivory text-forest px-6 py-3.5 hover:bg-white",
  link: "text-forest underline-offset-[6px] decoration-champagne decoration-1 hover:underline px-0 py-1",
  "link-light": "text-ivory underline-offset-[6px] decoration-champagne decoration-1 hover:underline px-0 py-1",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform duration-300 ease-[var(--ease-soft)] group-hover/btn:translate-x-1"
    />
  );
}

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  icon?: ReactNode;
};

export function ButtonLink({ variant = "primary", className, arrow, icon, children, ...props }: LinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {icon}
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

type AnchorProps = ComponentProps<"a"> & { variant?: Variant; arrow?: boolean; icon?: ReactNode };

/** For tel:, mailto: and external links. */
export function ButtonAnchor({ variant = "primary", className = "", arrow, icon, children, ...props }: AnchorProps) {
  return (
    <a className={buttonClasses(variant, className)} {...props}>
      {icon}
      <span>{children}</span>
      {arrow && <Arrow />}
    </a>
  );
}
