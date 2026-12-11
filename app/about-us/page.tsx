import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { pageMetadata } from "@/lib/seo";
import { BOOKING_HREF } from "@/lib/site";
import { team } from "@/lib/team";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Founded in 1995 as Direct Dentures by Nick Peacock, Smile on the Square has grown into a complete dental suite in Shipley, West Yorkshire. Discover our story and philosophy.",
  path: "/about-us",
});

const timeline = [
  {
    year: "1995",
    title: "Direct Dentures is founded",
    text: "Nick Peacock, a third-generation dental technician, opens the practice as Direct Dentures.",
  },
  {
    year: "1998",
    title: "Amanda Benson joins",
    text: "Amanda becomes part of the dental team, managing the practice's day-to-day activities.",
  },
  {
    year: "2011",
    title: "A first for the UK",
    text: "Nick receives a distinction diploma in Clinical Dental Technology at The Royal College of Surgeons, the first in the UK to do so.",
  },
  {
    year: "2012",
    title: "Smile on the Square",
    text: "After consulting our patients, the practice is rebranded as Smile on the Square.",
  },
  {
    year: "2013",
    title: "Amanda qualifies",
    text: "Amanda follows Nick in gaining her diploma in Clinical Dental Technology.",
  },
  {
    year: "2017",
    title: "Expanding our services",
    text: "We team up with the award-winning practice The Burley Dental Suite, expanding the care we can offer.",
  },
  {
    year: "2020",
    title: "A Principal Dentist joins",
    text: "Award-winning Principal Dentist Dr Nik Stoy joins, bringing a special interest in orthodontics and implantology and a holistic approach to dentistry.",
  },
];

const values = [
  { t: "A first-class service", d: "Exceptional dental care for current and prospective patients, built on decades of experience." },
  { t: "A relaxed atmosphere", d: "A welcoming, calm environment with a gentle, friendly approach." },
  { t: "Your preference first", d: "When it comes to dental care decisions, your preference is our precedence." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Smile on the Square <em className="text-forest-600">is all about you.</em>
          </>
        }
        intro={
          <p>
            For three decades we&apos;ve provided innovative dental solutions in Shipley, growing from a specialist denture practice
            into a complete dental suite, without losing the personal touch our patients value.
          </p>
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        aside={
          <div className="grid grid-cols-2 gap-4">
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl bg-[#929296]">
              <Image src="/images/team/nick-peacock.png" alt="Nick Peacock, founder" fill priority sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl bg-[#929296]">
              <Image src="/images/team/amanda-benson.png" alt="Amanda Benson, Practice Manager" fill priority sizes="25vw" className="object-cover" />
            </div>
          </div>
        }
      />

      {/* Story timeline */}
      <section aria-labelledby="story-title" className="border-t border-forest/10 bg-ivory-50 py-24 lg:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionIntro id="story-title" eyebrow="Our story" title={<>From Direct Dentures to <em>a complete dental suite</em></>} />
              <Reveal delay={0.1} className="mt-10 flex items-center gap-5 rounded-2xl border border-forest/10 bg-white p-5">
                <Image src="/images/site/rcs-logo.jpg" alt="The Royal College of Surgeons of England" width={110} height={68} className="h-auto w-24" />
                <p className="text-sm leading-snug text-muted">
                  Both of our Clinical Dental Technicians hold the Diploma in Clinical Dental Technology from The Royal College of
                  Surgeons.
                </p>
              </Reveal>
            </div>
          </div>
          <ol className="relative lg:col-span-7 lg:col-start-6">
            <span aria-hidden className="absolute bottom-2 left-[0.45rem] top-2 w-px bg-forest/15 sm:left-[7.45rem]" />
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={0.03 * i} className="relative grid gap-2 pb-12 pl-10 last:pb-0 sm:grid-cols-[6rem_1fr] sm:gap-10 sm:pl-0">
                <span className="font-display text-3xl leading-none text-gold-ink sm:text-right">{t.year}</span>
                <span aria-hidden className="absolute left-0 top-2 size-[0.95rem] rounded-full border-2 border-champagne bg-ivory-50 sm:left-[7rem]" />
                <div className="sm:pl-6">
                  <h3 className="text-[1.75rem] leading-tight text-forest">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="grain relative overflow-hidden bg-forest py-24 text-ivory lg:py-36">
        <div className="container-x">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow eyebrow-light justify-center">Our philosophy</p>
            <h2 id="philosophy-title" className="mt-8 text-[2.4rem] leading-[1.12] sm:text-5xl lg:text-[3.8rem]">
              “We understand that each patient has unique preferences and needs, so by working <em className="text-champagne-200">collaboratively</em> with
              patients, our skilled team can achieve excellent results.”
            </h2>
          </Reveal>
          <ul className="mt-20 grid gap-px overflow-hidden rounded-[2rem] bg-ivory/10 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 0.08} className="bg-forest p-9">
                <span className="font-display text-lg italic text-champagne">0{i + 1}</span>
                <h3 className="mt-5 text-3xl">{v.t}</h3>
                <p className="mt-3 leading-relaxed text-ivory/70">{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Team teaser */}
      <section aria-labelledby="about-team-title" className="py-24 lg:py-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="about-team-title" eyebrow="Our team" title={<>Skilled people, <em>gentle care</em></>}>
              Our team of Clinical Dental Technicians, dentists and a dental hygienist provides a unique and exceptional dental
              experience, supported by a friendly nursing and reception team.
            </SectionIntro>
            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/our-team" arrow>
                Meet the team
              </ButtonLink>
              <ButtonLink href={BOOKING_HREF} variant="outline">
                Book an appointment
              </ButtonLink>
            </Reveal>
          </div>
          <div className="grid grid-cols-4 gap-3 lg:col-span-6 lg:col-start-7">
            {team.map((m, i) => (
              <ImageReveal key={m.slug} delay={i * 0.05} className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-[#929296] ${i % 2 ? "translate-y-8" : ""}`}>
                <Link href={`/our-team/${m.slug}`} aria-label={`${m.name}, ${m.role}`} className="group absolute inset-0">
                  <Image src={m.photo} alt="" fill sizes="(min-width: 1024px) 12vw, 22vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </Link>
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
