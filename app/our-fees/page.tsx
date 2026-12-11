import { Info } from "lucide-react";
import { FaqAccordion } from "@/components/interactive/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { faqs } from "@/lib/content";
import { feeGroups } from "@/lib/fees";
import { pageMetadata } from "@/lib/seo";
import { BOOKING_HREF } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Our Fees & Payment Plans",
  description:
    "Transparent dental fees at Smile on the Square, Shipley: dentures from £420, routine check-ups £50, hygiene from £55, implants from £1,350 and a Family Plan from £14.50 per month.",
  path: "/our-fees",
});

export default function FeesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our fees"
        title={
          <>
            Transparent, <em className="text-forest-600">affordable</em> dental care
          </>
        }
        intro={
          <p>
            We believe in providing transparent and affordable dental care. Below you&apos;ll find our current fee guide. Payment
            plans are available, and denture consultations are free.
          </p>
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Fees" }]}
      >
        <ButtonLink href={BOOKING_HREF} arrow>
          Book a consultation
        </ButtonLink>
      </PageHero>

      <div className="border-t border-forest/10 bg-ivory-50">
        {/* Jump nav */}
        <nav aria-label="Fee categories" className="sticky top-[4.5rem] z-30 border-b border-forest/10 bg-ivory-50/95">
          <ul className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
            {feeGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="block whitespace-nowrap rounded-full border border-forest/15 px-4 py-2 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-x py-20 lg:py-28">
          <div className="space-y-20 lg:space-y-28">
            {feeGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="grid gap-10 lg:grid-cols-12">
                <Reveal className="lg:col-span-4">
                  <h2 id={`${g.id}-title`} className="text-4xl text-forest sm:text-5xl">
                    {g.title}
                  </h2>
                  <p className="mt-4 max-w-xs leading-relaxed text-muted">{g.description}</p>
                </Reveal>
                <Reveal delay={0.08} className="lg:col-span-8">
                  <table className="w-full">
                    <caption className="sr-only">{g.title} fees</caption>
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Treatment</th>
                        <th scope="col">Price</th>
                      </tr>
                    </thead>
                    <tbody className="border-t border-forest/20">
                      {g.fees.map((f) => (
                        <tr key={f.name} className="border-b border-forest/15 transition-colors hover:bg-sand/40">
                          <th scope="row" className="py-5 pr-6 text-left font-normal">
                            <span className="block text-[1.05rem] font-medium text-forest">{f.name}</span>
                            {f.note && <span className="mt-0.5 block text-sm text-muted">{f.note}</span>}
                          </th>
                          <td className="py-5 text-right align-top">
                            {f.price === "POA" || f.price.startsWith("Price on") ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-champagne-200/50 px-3 py-1 text-sm font-medium text-forest">
                                {f.price === "POA" ? "Price on application" : f.price}
                              </span>
                            ) : (
                              <span className="whitespace-nowrap font-display text-[1.5rem] text-forest">{f.price}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Reveal>
              </section>
            ))}
          </div>

          <Reveal className="mt-20 flex gap-4 rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-8">
            <Info className="mt-1 size-5 shrink-0 text-gold-ink" aria-hidden />
            <div className="text-[0.95rem] leading-relaxed text-muted">
              <p>
                <strong className="text-forest">About “from” prices and POA.</strong> Prices marked “from” are starting prices; your exact
                fee depends on your individual treatment. Treatments marked <em>price on application</em> or <em>price on
                consultation</em> (such as hybrid dentures, implant-retained dentures and composite bonding) are planned around your
                mouth, so we&apos;ll confirm the cost with you at your consultation before any treatment begins.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <section aria-labelledby="fees-faq" className="py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro id="fees-faq" eyebrow="Payment" title={<>Costs &amp; <em>payment plans</em></>} />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs.filter((f) => f.topic === "Costs" || f.topic === "Implants")} />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
