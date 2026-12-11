/**
 * Team members as listed on smileonthesquare.co.uk/our-team.
 * Biography text is limited to what the practice publishes.
 */

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  group: "Clinical Dental Technicians" | "Dentists" | "Hygiene & Nursing" | "Practice Team";
  gdc?: string;
  qualifications?: string;
  photo: string;
  intro: string;
  bio: string[];
  quote?: string;
};

export const team: TeamMember[] = [
  {
    slug: "nick-peacock",
    name: "Nick Peacock",
    role: "Clinical Dental Technician",
    group: "Clinical Dental Technicians",
    gdc: "156461",
    qualifications: "DipCDT (RCS Eng) 2011",
    photo: "/images/team/nick-peacock.png",
    intro: "Founder of the practice and a third-generation dental technician.",
    quote: "You could say that my destiny was already planned out for me!",
    bio: [
      "Nick founded the practice in 1995 as Direct Dentures. He is a third-generation dental technician with over 50 years of experience.",
      "In 2011 Nick received a distinction diploma in Clinical Dental Technology at The Royal College of Surgeons, the first in the UK to do so.",
    ],
  },
  {
    slug: "amanda-benson",
    name: "Amanda Benson",
    role: "Clinical Dental Technician / Practice Manager",
    group: "Clinical Dental Technicians",
    gdc: "158325",
    qualifications: "DipCDT (RCS Eng) 2013",
    photo: "/images/team/amanda-benson.png",
    intro: "A highly skilled Clinical Dental Technician with almost 30 years' experience.",
    bio: [
      "Amanda is a highly skilled Clinical Dental Technician and has almost 30 years' experience in the field.",
      "She joined the practice in 1998, managing its day-to-day activities, and gained her diploma in Clinical Dental Technology at The Royal College of Surgeons in 2013.",
      "Amanda is also the out-of-hours contact for emergency denture repairs.",
    ],
  },
  {
    slug: "dr-nik-stoy",
    name: "Dr Nik Stoy",
    role: "Principal Dentist",
    group: "Dentists",
    gdc: "252217",
    qualifications: "BDS (Newc) 2014, MFDS RCSEd 2015",
    photo: "/images/team/nik-stoy.png",
    intro: "Principal Dentist with a special interest in orthodontics and implantology.",
    bio: [
      "Born and raised in Yorkshire, Nik studied dentistry at Newcastle dental school.",
      "He joined Smile on the Square as Principal Dentist in 2020. Nik specialises in orthodontics and implantology and takes a holistic approach to dentistry.",
    ],
  },
  {
    slug: "dr-rose-marie-earnden",
    name: "Dr Rose-Marie Earnden",
    role: "Dental Surgeon",
    group: "Dentists",
    gdc: "290011",
    qualifications: "MChD BChD BSc Leeds 2020",
    photo: "/images/team/rose-marie-earnden.png",
    intro: "A dental surgeon with a passion for aesthetic and restorative dentistry.",
    quote:
      "My passion for dentistry has evolved significantly, particularly in the fields of aesthetic and restorative dentistry.",
    bio: [
      "Rose-Marie qualified from the University of Leeds and has a particular passion for aesthetic and restorative dentistry.",
    ],
  },
  {
    slug: "dr-jon-slater",
    name: "Dr Jon Slater",
    role: "Dental Surgeon",
    group: "Dentists",
    gdc: "177341",
    qualifications: "BChD Leeds 2009",
    photo: "/images/team/jon-slater.jpg",
    intro: "A Leeds graduate with two postgraduate certificates in Restorative Dentistry.",
    bio: [
      "Jon graduated from the University of Leeds in 2009 and has since completed two PGCerts in Restorative Dentistry.",
    ],
  },
  {
    slug: "catherine-atherton",
    name: "Catherine Atherton",
    role: "Dental Hygienist",
    group: "Hygiene & Nursing",
    gdc: "6705",
    qualifications: "DipDH (KCL) 2005",
    photo: "/images/team/catherine-atherton.png",
    intro: "Our dental hygienist, helping patients keep their gums healthy.",
    bio: [
      "Catherine's passion for dentistry began at a young age, and she pursued her dream by obtaining a Diploma in Dental Hygiene from King's College London in 2005.",
    ],
  },
  {
    slug: "kayleigh-lincoln",
    name: "Kayleigh Lincoln",
    role: "Lead Dental Nurse",
    group: "Hygiene & Nursing",
    gdc: "285669",
    qualifications: "National Diploma NEBDN",
    photo: "/images/team/kayleigh-lincoln.png",
    intro: "An exceptional dental nurse who plays a crucial role in our team.",
    bio: ["Kayleigh is an exceptional dental nurse who plays a crucial role in our team."],
  },
  {
    slug: "linsey-outlaw",
    name: "Linsey Outlaw",
    role: "Compliance Manager / Receptionist",
    group: "Practice Team",
    photo: "/images/team/linsey-outlaw.png",
    intro: "The first point of contact at Smile on the Square.",
    bio: [
      "Linsey is the first point of contact at Smile on the Square, and the friendly voice you are likely to hear when you call the practice.",
    ],
  },
];

export const getMember = (slug: string) => team.find((m) => m.slug === slug);
