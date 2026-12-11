"use client";

import Image from "next/image";
import { useCallback, useId, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

type Props = {
  before: string;
  after: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

/**
 * Drag, tap or use the arrow keys to compare before and after.
 * The handle is a real range input, so it works with keyboards and screen readers.
 */
export function BeforeAfter({ before, after, alt, width, height, sizes = "(min-width: 1024px) 50vw, 100vw", className = "", priority }: Props) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const id = useId();

  const setFromClientX = useCallback((x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={box}
      className={`group relative cursor-ew-resize select-none overflow-hidden bg-sand ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, touchAction: "pan-y" }}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={after} alt={`After: ${alt}`} fill sizes={sizes} priority={priority} className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`Before: ${alt}`} fill sizes={sizes} priority={priority} className="object-cover" draggable={false} />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-forest-950/70 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest">
        After
      </span>

      <div className="pointer-events-none absolute inset-y-0 w-px bg-ivory" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ivory bg-forest/85 text-ivory transition-transform duration-300 group-hover:scale-110 group-has-[input:focus-visible]:ring-2 group-has-[input:focus-visible]:ring-champagne">
          <ChevronsLeftRight className="size-5" aria-hidden />
        </div>
      </div>

      <label htmlFor={id} className="sr-only">
        Compare before and after for {alt}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${Math.round(pos)}% before image shown`}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />
    </div>
  );
}
