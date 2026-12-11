import { GalleryExplorer } from "@/components/interactive/GalleryExplorer";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { galleryCases } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Smile Gallery: Before & After",
  description:
    "Before and after results from real Smile on the Square patients in Shipley: new dentures, hybrid dentures, composite veneers, braces and whitening, bonding and implants.",
  path: "/smile-gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Smile gallery"
        title={
          <>
            Transformations, <em className="text-forest-600">one smile at a time</em>
          </>
        }
        intro={
          <p>
            See the transformations achieved for our patients. Drag any slider to compare before and after, or open a case to view
            it in detail. Every case is a genuine Smile on the Square patient; individual results vary.
          </p>
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Smile Gallery" }]}
      />
      <section aria-label="Before and after cases" className="border-t border-forest/10 pb-24 pt-14 lg:pb-36">
        <div className="container-x">
          <GalleryExplorer cases={galleryCases} />
        </div>
      </section>
      <FinalCta
        title={
          <>
            Imagine <em>your</em> before and after.
          </>
        }
      />
    </>
  );
}
