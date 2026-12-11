/**
 * Fees exactly as published on smileonthesquare.co.uk/our-fees.
 * Never round, modify or invent a price here.
 */

export type Fee = { name: string; note?: string; price: string };
export type FeeGroup = { id: string; title: string; description: string; fees: Fee[] };

export const feeGroups: FeeGroup[] = [
  {
    id: "dentures",
    title: "Dentures",
    description: "Handcrafted by our Clinical Dental Technicians. Denture consultations are free of charge.",
    fees: [
      { name: "Partial Dentures", price: "from £420.00" },
      { name: "Full Single Arch Dentures", price: "from £850.00" },
      { name: "Full Dual Arch Dentures", price: "from £1,340.00" },
      { name: "Hybrid Dentures", note: "Cobalt Chrome, Flexible", price: "POA" },
      { name: "Implant Retained Dentures", price: "POA" },
      { name: "Colour Tones", note: "Gum work simulation", price: "from £200.00" },
      { name: "Soft Comfort Bases", price: "from £255.00" },
      { name: "Relining", note: "Same day", price: "from £180.00" },
      { name: "Additions", note: "Same day", price: "from £120.00" },
      { name: "Alterations", price: "from £85.00" },
      { name: "Occlusal Adjustments", note: "Same day", price: "from £85.00" },
      { name: "Repairs", price: "from £85.00" },
      { name: "Professional Cleaning", price: "from £20.00" },
    ],
  },
  {
    id: "general",
    title: "General Dentistry",
    description: "Routine care for the whole family, including our monthly Family Plan.",
    fees: [
      { name: "Family Plan", note: "Includes 2 hygiene visits, 2 exams and X-rays", price: "from £14.50 per month" },
      { name: "Hygiene", price: "from £55.00" },
      { name: "Routine Check Ups", price: "£50.00" },
      { name: "X-rays", price: "£8.00" },
      { name: "Child Exam", note: "Under 10 years old", price: "£10.00" },
      { name: "Student Exam", note: "10–16 years old", price: "£25.00" },
      { name: "Composite Fillings", price: "from £95.00 – £175.00" },
      { name: "Extractions", note: "Standard – Surgical", price: "£135.00 – £250.00" },
      { name: "Occlusal Assessments", price: "from £150.00" },
    ],
  },
  {
    id: "treatments",
    title: "Dental Treatments",
    description: "Restorative, implant and orthodontic treatment.",
    fees: [
      { name: "Gingival Contouring", price: "from £50.00" },
      { name: "Dental Implants", note: "Per unit", price: "from £1,350.00" },
      { name: "Implant Abutments", price: "from £250.00" },
      { name: "Implant Crown", price: "£700.00" },
      { name: "Root Canal", price: "starts at £400.00" },
      { name: "Teeth Alignment", note: "Per arch", price: "from £1,875.00" },
      { name: "Bridges", note: "Per tooth", price: "from £600.00" },
      { name: "Crowns", price: "from £650.00" },
      { name: "Recementing de-bonded crowns & bridges", price: "£75.00 – £110.00" },
      { name: "Anxiety Treatments", price: "from £50.00" },
    ],
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Whitening, veneers and bonding to refine your smile.",
    fees: [
      { name: "Stain Removal", price: "from £85.00" },
      { name: "Veneers", note: "Composite, chairside, per tooth", price: "from £230.00" },
      { name: "Laboratory Veneers", note: "Per tooth", price: "from £650.00" },
      { name: "Composite Bonding", price: "Price on consultation" },
      { name: "Tooth Whitening", note: "With trays", price: "from £375.00" },
      { name: "Zoom Advanced Power Tooth Whitening", note: "Per session", price: "£500.00" },
    ],
  },
];

/** A short, scannable selection for the homepage. */
export const featuredFees: { name: string; price: string; group: string }[] = [
  { name: "Denture consultation", price: "Free", group: "Dentures" },
  { name: "Family Plan", price: "from £14.50 / month", group: "General" },
  { name: "Routine Check Up", price: "£50.00", group: "General" },
  { name: "Denture Repairs", price: "from £85.00", group: "Dentures" },
  { name: "Tooth Whitening (trays)", price: "from £375.00", group: "Cosmetic" },
  { name: "Dental Implants (per unit)", price: "from £1,350.00", group: "Treatments" },
];
