"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { BOOKING_HREF, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const line = (delay: number) => ({
    initial: reduce ? false : { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 1.1, delay, ease },
  });

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-8 lg:pb-28 lg:pt-12">
      {/* Decorative arcs */}
      <svg aria-hidden viewBox="0 0 900 900" className="pointer-events-none absolute -right-72 -top-40 size-[60rem] text-forest/[0.07]">
        <circle cx="450" cy="450" r="449" fill="none" stroke="currentColor" />
        <circle cx="450" cy="450" r="360" fill="none" stroke="currentColor" />
        <circle cx="450" cy="450" r="270" fill="none" stroke="currentColor" />
      </svg>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.p
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            Shipley, West Yorkshire · Since 1995
          </motion.p>

          <h1 id="hero-title" className="mt-7 text-[3.2rem] leading-[0.98] text-forest sm:text-[4.6rem] lg:text-[5.1rem] xl:text-[5.9rem]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" {...line(0.1)}>
                Confident smiles,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" {...line(0.22)}>
                <em className="font-normal text-forest-600">crafted</em> with
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="block" {...line(0.34)}>
                personal care.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-[1.08rem] leading-relaxed text-muted"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
          >
            From bespoke handcrafted dentures to implants, cosmetic and family dentistry, our experienced team of dentists, Clinical
            Dental Technicians and hygienists provides a complete dental suite in the heart of Shipley.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
          >
            <ButtonLink href={BOOKING_HREF} arrow>
              Book an Appointment
            </ButtonLink>
            <ButtonLink href="/treatments" variant="outline">
              Explore Our Treatments
            </ButtonLink>
          </motion.div>

          <motion.a
            href={site.rating.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-12 inline-flex items-center gap-4"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <span className="flex -space-x-3" aria-hidden>
              {["nick-peacock.png", "amanda-benson.png", "nik-stoy.png"].map((f) => (
                <span key={f} className="relative size-11 overflow-hidden rounded-full border-2 border-ivory">
                  <Image src={`/images/team/${f}`} alt="" fill sizes="44px" className="object-cover" />
                </span>
              ))}
            </span>
            <span className="text-sm leading-tight">
              <span className="flex items-center gap-1 text-gold-ink" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </span>
              <span className="mt-1 block text-muted">
                <strong className="text-forest">{site.rating.value}</strong> from {site.rating.count} Google reviews
                <ArrowUpRight className="ml-0.5 inline size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </span>
          </motion.a>
        </div>

        {/* Composition */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] lg:ml-auto lg:mr-0">
            <motion.div
              className="absolute inset-y-0 right-0 w-[82%] overflow-hidden rounded-t-full rounded-b-[2rem] bg-[#9a9a9a]"
              initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.4, delay: 0.15, ease }}
            >
              <motion.div style={{ y: imgY }} className="absolute -inset-y-10 inset-x-0">
                <Image
                  src="/images/team/rose-marie-earnden.png"
                  alt="Dr Rose-Marie Earnden, Dental Surgeon at Smile on the Square, smiling"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 85vw"
                  className="object-cover object-[50%_30%]"
                />
              </motion.div>
            </motion.div>

            {/* Thin champagne arch outline */}
            <motion.svg
              aria-hidden
              viewBox="0 0 100 125"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -right-3 -top-3 h-[calc(100%+1.5rem)] w-[calc(82%+1.5rem)] text-champagne"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 1 }}
            >
              <path d="M0.5 125 V50 A49.5 49.5 0 0 1 99.5 50 V125" fill="none" stroke="currentColor" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
            </motion.svg>

            {/* Real result card */}
            <motion.div style={{ y: cardY }} className="absolute bottom-10 left-0 w-[46%] min-w-[11rem]">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9, ease }}
              >
                <Link href="/smile-gallery" className="group block rounded-[1.4rem] bg-ivory-50 p-2.5 shadow-[0_30px_60px_-35px_rgba(15,31,26,0.45)]">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[1rem]">
                    <Image
                      src="/images/cases/case-braces-after.webp"
                      alt="A real Smile on the Square patient's smile after braces and whitening"
                      fill
                      sizes="240px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-ink">Real result</span>
                      <span className="block font-display text-lg leading-tight text-forest">Smile gallery</span>
                    </span>
                    <ArrowUpRight className="size-4 text-forest transition-transform group-hover:rotate-45" aria-hidden />
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Credential chip */}
            <motion.div
              className="absolute right-4 top-[18%] hidden rounded-2xl bg-forest px-5 py-4 text-ivory sm:block lg:-right-6"
              initial={reduce ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.1, ease }}
            >
              <p className="font-display text-3xl leading-none">1995</p>
              <p className="mt-1.5 max-w-[9rem] text-[0.72rem] leading-snug text-ivory/70">Caring for Shipley smiles for three decades</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
