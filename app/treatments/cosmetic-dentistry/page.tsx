import { TreatmentPage } from "@/components/sections/TreatmentPage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { faqs, galleryCases } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getCategory } from "@/lib/treatments";

const category = getCategory("cosmetic-dentistry");

export const metadata = pageMetadata({
  title: "Cosmetic Dentistry, Whitening, Veneers & Invisalign in Shipley",
  description: category.metaDescription,
  path: "/treatments/cosmetic-dentistry",
});

const whitening = [
  { name: "Stain removal", price: "from £85", text: "Air, water and sodium bicarbonate polishing to lift surface stains." },
  { name: "Whitening with trays", price: "from £375", text: "Professional whitening you continue comfortably at home." },
  { name: "Zoom Advanced Power", price: "£500 per session", text: "In-surgery whitening session." },
];

export default function CosmeticPage() {
  return (
    <TreatmentPage
      category={category}
      cases={galleryCases.filter((c) => c.category === "Cosmetic" || c.id === "bonding-bridge")}
      faqs={faqs.filter((f) => f.topic === "Costs")}
    >
      <section aria-labelledby="whiten-title" className="py-24 lg:py-32">
        <div className="container-x">
          <SectionIntro id="whiten-title" eyebrow="Brighter smiles" title={<>Three ways to a <em>brighter smile</em></>} align="center" />
          <ol className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-forest/10 md:grid-cols-3">
            {whitening.map((w, i) => (
              <Reveal as="li" key={w.name} delay={i * 0.08} className="flex flex-col bg-ivory-50 p-9">
                <span className="font-display text-lg italic text-gold-ink">0{i + 1}</span>
                <h3 className="mt-6 text-3xl text-forest">{w.name}</h3>
                <p className="mt-3 flex-1 text-muted">{w.text}</p>
                <p className="mt-8 font-display text-3xl text-forest">{w.price}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </TreatmentPage>
  );
}
