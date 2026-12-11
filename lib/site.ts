/**
 * Verified business information for Smile on the Square.
 * Source: smileonthesquare.co.uk (checked December 2026).
 * Do not edit these values without checking them against the practice.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://smileonthesquare.co.uk";

export const site = {
  name: "Smile on the Square",
  tagline: "Your complete dental suite",
  founded: 1995,
  formerName: "Direct Dentures",
  address: {
    line1: "19a Kirkgate",
    town: "Shipley",
    county: "West Yorkshire",
    postcode: "BD18 3QW",
    country: "United Kingdom",
    countryCode: "GB",
  },
  phone: { display: "01274 597966", href: "tel:+441274597966" },
  email: "patients@smileonthesquare.co.uk",
  emergencyDenture: {
    display: "07540 294330",
    href: "tel:+447540294330",
    contact: "Amanda Benson",
  },
  emergencyDental: { display: "01943 865600", href: "tel:+441943865600" },
  rating: {
    value: "5.0",
    count: 56,
    source: "Google",
    url: "https://www.google.com/maps/place/Smile+on+the+Square+-+Your+Complete+Dental+Suite",
  },
  mapsQuery: "Smile on the Square, 19a Kirkgate, Shipley BD18 3QW",
  gdcUrl: "https://www.gdc-uk.org",
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.town}, ${site.address.postcode}`;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`;

export type OpeningDay = {
  day: string;
  short: string;
  schema: string;
  sessions: { open: string; close: string; label: string }[];
};

export const openingHours: OpeningDay[] = [
  ...(["Monday", "Tuesday", "Wednesday", "Thursday"] as const).map((day) => ({
    day,
    short: day.slice(0, 3),
    schema: day,
    sessions: [
      { open: "09:00", close: "13:00", label: "9:00am – 1:00pm" },
      { open: "14:00", close: "16:30", label: "2:00pm – 4:30pm" },
    ],
  })),
  {
    day: "Friday",
    short: "Fri",
    schema: "Friday",
    sessions: [{ open: "09:00", close: "14:30", label: "9:00am – 2:30pm" }],
  },
  { day: "Saturday", short: "Sat", schema: "Saturday", sessions: [] },
  { day: "Sunday", short: "Sun", schema: "Sunday", sessions: [] },
];

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Treatments", href: "/treatments" },
  { label: "Smile Gallery", href: "/smile-gallery" },
  { label: "Our Team", href: "/our-team" },
  { label: "Our Fees", href: "/our-fees" },
  { label: "Contact", href: "/contact-us" },
];

export const BOOKING_HREF = "/contact-us#book";
