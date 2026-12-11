import Image from "next/image";
import { Clock, Footprints, Phone, Sparkles } from "lucide-react";
import { TreatmentPage } from "@/components/sections/TreatmentPage";
import { ButtonAnchor } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { faqs, galleryCases } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getCategory } from "@/lib/treatments";

const category = getCategory("dentures");

export const metadata = pageMetadata({
  title: "Bespoke Dentures & Same-Day Denture Repairs in Shipley",
  description: category.metaDescription,
  path: "/treatments/dentures",
});

const problems = [
  {
    problem: "Loose or slipping dentures",
    cause: "Ageing, an inaccurate first impression or shrinkage after an extraction can cause discomfort and difficulty speaking.",
    fix: "Relining (same day)",
  },
  {
    problem: "Teeth in the wrong position",
    cause: "Teeth set too far forward, too wide or too close to the tongue can cause dropping, cheek or tongue biting and speech problems.",
    fix: "Repositioning the teeth",
  },
  {
    problem: "Under-extension",
    cause: "A palate or flanges that are too shallow let air undermine the fit, so the denture drops or moves.",
    fix: "Refit to add depth",
  },
  {
    problem: "Over-extension",
    cause: "Sore gums, lifting when eating, difficulty swallowing or a gagging sensation.",
    fix: "Reduce the denture",
  },
  {
    problem: "Unhappy with the look",
    cause: "Teeth that feel too large, too long or too small for your face.",
    fix: "A new set of dentures",
  },
];

const care = [
  ["Wash twice daily", "Clean your dentures with warm, soapy water and a natural bristle brush."],
  ["Soak regularly", "Soak in a denture solution, ideally overnight."],
  ["Avoid bleach", "Products containing bleach weaken dentures and make them brittle."],
  ["Choose gentle products", "Abrasive cleaners scratch the surface and encourage bacterial growth."],
];

export default function DenturesPage() {
  return (
    <TreatmentPage
      category={category}
      cases={galleryCases.filter((c) => c.category === "Dentures").slice(0, 3)}
      faqs={faqs.filter((f) => f.topic === "Dentures" || f.q.includes("denture has broken"))}
    >
      {/* Express repairs */}
      <section aria-labelledby="repair-title" className="grain relative overflow-hidden bg-forest py-24 text-ivory lg:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionIntro id="repair-title" tone="light" eyebrow="Express denture repairs" title={<>Broken denture? <em>Seen the same day.</em></>}>
              Basic repairs are usually finished in about an hour, starting at £85. More intricate problems may need an impression
              and take several hours. We&apos;ll assess the damage, sterilise and clean the denture, repair it and check the fit before
              you leave.
            </SectionIntro>
            <Reveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Footprints, t: "Walk in", d: "No appointment needed for urgent repairs" },
                { icon: Clock, t: "About an hour", d: "Express service for basic repairs" },
                { icon: Sparkles, t: "Fit checked", d: "We make sure it fits before you go" },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="rounded-2xl border border-ivory/15 p-5">
                  <Icon className="size-5 text-champagne" aria-hidden />
                  <p className="mt-4 font-display text-2xl">{t}</p>
                  <p className="mt-1 text-sm text-ivory/65">{d}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-4">
              <ButtonAnchor href={site.emergencyDenture.href} variant="gold" icon={<Phone className="size-4" aria-hidden />}>
                Out of hours: {site.emergencyDenture.display}
              </ButtonAnchor>
              <ButtonAnchor href={site.phone.href} variant="outline-light">
                Practice: {site.phone.display}
              </ButtonAnchor>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/site/denture-repairs.jpg" alt="A patient holding a pair of worn dentures" fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ivory/65">
              A denture that breaks during normal eating is often a sign its fit has changed. We recommend a reline every three years;
              dentures older than five years may need replacing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Common problems */}
      <section aria-labelledby="problems-title" className="py-24 lg:py-32">
        <div className="container-x">
          <SectionIntro id="problems-title" eyebrow="Common denture problems" title={<>It&apos;s rarely <em>your fault</em></>}>
            Many patients feel they are to blame for their denture issues. We believe most concerns can be resolved with simple
            adjustments or a new set of dentures.
          </SectionIntro>
          <div className="mt-14 overflow-hidden rounded-[1.75rem] border border-forest/10">
            <table className="w-full text-left">
              <caption className="sr-only">Common denture problems and how we solve them</caption>
              <thead className="hidden bg-sand/70 text-[0.7rem] uppercase tracking-[0.18em] text-muted md:table-header-group">
                <tr>
                  <th scope="col" className="px-7 py-4 font-semibold">Problem</th>
                  <th scope="col" className="px-7 py-4 font-semibold">What you might notice</th>
                  <th scope="col" className="px-7 py-4 font-semibold">Our solution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {problems.map((p) => (
                  <tr key={p.problem} className="grid gap-2 px-6 py-6 transition-colors hover:bg-ivory-50 md:table-row md:p-0">
                    <th scope="row" className="font-display text-2xl font-medium text-forest md:px-7 md:py-6">{p.problem}</th>
                    <td className="text-[0.95rem] leading-relaxed text-muted md:px-7 md:py-6">{p.cause}</td>
                    <td className="md:px-7 md:py-6">
                      <span className="inline-block rounded-full bg-forest px-4 py-1.5 text-sm font-medium text-ivory">{p.fix}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Cleaning */}
      <section aria-labelledby="cleaning-title" className="bg-sand/60 py-24 lg:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="relative aspect-[3/2] overflow-hidden rounded-[2rem] lg:col-span-5">
            <Image src="/images/site/denture-cleaning.jpg" alt="A denture being professionally cleaned" fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro id="cleaning-title" eyebrow="Professional cleaning" title={<>Keep them as fresh <em>as the day they were made</em></>}>
              Our Sympro cleaning service removes stubborn surface stains and deposits, from tea, coffee and red wine, using gentle
              mechanical movement, finished with a polish. It takes 40–60 minutes while you relax in our private clinic, and we
              recommend it once or twice a year. From £20.
            </SectionIntro>
            <Reveal delay={0.1}>
              <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-forest/10 sm:grid-cols-2">
                {care.map(([t, d]) => (
                  <div key={t} className="bg-ivory-50 p-5">
                    <dt className="font-semibold text-forest">{t}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
    </TreatmentPage>
  );
}
