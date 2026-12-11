import { SITE_URL, openingHours, site } from "@/lib/site";
import { treatmentCategories } from "@/lib/treatments";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const practiceSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${SITE_URL}/#practice`,
  name: site.name,
  alternateName: "Smile on the Square – Your Complete Dental Suite",
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  telephone: "+44 1274 597966",
  email: site.email,
  foundingDate: String(site.founded),
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.town,
    addressRegion: site.address.county,
    postalCode: site.address.postcode,
    addressCountry: site.address.countryCode,
  },
  areaServed: ["Shipley", "Saltaire", "Baildon", "Bingley", "Bradford", "West Yorkshire"].map((name) => ({
    "@type": "Place",
    name,
  })),
  openingHoursSpecification: openingHours.flatMap((d) =>
    d.sessions.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${d.schema}`,
      opens: s.open,
      closes: s.close,
    })),
  ),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
    bestRating: "5",
  },
  availableService: treatmentCategories.flatMap((c) =>
    c.items.map((i) => ({ "@type": "MedicalProcedure", name: i.name })),
  ),
  sameAs: [site.rating.url],
};
