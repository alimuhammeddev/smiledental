import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { BeforeAfter } from "@/components/interactive/BeforeAfter";
import { FaqAccordion } from "@/components/interactive/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { type Faq, type GalleryCase } from "@/lib/content";
import { SITE_URL, site } from "@/lib/site";
import { treatmentCategories, type TreatmentCategory } from "@/lib/treatments";

export function TreatmentPage({
  category,
  cases = [],
  faqs = [],
  children,
}: {
  category: TreatmentCategory;
  cases?: GalleryCase[];
  faqs?: Faq[];
  children?: ReactNode;
}) {
  const others = treatmentCategories.filter((c) => c.slug !== category.slug);
  const path = `/treatments/${category.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: `${category.name} in Shipley`,
          url: `${SITE_URL}${path}`,
          about: category.items.map((i) => ({ "@type": "MedicalProcedure", name: i.name })),
          provider: { "@id": `${SITE_URL}/#practice` },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Treatments", item: `${SITE_URL}/treatments` },
              { "@type": "ListItem", position: 3, name: category.name, item: `${SITE_URL}${path}` },
            ],
          },
        }}
      />
      <PageHero
        eyebrow={category.kicker}
        title={category.headline}
        intro={<p>{category.intro}</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: category.name }]}
        aside={
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-[#929296]">
            <Image src={category.image.src} alt={category.image.alt} fill priority sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
          </div>
        }
      >
        <ButtonLink href={`/contact-us?treatment=${category.slug}#book`} arrow>
          Book a consultation
        </ButtonLink>
        <ButtonAnchor href={site.phone.href} variant="outline" icon={<Phone className="size-4" aria-hidden />}>
          {site.phone.display}
        </ButtonAnchor>
      </PageHero>

      {/* Treatment index */}
      <section aria-labelledby="list-title" className="border-t border-forest/10 bg-ivory-50 py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionIntro id="list-title" eyebrow="What we offer" title={<>{category.name} <em>treatments</em></>}>
                Prices shown are taken from our fee guide. Your exact cost is confirmed at consultation.
              </SectionIntro>
              <Reveal delay={0.1} className="mt-8">
                <Link href="/our-fees" className="text-sm font-semibold text-forest underline decoration-champagne underline-offset-[6px]">
                  View the full fee guide
                </Link>
              </Reveal>
            </div>
          </div>
          <ol className="lg:col-span-8">
            {category.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.name}
                delay={0.03 * (i % 4)}
                id={item.name.toLowerCase().includes("repair") ? "repairs" : undefined}
                className="group grid gap-3 border-t border-forest/15 py-8 last:border-b sm:grid-cols-[3.5rem_1fr_auto] sm:gap-6"
              >
                <span className="font-display text-lg italic text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[1.75rem] leading-tight text-forest transition-transform duration-500 group-hover:translate-x-1">{item.name}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{item.summary}</p>
                </div>
                {item.fee && (
                  <p className="self-start whitespace-nowrap rounded-full bg-sand px-4 py-1.5 text-sm font-medium text-forest sm:mt-1">{item.fee}</p>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {children}

      {cases.length > 0 && (
        <section aria-labelledby="cases-title" className="py-24 lg:py-32">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionIntro id="cases-title" eyebrow="Smile gallery" title={<>Results from <em>our patients</em></>} />
              <Reveal>
                <ButtonLink href="/smile-gallery" variant="outline" arrow>
                  See the full gallery
                </ButtonLink>
              </Reveal>
            </div>
            <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {cases.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.06}>
                  <BeforeAfter before={c.before} after={c.after} alt={c.title} width={c.width} height={c.height} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="rounded-2xl" />
                  <h3 className="mt-4 text-2xl text-forest">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section aria-labelledby="tfaq-title" className="bg-ivory-50 py-24 lg:py-32">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionIntro id="tfaq-title" eyebrow="Questions" title={<>Good to <em>know</em></>} />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </section>
      )}

      {/* Other categories */}
      <section aria-labelledby="more-title" className="py-24">
        <div className="container-x">
          <h2 id="more-title" className="text-3xl text-forest">Explore other treatments</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((c) => (
              <li key={c.slug}>
                <Link href={`/treatments/${c.slug}`} className="group flex h-full items-center gap-5 rounded-2xl border border-forest/10 p-4 transition-colors hover:border-forest/40 hover:bg-ivory-50">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Image src={c.image.src} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </span>
                  <span>
                    <span className="block font-display text-2xl text-forest">{c.name}</span>
                    <span className="text-sm text-muted">{c.kicker}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
