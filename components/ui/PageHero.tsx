import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 lg:pb-24 lg:pt-14">
      <svg aria-hidden viewBox="0 0 800 800" className="pointer-events-none absolute -right-60 -top-72 size-[52rem] text-forest/[0.07]">
        <circle cx="400" cy="400" r="399" fill="none" stroke="currentColor" />
        <circle cx="400" cy="400" r="300" fill="none" stroke="currentColor" />
      </svg>
      <div className="container-x relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-muted">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden className="size-3.5 opacity-50" />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-forest">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-forest">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={`mt-12 grid gap-12 ${aside ? "lg:grid-cols-12 lg:items-end" : ""}`}>
          <Reveal className={aside ? "lg:col-span-7" : "max-w-4xl"}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-6 text-[2.9rem] leading-[1] text-forest sm:text-6xl lg:text-[5.2rem]">{title}</h1>
            {intro && <div className="mt-7 max-w-2xl text-[1.08rem] leading-relaxed text-muted">{intro}</div>}
            {children && <div className="mt-9 flex flex-wrap items-center gap-4">{children}</div>}
          </Reveal>
          {aside && (
            <Reveal delay={0.1} className="lg:col-span-5">
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
