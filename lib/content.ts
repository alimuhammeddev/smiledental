/**
 * Gallery cases, testimonials and FAQs.
 * Gallery images and descriptions are the practice's own published cases.
 * Testimonials are the published Google reviews shown on the existing site.
 */

export type GalleryCase = {
  id: string;
  title: string;
  category: "Dentures" | "Cosmetic" | "Restorative";
  treatments: string[];
  description: string;
  before: string;
  after: string;
  width: number;
  height: number;
};

export const galleryCases: GalleryCase[] = [
  {
    id: "full-mouth-hybrid",
    title: "A full-mouth cosmetic hybrid denture",
    category: "Dentures",
    treatments: ["Hybrid dentures"],
    description:
      "This gentleman had old, over-worn dentures but was terrified of change. The result means he can smile with confidence once again.",
    before: "/images/cases/case-3rd-before.webp",
    after: "/images/cases/case-3rd-after.webp",
    width: 387,
    height: 187,
  },
  {
    id: "ivostar-dentures",
    title: "From “tombstone-like” teeth to a natural smile",
    category: "Dentures",
    treatments: ["Full dentures"],
    description:
      "The patient wanted a natural smile and was unhappy with her “tombstone-like” teeth. We crafted a full set of Ivostar dentures, restoring her occlusion and enhancing her smile.",
    before: "/images/cases/case-4th-before.webp",
    after: "/images/cases/case-4th-after.webp",
    width: 410,
    height: 185,
  },
  {
    id: "composite-veneers",
    title: "Composite veneers",
    category: "Cosmetic",
    treatments: ["Composite veneers"],
    description:
      "Composite veneers can be a great alternative to traditional laboratory veneers. This patient didn't like the appearance of her top teeth; now she can't stop smiling.",
    before: "/images/cases/case-veneers-before.webp",
    after: "/images/cases/case-veneers-after.webp",
    width: 726,
    height: 355,
  },
  {
    id: "braces-whitening",
    title: "Brighter and straighter in seven months",
    category: "Cosmetic",
    treatments: ["Fixed braces", "In-surgery whitening"],
    description:
      "This patient longed for a brighter, straighter smile. Treatment began with invisible fixed braces, followed by in-surgery whitening, all completed in seven months.",
    before: "/images/cases/case-braces-before.webp",
    after: "/images/cases/case-braces-after.webp",
    width: 669,
    height: 479,
  },
  {
    id: "occlusal-rehabilitation",
    title: "Rehabilitating 20-year-old dentures",
    category: "Dentures",
    treatments: ["Full dentures", "Occlusal adjustment"],
    description:
      "This patient's dentures were over 20 years old. We adjusted the occlusal height gradually to avoid strain on the jaw joint, restoring the visibility of her teeth.",
    before: "/images/cases/case-1st-before.webp",
    after: "/images/cases/case-1st-after.webp",
    width: 410,
    height: 193,
  },
  {
    id: "bonding-bridge",
    title: "Composite bonding with a fixed bridge",
    category: "Restorative",
    treatments: ["Composite bonding", "Fixed bridge"],
    description:
      "A combination of composite bonding and a fixed bridge. We carried out a mock-up in her mouth first, so we knew exactly what we wanted to achieve.",
    before: "/images/cases/case-5th-before.webp",
    after: "/images/cases/case-5th-after.webp",
    width: 386,
    height: 192,
  },
  {
    id: "upper-denture",
    title: "A new full upper denture",
    category: "Dentures",
    treatments: ["Full upper denture"],
    description:
      "After 10 years, this patient's upper denture had worn out. A new full upper denture was designed to enhance her smile by increasing the vertical dimension while preserving her natural teeth.",
    before: "/images/cases/case-2nd-before.webp",
    after: "/images/cases/case-2nd-after.webp",
    width: 379,
    height: 193,
  },
  {
    id: "sugar-restoration",
    title: "Restoring a smile after sugar damage",
    category: "Restorative",
    treatments: ["White fillings", "Dental implants", "Fluoride therapy"],
    description:
      "Decay caused largely by energy drinks. We stabilised the mouth with diet advice and fluoride therapy, then restored it with white composite fillings and three implants.",
    before: "/images/cases/case-6th-before.webp",
    after: "/images/cases/case-6th-after.webp",
    width: 387,
    height: 193,
  },
  {
    id: "subtle-denture-enhancement",
    title: "Subtle enhancements, a natural result",
    category: "Dentures",
    treatments: ["New dentures"],
    description:
      "She wanted to keep her natural appearance while replacing outdated, worn dentures. Together we designed a new set with subtle enhancements for a better smile and superior function.",
    before: "/images/cases/case-dentures-enhance-before.webp",
    after: "/images/cases/case-dentures-enhance-after.webp",
    width: 740,
    height: 491,
  },
];

export type Testimonial = { name: string; date: string; text: string };

export const testimonials: Testimonial[] = [
  {
    name: "Tracy Halliday",
    date: "17 September 2026",
    text: "Excellent, lovely staff. Very streamlined service and very quick. Use blueberry flavour for impressions not that evil paraffin tasting stuff. From toothless grin to perfect smile in four hours!",
  },
  {
    name: "Joy Murphy",
    date: "17 September 2026",
    text: "Staff brilliant explained everything in detail excellent service.",
  },
  {
    name: "Sylvia Wharton",
    date: "17 September 2026",
    text: "I have been so happy with all the treatments I have had. But had to cancel at the moment owing to being unable to walk far with arthritic hip! Hopeful I would definitely love to be able to be back in the future.",
  },
];

export type Faq = { q: string; a: string; topic: string };

export const faqs: Faq[] = [
  {
    topic: "Dentures",
    q: "Who will make my dentures, and is there a consultation?",
    a: "Your dentures are handcrafted by our GDC-registered Clinical Dental Technicians, Nick Peacock and Amanda Benson, who both hold the Diploma in Clinical Dental Technology from The Royal College of Surgeons. A free consultation is provided to find the option that best suits your needs and budget.",
  },
  {
    topic: "Dentures",
    q: "How often should my dentures be relined or replaced?",
    a: "As your gums change shape over time, dentures can loosen. We recommend a reline every three years to prevent poor fit and excessive wear. Relines can usually be done while you wait or within the day. For dentures older than five years, a replacement set may be needed because wear on the chewing surfaces affects how well they work.",
  },
  {
    topic: "Emergency",
    q: "My denture has broken. What should I do?",
    a: "No appointment is necessary for urgent repairs during opening hours: simply walk into the clinic. Our express service completes most basic repairs in about an hour, from £85; more intricate problems may need an impression and take several hours. Outside opening hours, call Amanda Benson on 07540 294330.",
  },
  {
    topic: "Emergency",
    q: "What if I have a dental emergency out of hours?",
    a: "For dental emergencies (as opposed to denture repairs) outside our opening hours, call 01943 865600. During opening hours, please call the practice on 01274 597966.",
  },
  {
    topic: "Implants",
    q: "What are dental implants, and how much do they cost?",
    a: "Implants are artificial tooth roots placed in the jawbone to support a replacement tooth, bridge or denture. Dental implants start from £1,350 per unit, with abutments from £250 and an implant crown at £700. Implant-retained dentures are priced on application after a consultation.",
  },
  {
    topic: "Costs",
    q: "Why are some treatments listed as “POA” or “price on consultation”?",
    a: "Treatments such as hybrid dentures, implant-retained dentures and composite bonding are planned individually, so the cost depends on your mouth and the result you want. We'll give you a clear price at your consultation before any treatment begins.",
  },
  {
    topic: "Costs",
    q: "Do you offer payment plans?",
    a: "Yes, payment plans are available. Our Family Plan starts from £14.50 per month and includes two hygiene visits, two examinations and X-rays. Please ask the team about spreading the cost of other treatment.",
  },
  {
    topic: "Appointments",
    q: "How do I book an appointment or consultation?",
    a: "Call us on 01274 597966, email patients@smileonthesquare.co.uk, or send an enquiry through our online form. A member of the team will contact you to arrange a time that suits you.",
  },
  {
    topic: "Appointments",
    q: "Do you see children?",
    a: "Yes. We provide preventive and comprehensive care for children from infancy through adolescence. A child exam (under 10) is £10 and a student exam (10–16) is £25.",
  },
];
