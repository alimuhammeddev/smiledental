"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import type { Testimonial } from "@/lib/content";
import { site } from "@/lib/site";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + items.length) % items.length);
  };
  const t = items[i];

  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="eyebrow eyebrow-light">Patient stories</p>
        <h2 id="reviews-title" className="mt-5 text-[2.5rem] leading-[1.04] text-ivory sm:text-5xl">
          Kind words from <em>our patients</em>
        </h2>
        <a
          href={site.rating.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 block rounded-2xl border border-ivory/15 p-6 transition-colors hover:border-champagne/60"
        >
          <div className="flex items-end gap-4">
            <span className="font-display text-7xl leading-none text-ivory">{site.rating.value}</span>
            <div className="pb-1.5">
              <span className="flex text-champagne" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-current" aria-hidden />
                ))}
              </span>
              <span className="mt-1.5 block text-sm text-ivory/70">Based on {site.rating.count} Google reviews</span>
            </div>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-champagne-200">
            Read all reviews on Google <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </a>
      </div>

      <div className="relative lg:col-span-8 lg:pl-10">
        <span aria-hidden className="pointer-events-none absolute -top-10 left-0 font-display text-[12rem] leading-none text-champagne/25 lg:left-6">
          “
        </span>
        <div aria-live="polite" className="relative min-h-[18rem] sm:min-h-[15rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="pt-10"
            >
              <blockquote className="font-display text-[1.75rem] leading-[1.3] text-ivory sm:text-[2.3rem]">
                {t.text}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-champagne/20 font-display text-xl text-champagne-200" aria-hidden>
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-ivory">{t.name}</span>
                  <span className="text-sm text-ivory/55">Google review · {t.date}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-ivory/15 pt-6">
          <div className="flex gap-2" role="tablist" aria-label="Choose a review">
            {items.map((r, k) => (
              <button
                key={r.name}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`Review from ${r.name}`}
                onClick={() => {
                  setDir(k > i ? 1 : -1);
                  setI(k);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-champagne" : "w-4 bg-ivory/25 hover:bg-ivory/50"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="grid size-12 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-ivory hover:text-forest"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="grid size-12 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:bg-ivory hover:text-forest"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
