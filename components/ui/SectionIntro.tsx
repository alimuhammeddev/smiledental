import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
  as?: "h1" | "h2";
};

export function SectionIntro({ eyebrow, title, children, align = "left", tone = "dark", id, className = "", as = "h2" }: Props) {
  const H = as;
  const centered = align === "center";
  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${tone === "light" ? "eyebrow-light" : ""} ${centered ? "justify-center" : ""}`}>{eyebrow}</p>
      )}
      <H
        id={id}
        className={`mt-5 text-[2.5rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] ${tone === "light" ? "text-ivory" : "text-forest"}`}
      >
        {title}
      </H>
      {children && (
        <div
          className={`mt-6 text-[1.05rem] leading-relaxed ${tone === "light" ? "text-ivory/75" : "text-muted"} ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {children}
        </div>
      )}
    </Reveal>
  );
}
