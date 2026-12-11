import { TreatmentPage } from "@/components/sections/TreatmentPage";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { faqs, galleryCases } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getCategory } from "@/lib/treatments";

const category = getCategory("general-dentistry");

export const metadata = pageMetadata({
  title: "General & Family Dentistry in Shipley",
  description: category.metaDescription,
  path: "/treatments/general-dentistry",
});

export default function GeneralDentistryPage() {
  return (
    <TreatmentPage
      category={category}
      cases={galleryCases.filter((c) => c.category === "Restorative")}
      faqs={faqs.filter((f) => ["Appointments", "Costs"].includes(f.topic))}
    >
      <section aria-labelledby="plan-title" className="py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="grain relative grid gap-10 overflow-hidden rounded-[2rem] bg-forest p-8 text-ivory sm:p-12 lg:grid-cols-12 lg:p-16">
            <div className="lg:col-span-7">
              <p className="eyebrow eyebrow-light">Family Plan</p>
              <h2 id="plan-title" className="mt-5 text-[2.5rem] leading-[1.04] sm:text-5xl">
                Spread the cost of <em>keeping everyone healthy</em>
              </h2>
              <p className="mt-6 max-w-lg leading-relaxed text-ivory/75">
                Our Family Plan includes two hygiene visits, two examinations and X-rays, from £14.50 per month. Ask the team about
                which plan suits your household.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:col-start-9">
              <p className="font-display text-7xl leading-none">
                £14.50
                <span className="mt-2 block font-sans text-sm uppercase tracking-[0.2em] text-champagne-200">from, per month</span>
              </p>
              <ButtonLink href="/contact-us?treatment=general-dentistry#book" variant="gold" arrow>
                Ask about the Family Plan
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </TreatmentPage>
  );
}
