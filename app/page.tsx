import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { TreatmentShowcase } from "@/components/home/TreatmentShowcase";
import { BeforeAfter } from "@/components/interactive/BeforeAfter";
import { FaqAccordion } from "@/components/interactive/FaqAccordion";
import { Testimonials } from "@/components/interactive/Testimonials";
import { EmergencyPanel } from "@/components/sections/EmergencyPanel";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { faqs, galleryCases, testimonials } from "@/lib/content";
import { featuredFees } from "@/lib/fees";
import { site } from "@/lib/site";
import { team } from "@/lib/team";
import { treatmentCategories } from "@/lib/treatments";

export const metadata: Metadata = {
  title: { absolute: "Smile on the Square | Dentist & Bespoke Dentures in Shipley, West Yorkshire" },
  description:
    "An established Shipley dental practice since 1995: bespoke handcrafted dentures, same-day denture repairs, dental implants, cosmetic and family dentistry. Rated 5.0 from 56 Google reviews.",
  alternates: { canonical: "/" },
};

const milestones = [
  { year: "1995", text: "Founded as Direct Dentures by Nick Peacock" },
  { year: "2011", text: "Nick earns a distinction diploma in Clinical Dental Technology at The Royal College of Surgeons" },
  { year: "2012", text: "Renamed Smile on the Square after consulting our patients" },
  { year: "2020", text: "Dr Nik Stoy joins as Principal Dentist" },
];

const reasons = [
  { title: "Three decades of experience", text: "Caring for patients in Shipley since 1995, first as Direct Dentures and now as a complete dental suite." },
  { title: "Bespoke denture solutions", text: "Dentures designed and handcrafted by Clinical Dental Technicians, from full and partial sets to implant-retained options." },
  { title: "An experienced clinical team", text: "GDC-registered dentists, Clinical Dental Technicians, a dental hygienist and a nursing team working together under one roof." },
  { title: "Care built around you", text: "Your preference is our precedence. We work collaboratively with every patient to plan the treatment that suits them." },
  { title: "Emergency denture repairs", text: "Seen the same day, with an express one-hour service and an out-of-hours number when you need it most." },
  { title: "Payment plans available", text: "Transparent fees and a Family Plan from £14.50 per month, including hygiene visits, examinations and X-rays." },
];

export default function Home() {
  const featuredCase = galleryCases.find((c) => c.id === "braces-whitening")!;
  const sideCases = ["ivostar-dentures", "composite-veneers"].map((id) => galleryCases.find((c) => c.id === id)!);

  return (
    <>
      <Hero />

      {/* Trust & reputation */}
      <section aria-label="Why patients trust us" className="border-y border-forest/10 bg-ivory-50">
        <div className="container-x grid divide-y divide-forest/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {[
            { big: "1995", label: "Established", text: "Over 30 years caring for Shipley's smiles" },
            { big: "5.0", label: "Google rating", text: `Based on ${site.rating.count} patient reviews`, href: site.rating.url },
            { big: "RCS", label: "Trained technicians", text: "Diplomas in Clinical Dental Technology, Royal College of Surgeons" },
            { big: "Bespoke", label: "Handcrafted dentures", text: "Designed and made for your mouth and your smile" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="py-9 sm:px-6 lg:px-8 lg:first:pl-0">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold-ink">{s.label}</p>
              <p className="mt-3 font-display text-[2.8rem] leading-none text-forest">{s.big}</p>
              <p className="mt-3 text-sm leading-snug text-muted">
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-champagne underline-offset-4 hover:text-forest">
                    {s.text}
                  </a>
                ) : (
                  s.text
                )}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="about-title" className="py-24 lg:py-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <ImageReveal className="relative aspect-4/5 overflow-hidden rounded-4xl bg-[#8f8f93]">
              <Image
                src="/images/team/nick-peacock.png"
                alt="Nick Peacock, founder and Clinical Dental Technician"
                fill
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="object-cover"
              />
            </ImageReveal>
            <Reveal delay={0.2} className="absolute -bottom-8 -right-4 w-56 rounded-2xl bg-forest p-6 text-ivory sm:-right-8">
              <p className="font-display text-xl italic leading-snug">“You could say that my destiny was already planned out for me!”</p>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-champagne-200">Nick Peacock, founder</p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro id="about-title" eyebrow="About Smile on the Square" title={<>A family practice, <em>thirty years</em> in the making</>}>
              <p>
                Our practice was founded in 1995 as Direct Dentures by Nick Peacock, a third-generation dental technician. Amanda Benson
                joined in 1998. In 2011 Nick received a distinction diploma in Clinical Dental Technology at The Royal College of
                Surgeons, the first in the UK to do so, and Amanda followed in 2013.
              </p>
              <p className="mt-4">
                Today, Smile on the Square has grown into a complete dental suite, with dentists, a hygienist and our denture team
                caring for patients of every age.
              </p>
            </SectionIntro>
            <Reveal delay={0.1}>
              <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-forest/10 bg-forest/10 sm:grid-cols-2">
                {milestones.map((m) => (
                  <li key={m.year} className="bg-ivory p-5">
                    <p className="font-display text-2xl text-gold-ink">{m.year}</p>
                    <p className="mt-1.5 text-sm leading-snug text-muted">{m.text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-10">
                <ButtonLink href="/about-us" variant="outline" arrow>
                  Learn more about us
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section aria-labelledby="treatments-title" className="bg-ivory-50 py-24 lg:py-36">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro id="treatments-title" eyebrow="Treatments" title={<>Complete care, <em>from check-ups to new smiles</em></>} />
            <Reveal delay={0.1} className="max-w-sm text-muted">
              Everything from routine examinations to handcrafted dentures and implants, delivered by one experienced team.
            </Reveal>
          </div>
          <TreatmentShowcase categories={treatmentCategories} />
        </div>
      </section>

      {/* Why choose */}
      <section aria-labelledby="why-title" className="grain relative overflow-hidden bg-forest py-24 text-ivory lg:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionIntro id="why-title" tone="light" eyebrow="Why Smile on the Square" title={<>Why patients <em>choose us</em></>}>
                When it comes to making dental care decisions, your preference is our precedence.
              </SectionIntro>
              <Reveal delay={0.15} className="relative mt-12 hidden aspect-3/2 overflow-hidden rounded-2xl bg-forest-900 lg:block">
                <Image src="/images/site/bespoke-dentures.png" alt="Illustration of a full set of upper and lower dentures" fill sizes="30vw" className="object-contain p-4" />
              </Reveal>
            </div>
          </div>
          <ol className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 2) * 0.08} className="border-t border-ivory/15 py-9">
                <span className="font-display text-lg italic text-champagne">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[1.9rem] leading-tight">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/70">{r.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Smile gallery */}
      <section aria-labelledby="gallery-title" className="py-24 lg:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro id="gallery-title" eyebrow="Smile gallery" title={<>Real patients. <em>Real results.</em></>}>
              Drag the slider to compare. Every case here is a genuine patient treated at Smile on the Square.
            </SectionIntro>
            <Reveal delay={0.1}>
              <ButtonLink href="/smile-gallery" variant="outline" arrow>
                View all {galleryCases.length} cases
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <BeforeAfter
                before={featuredCase.before}
                after={featuredCase.after}
                alt={featuredCase.title}
                width={featuredCase.width}
                height={featuredCase.height}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="rounded-[1.75rem]"
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-ink sm:pt-2">{featuredCase.treatments.join(" · ")}</p>
                <div>
                  <h3 className="text-3xl text-forest">{featuredCase.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{featuredCase.description}</p>
                </div>
              </div>
            </Reveal>
            <div className="grid gap-10 lg:col-span-5">
              {sideCases.map((c, i) => (
                <Reveal key={c.id} delay={0.1 + i * 0.08}>
                  <BeforeAfter before={c.before} after={c.after} alt={c.title} width={c.width} height={c.height} sizes="(min-width: 1024px) 38vw, 100vw" className="rounded-3xl" />
                  <h3 className="mt-4 text-2xl text-forest">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">{c.treatments.join(" · ")}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title" className="bg-sand/60 py-24 lg:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro id="team-title" eyebrow="Meet our team" title={<>The people behind <em>your smile</em></>}>
              Dentists, Clinical Dental Technicians, a hygienist and a friendly practice team, all registered with the General Dental
              Council where required.
            </SectionIntro>
            <Reveal delay={0.1}>
              <ButtonLink href="/our-team" variant="outline" arrow>
                Meet the whole team
              </ButtonLink>
            </Reveal>
          </div>
          <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {team.map((m, i) => (
              <Reveal as="li" key={m.slug} delay={(i % 4) * 0.06}>
                <Link href={`/our-team/${m.slug}`} className="group block">
                  <span className="relative block aspect-4/5 overflow-hidden rounded-3xl bg-[#929296]">
                    <Image
                      src={m.photo}
                      alt={`${m.name}, ${m.role}`}
                      fill
                      sizes="(min-width: 768px) 22vw, 45vw"
                      className="object-cover grayscale-35 transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                    <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-ivory text-forest opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </span>
                  <span className="mt-4 block font-display text-[1.45rem] leading-tight text-forest">{m.name}</span>
                  <span className="mt-1 block text-[0.82rem] text-muted">{m.role}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="reviews-title" className="grain relative overflow-hidden bg-forest-900 py-24 lg:py-36">
        <div className="container-x">
          <Testimonials items={testimonials} />
        </div>
      </section>

      {/* Fees */}
      <section aria-labelledby="fees-title" className="py-24 lg:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="fees-title" eyebrow="Fees & payment plans" title={<>Clear, <em>transparent</em> pricing</>}>
              We believe in transparent, affordable dental care. Where treatment is planned individually, such as hybrid or
              implant-retained dentures and composite bonding, we&apos;ll give you a clear price at your consultation before
              anything begins.
            </SectionIntro>
            <Reveal delay={0.1} className="mt-10 rounded-2xl border border-champagne/50 bg-champagne-200/25 p-6">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">Family Plan</p>
              <p className="mt-2 font-display text-4xl text-forest">
                from £14.50 <span className="text-xl text-muted">per month</span>
              </p>
              <p className="mt-2 text-sm text-muted">Includes two hygiene visits, two examinations and X-rays. Payment plans available.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-forest/15">
              {featuredFees.map((f) => (
                <li key={f.name} className="flex items-baseline justify-between gap-6 border-b border-forest/15 py-5">
                  <span>
                    <span className="block text-[1.05rem] font-medium text-forest">{f.name}</span>
                    <span className="text-xs uppercase tracking-[0.16em] text-muted">{f.group}</span>
                  </span>
                  <span className="whitespace-nowrap font-display text-[1.6rem] text-forest">{f.price}</span>
                </li>
              ))}
            </ul>
            <Link href="/our-fees" className="group mt-8 inline-flex items-center gap-2 font-semibold text-forest">
              See our complete fee list
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <EmergencyPanel />

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="py-24 lg:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro id="faq-title" eyebrow="Questions" title={<>Frequently <em>asked</em></>}>
              Can&apos;t find what you&apos;re looking for? Call us on{" "}
              <a href={site.phone.href} className="font-semibold text-forest underline decoration-champagne underline-offset-4">
                {site.phone.display}
              </a>
              .
            </SectionIntro>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
