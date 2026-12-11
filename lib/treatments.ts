/**
 * Treatments offered, taken from the practice's existing treatment pages.
 * Descriptions are condensed from the original copy; nothing is added
 * that the practice does not already state.
 */

export type TreatmentItem = {
  name: string;
  summary: string;
  detail?: string[];
  fee?: string; // a "from" price taken verbatim from the fees page
};

export type TreatmentCategory = {
  slug: "general-dentistry" | "dentures" | "cosmetic-dentistry" | "dental-implants";
  name: string;
  shortName: string;
  kicker: string;
  headline: string;
  intro: string;
  teaser: string;
  image: { src: string; alt: string; fit?: "cover" | "contain" };
  metaDescription: string;
  items: TreatmentItem[];
  enquiryValue: string;
};

export const treatmentCategories: TreatmentCategory[] = [
  {
    slug: "dentures",
    teaser: "Handcrafted by our Clinical Dental Technicians, with same-day relines, express repairs and a free consultation.",
    name: "Dentures",
    shortName: "Dentures",
    kicker: "Our heritage since 1995",
    headline: "Bespoke, handcrafted dentures",
    intro:
      "Many patients only know traditional “plastic dentures”. Our Clinical Dental Technicians offer a wide range of high-quality options, from full and partial dentures to same-day relines, repairs and professional cleaning. A free consultation helps us find the right solution for your needs and budget.",
    image: {
      src: "/images/cases/case-4th-after.webp",
      alt: "A natural-looking smile after a full set of new dentures crafted at Smile on the Square",
    },
    metaDescription:
      "Bespoke handcrafted dentures in Shipley: full, partial, hybrid cobalt chrome and implant-retained dentures, same-day relines, express repairs and professional cleaning.",
    enquiryValue: "Dentures",
    items: [
      {
        name: "Full dentures",
        summary:
          "Complete sets handcrafted for your mouth, with careful attention to fit, bite and a natural-looking smile.",
        fee: "Single arch from £850 · Dual arch from £1,340",
      },
      {
        name: "Partial dentures",
        summary:
          "Replace one or several missing teeth while preserving your natural ones, including hybrid cobalt chrome designs with flexible clasps.",
        fee: "From £420",
      },
      {
        name: "Implant-retained dentures",
        summary:
          "Titanium implants placed in the jawbone give your denture a secure foundation: improved chewing, no shifting and no sore spots.",
        fee: "Price on application",
      },
      {
        name: "Hybrid cobalt chrome dentures",
        summary:
          "Durable cobalt chrome plates combined with injection-moulded thermoplastics for a slim, strong and flexible denture.",
        fee: "Price on application",
      },
      {
        name: "Colour tones",
        summary:
          "A meticulous handcrafting technique that simulates natural gum tissue for a remarkably lifelike appearance.",
        fee: "From £200",
      },
      {
        name: "Premium tooth options",
        summary:
          "Phonares teeth with custom, age-specific moulds in a hard-wearing nano-hybrid composite, or Vivoperl SPE dual-layered acrylic teeth with natural colour depth.",
      },
      {
        name: "Denture repairs",
        summary:
          "An express one-hour service for basic repairs. No appointment is necessary for urgent repairs: simply walk into the clinic.",
        fee: "From £85",
      },
      {
        name: "Relining",
        summary:
          "Refitting your denture to your changing gums, usually while you wait or within the day. We recommend a reline every three years.",
        fee: "Same day, from £180",
      },
      {
        name: "Alterations & occlusal adjustments",
        summary:
          "Correcting tooth position, bite, under-extension or over-extension so your dentures sit comfortably and work properly.",
        fee: "From £85",
      },
      {
        name: "Professional denture cleaning",
        summary:
          "Our Sympro cleaning removes surface stains and deposits with gentle mechanical movement, finished with a polish. Recommended once or twice a year.",
        fee: "From £20",
      },
    ],
  },
  {
    slug: "general-dentistry",
    teaser: "Examinations, hygiene, white fillings, crowns and bridges for you and your whole family.",
    name: "General Dentistry",
    shortName: "General",
    kicker: "Care for the whole family",
    headline: "Preventive care for every generation",
    intro:
      "We aim to help you preserve your oral health and deliver the best preventive care for you and your entire family, from regular examinations and hygiene to restorative treatment when it is needed.",
    image: {
      src: "/images/team/catherine-atherton.png",
      alt: "Catherine Atherton, Dental Hygienist at Smile on the Square",
    },
    metaDescription:
      "General and family dentistry in Shipley: oral health examinations, children's dentistry, white fillings, hygiene, crowns, bridges and extractions at Smile on the Square.",
    enquiryValue: "General Dentistry",
    items: [
      {
        name: "Oral health examinations",
        summary:
          "Regular check-ups for early detection of potential issues, with practical advice on keeping your teeth and gums healthy.",
        fee: "Routine check-up £50",
      },
      {
        name: "Children's dentistry",
        summary:
          "Preventive and comprehensive care from infancy through adolescence, building good oral habits with both parents and children.",
        fee: "Child exam (under 10) £10",
      },
      {
        name: "White fillings",
        summary:
          "Tooth-coloured composite fillings that blend with your natural teeth, available in a range of shades for a natural appearance.",
        fee: "From £95",
      },
      {
        name: "Dental hygiene",
        summary:
          "Thorough cleaning by our hygienist to remove plaque and tartar and help prevent gum disease, with guidance on home care.",
        fee: "From £55",
      },
      {
        name: "Dental crowns",
        summary:
          "Restore damaged or weakened teeth by covering the whole tooth, protecting it and improving its appearance.",
        fee: "From £650",
      },
      {
        name: "Dental bridges",
        summary:
          "Fill the gap left by missing teeth by anchoring artificial teeth between existing ones for a natural look.",
        fee: "From £600 per tooth",
      },
      {
        name: "Extractions",
        summary: "Standard and surgical extractions, carried out with care.",
        fee: "£135 – £250",
      },
      {
        name: "Root canal treatment",
        summary: "Treatment to save a tooth from the inside.",
        fee: "Starts at £400",
      },
    ],
  },
  {
    slug: "cosmetic-dentistry",
    teaser: "Whitening, bonding, veneers, Invisalign and smile makeovers, planned around the smile you want.",
    name: "Cosmetic Dentistry",
    shortName: "Cosmetic",
    kicker: "Confidence, refined",
    headline: "A smile you are proud to share",
    intro:
      "We believe everyone deserves a smile they can be proud of. Our cosmetic treatments are designed to enhance your smile's appearance and boost your confidence, planned around what you want to achieve.",
    image: {
      src: "/images/cases/case-braces-after.webp",
      alt: "A brighter, straighter smile after fixed braces and in-surgery whitening at Smile on the Square",
    },
    metaDescription:
      "Cosmetic dentistry in Shipley: teeth whitening, composite bonding, veneers, Invisalign clear aligners, smile makeovers and stain removal at Smile on the Square.",
    enquiryValue: "Cosmetic Dentistry",
    items: [
      {
        name: "Teeth whitening",
        summary: "Professional whitening to brighten your smile, with take-home trays or an in-surgery Zoom session.",
        fee: "Trays from £375",
      },
      {
        name: "Composite bonding",
        summary: "Repair chipped, cracked or discoloured teeth with a natural-looking, long-lasting result.",
        fee: "Price on consultation",
      },
      {
        name: "Veneers",
        summary: "Cover imperfections and transform the look of your teeth, with composite or laboratory-made options.",
        fee: "Composite from £230 per tooth",
      },
      {
        name: "Invisalign",
        summary: "Straighten your teeth discreetly with comfortable, virtually invisible clear aligners.",
        fee: "Teeth alignment from £1,875 per arch",
      },
      {
        name: "Smile makeovers",
        summary: "Combine several cosmetic treatments into one personalised plan for a complete smile transformation.",
      },
      {
        name: "Stain removal",
        summary:
          "Air, water and fine sodium bicarbonate polishing removes surface stains for an instantly brighter smile.",
        fee: "From £85",
      },
    ],
  },
  {
    slug: "dental-implants",
    teaser: "Artificial tooth roots that give a replacement tooth, bridge or denture a stable, long-lasting foundation.",
    name: "Dental Implants",
    shortName: "Implants",
    kicker: "A secure foundation",
    headline: "Dental implants that feel like your own",
    intro:
      "Dental implants are artificial tooth roots placed surgically into the jawbone to support a replacement tooth or bridge. Designed to match your natural teeth, they offer a stable, long-lasting foundation, whether you need a single tooth replaced or a more extensive restoration.",
    image: {
      src: "/images/site/implants-mouth.jpg",
      alt: "Illustration of a dental implant, abutment and crown alongside natural teeth",
    },
    metaDescription:
      "Dental implants in Shipley: single implants, implant crowns, abutments and implant-retained dentures at Smile on the Square. Transparent fees from £1,350 per unit.",
    enquiryValue: "Dental Implant",
    items: [
      {
        name: "Dental implants",
        summary: "A titanium root placed in the jawbone that integrates with the bone and helps prevent bone loss.",
        fee: "From £1,350 per unit",
      },
      {
        name: "Implant abutments",
        summary: "The connector that links the implant to your new crown.",
        fee: "From £250",
      },
      {
        name: "Implant crowns",
        summary: "A crown made to match your natural teeth, completing your restoration.",
        fee: "£700",
      },
      {
        name: "Implant-retained dentures",
        summary: "Dentures secured on implants for a dependable fit, better chewing and no more slipping.",
        fee: "Price on application",
      },
    ],
  },
];

export const getCategory = (slug: TreatmentCategory["slug"]) =>
  treatmentCategories.find((c) => c.slug === slug)!;

export const enquiryTopics = [
  "General Dentistry",
  "Dentures",
  "Denture Repair",
  "Cosmetic Dentistry",
  "Dental Implant",
  "Something else",
];
