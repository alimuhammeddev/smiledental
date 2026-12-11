import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import { BOOKING_HREF } from "@/lib/site";
import { treatmentCategories } from "@/lib/treatments";

export const metadata = pageMetadata({
  title: "Our Treatments",
  description:
    "Dental treatments at Smile on the Square in Shipley: bespoke dentures and repairs, general and family dentistry, cosmetic dentistry including Invisalign, and dental implants.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our treatments"
        title={
          <>
            Everything your smile needs, <em className="text-forest-600">under one roof</em>
          </>
        }
        intro={
          <p>
            From routine check-ups to bespoke handcrafted dentures and dental implants, our dentists, Clinical Dental Technicians and
            hygienist work together to plan care around you.
          </p>
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments" }]}
      >
        <ButtonLink href={BOOKING_HREF} arrow>
          Book a consultation
        </ButtonLink>
        <ButtonLink href="/our-fees" variant="outline">
          View our fees
        </ButtonLink>
      </PageHero>

      <section aria-label="Treatment categories" className="pb-24 lg:pb-36">
        <div className="container-x space-y-24 lg:space-y-36">
          {treatmentCategories.map((c, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={c.slug} aria-labelledby={`cat-${c.slug}`} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <ImageReveal className={`relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#929296] lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
                  <span className="absolute left-5 top-5 font-display text-6xl italic leading-none text-ivory/90 drop-shadow-sm">0{i + 1}</span>
                </ImageReveal>
                <Reveal className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <p className="eyebrow">{c.kicker}</p>
                  <h2 id={`cat-${c.slug}`} className="mt-5 text-[2.6rem] leading-[1.04] text-forest sm:text-5xl">
                    {c.name}
                  </h2>
                  <p className="mt-5 leading-relaxed text-muted">{c.teaser}</p>
                  <ul className="mt-8 grid grid-cols-1 border-t border-forest/15 sm:grid-cols-2 sm:gap-x-6">
                    {c.items.map((it) => (
                      <li key={it.name} className="border-b border-forest/15 py-3 text-[0.95rem] text-forest">
                        {it.name}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/treatments/${c.slug}`}
                    className="group mt-9 inline-flex items-center gap-4 font-semibold text-forest"
                  >
                    Explore {c.name.toLowerCase()}
                    <span className="grid size-11 place-items-center rounded-full bg-forest text-ivory transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
