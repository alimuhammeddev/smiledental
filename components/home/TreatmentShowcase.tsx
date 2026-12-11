"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { TreatmentCategory } from "@/lib/treatments";

export function TreatmentShowcase({ categories }: { categories: TreatmentCategory[] }) {
  const [active, setActive] = useState(0);
  const c = categories[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <ul role="tablist" aria-label="Treatment categories" aria-orientation="vertical" className="border-t border-forest/15">
          {categories.map((cat, i) => {
            const selected = i === active;
            return (
              <li key={cat.slug} className="border-b border-forest/15">
                <button
                  type="button"
                  role="tab"
                  id={`tab-${cat.slug}`}
                  aria-selected={selected}
                  aria-controls={`panel-${cat.slug}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      const next = (i + (e.key === "ArrowDown" ? 1 : -1) + categories.length) % categories.length;
                      setActive(next);
                      document.getElementById(`tab-${categories[next].slug}`)?.focus();
                    }
                  }}
                  className="group flex w-full items-center gap-5 py-6 text-left"
                >
                  <span className={`text-xs font-semibold tracking-[0.2em] transition-colors ${selected ? "text-gold-ink" : "text-forest/35"}`}>
                    0{i + 1}
                  </span>
                  <span
                    className={`flex-1 font-display text-[2.1rem] leading-none transition-all duration-500 sm:text-[2.6rem] ${
                      selected ? "translate-x-1 text-forest" : "text-forest/40 group-hover:text-forest/70"
                    }`}
                  >
                    {cat.name}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className={`size-5 transition-all duration-500 ${selected ? "translate-x-0 text-forest opacity-100" : "-translate-x-2 opacity-0"}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <Link
          href="/treatments"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-champagne underline-offset-[6px]"
        >
          See every treatment we offer <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="relative lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={c.slug}
            id={`panel-${c.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${c.slug}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 sm:grid-cols-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand sm:col-span-3">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 35vw, 90vw" className="object-cover" />
              </motion.div>
              <span className="absolute bottom-4 left-4 rounded-full bg-ivory/95 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                {c.kicker}
              </span>
            </div>
            <div className="flex flex-col sm:col-span-2">
              <h3 className="text-[2rem] leading-tight text-forest">{c.headline}</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{c.teaser}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.items.slice(0, 6).map((it) => (
                  <li key={it.name} className="rounded-full border border-forest/15 px-3 py-1.5 text-[0.78rem] text-forest">
                    {it.name}
                  </li>
                ))}
              </ul>
              <Link
                href={`/treatments/${c.slug}`}
                className="group mt-auto inline-flex items-center justify-between gap-3 border-b border-forest/20 pb-3 pt-8 font-semibold text-forest"
              >
                Explore {c.name.toLowerCase()}
                <span className="grid size-10 place-items-center rounded-full bg-forest text-ivory transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
