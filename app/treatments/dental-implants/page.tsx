import Image from "next/image";
import { TreatmentPage } from "@/components/sections/TreatmentPage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { faqs, galleryCases } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getCategory } from "@/lib/treatments";

const category = getCategory("dental-implants");

export const metadata = pageMetadata({
  title: "Dental Implants in Shipley",
  description: category.metaDescription,
  path: "/treatments/dental-implants",
});

const benefits = [
  { t: "Eat with confidence", d: "Enjoy your favourite foods again without hesitation." },
  { t: "Clearer speech", d: "A stable foundation that doesn't shift as you talk." },
  { t: "Preserve your jawbone", d: "Implants integrate with the bone, helping to prevent bone loss and preserve facial structure." },
  { t: "A natural appearance", d: "Designed to match your natural teeth." },
];

const parts = [
  { n: "Implant", d: "A titanium root placed in the jawbone", p: "from £1,350 per unit" },
  { n: "Abutment", d: "The connector between implant and crown", p: "from £250" },
  { n: "Crown", d: "The visible tooth, made to match your smile", p: "£700" },
];

export default function ImplantsPage() {
  return (
    <TreatmentPage
      category={category}
      cases={galleryCases.filter((c) => c.id === "sugar-restoration")}
      faqs={faqs.filter((f) => f.topic === "Implants" || f.topic === "Costs")}
    >
      <section aria-labelledby="anatomy-title" className="py-24 lg:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="anatomy-title" eyebrow="How an implant works" title={<>Three parts, <em>one natural tooth</em></>}>
              Whether you&apos;re dealing with a broken tooth or missing one altogether, an implant restores more than your smile. It
              brings back confidence.
            </SectionIntro>
            <ol className="mt-10 border-t border-forest/15">
              {parts.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 0.06} className="flex items-baseline justify-between gap-6 border-b border-forest/15 py-5">
                  <span>
                    <span className="font-display text-2xl text-forest">
                      <span className="mr-3 text-base italic text-gold-ink">{i + 1}</span>
                      {p.n}
                    </span>
                    <span className="mt-1 block text-sm text-muted">{p.d}</span>
                  </span>
                  <span className="whitespace-nowrap text-sm font-semibold text-forest">{p.p}</span>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={0.1} className="relative aspect-square overflow-hidden rounded-[2rem] bg-white lg:col-span-6 lg:col-start-7">
            <Image
              src="/images/site/implant-closeup.jpg"
              alt="Close-up illustration of a dental implant alongside healthy natural teeth"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="bg-sand/60 py-24 lg:py-32">
        <div className="container-x">
          <SectionIntro id="benefits-title" eyebrow="Benefits" title={<>Why patients <em>choose implants</em></>} />
          <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal as="li" key={b.t} delay={i * 0.06} className="border-t border-forest/20 pt-6 pb-8">
                <h3 className="text-2xl text-forest">{b.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </TreatmentPage>
  );
}
