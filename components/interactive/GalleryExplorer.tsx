"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { BeforeAfter } from "./BeforeAfter";
import type { GalleryCase } from "@/lib/content";

const filters = ["All", "Dentures", "Cosmetic", "Restorative"] as const;

export function GalleryExplorer({ cases }: { cases: GalleryCase[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const visible = filter === "All" ? cases : cases.filter((c) => c.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter cases by treatment" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? cases.length : cases.filter((c) => c.category === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                filter === f ? "border-forest bg-forest text-ivory" : "border-forest/20 text-forest hover:border-forest"
              }`}
            >
              {f} <span className="ml-1 opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((c) => (
            <motion.li
              layout
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <article>
                <div className="relative overflow-hidden rounded-2xl">
                  <BeforeAfter
                    before={c.before}
                    after={c.after}
                    alt={c.title}
                    width={c.width}
                    height={c.height}
                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">{c.treatments.join(" · ")}</p>
                    <h3 className="mt-2 text-2xl leading-tight text-forest">{c.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive(cases.indexOf(c))}
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-ivory"
                    aria-label={`View case in detail: ${c.title}`}
                  >
                    <Expand className="size-4" />
                  </button>
                </div>
                <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">{c.description}</p>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox cases={cases} index={active} onClose={() => setActive(null)} onChange={setActive} />
    </div>
  );
}

function Lightbox({
  cases,
  index,
  onClose,
  onChange,
}: {
  cases: GalleryCase[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [view, setView] = useState<"compare" | "side">("compare");
  const open = index !== null;
  const c = open ? cases[index] : null;

  const step = useCallback(
    (d: number) => index !== null && onChange((index + d + cases.length) % cases.length),
    [index, cases.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const returnFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && !(e.target instanceof HTMLInputElement)) step(1);
      if (e.key === "ArrowLeft" && !(e.target instanceof HTMLInputElement)) step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      returnFocus?.focus();
    };
  }, [open, onClose, step]);

  return (
    <AnimatePresence>
      {c && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[80] flex flex-col bg-forest-950 text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container-x flex items-center justify-between py-5">
            <p className="text-sm text-ivory/60">
              Case {index! + 1} of {cases.length}
            </p>
            <div className="flex items-center gap-2">
              <div role="group" aria-label="View mode" className="hidden rounded-full border border-ivory/20 p-1 sm:flex">
                {(["compare", "side"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold ${view === v ? "bg-ivory text-forest" : "text-ivory/70"}`}
                  >
                    {v === "compare" ? "Slider" : "Side by side"}
                  </button>
                ))}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="grid size-11 place-items-center rounded-full border border-ivory/20 hover:bg-ivory hover:text-forest"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div className="container-x grid flex-1 items-center gap-10 overflow-y-auto pb-10 lg:grid-cols-12">
            <motion.div key={c.id + view} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-8">
              {view === "compare" ? (
                <BeforeAfter
                  before={c.before}
                  after={c.after}
                  alt={c.title}
                  width={c.width}
                  height={c.height}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="rounded-2xl"
                />
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {(["before", "after"] as const).map((k) => (
                    <figure key={k} className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: `${c.width} / ${c.height}` }}>
                      <Image src={c[k]} alt={`${k === "before" ? "Before" : "After"}: ${c.title}`} fill sizes="40vw" className="object-cover" />
                      <figcaption className="absolute left-3 top-3 rounded-full bg-forest-950/70 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em]">
                        {k}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </motion.div>
            <div className="lg:col-span-4">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-champagne-200">{c.treatments.join(" · ")}</p>
              <h2 id="lightbox-title" className="mt-3 text-4xl leading-tight">
                {c.title}
              </h2>
              <p className="mt-5 leading-relaxed text-ivory/75">{c.description}</p>
              <p className="mt-6 text-xs text-ivory/45">Results shown are individual cases. Outcomes vary from patient to patient.</p>
              <div className="mt-8 flex gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous case"
                  className="grid size-12 place-items-center rounded-full border border-ivory/25 hover:bg-ivory hover:text-forest"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next case"
                  className="grid size-12 place-items-center rounded-full border border-ivory/25 hover:bg-ivory hover:text-forest"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
