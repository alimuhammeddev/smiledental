# Smile on the Square: website

Multi-page website for Smile on the Square, 19a Kirkgate, Shipley. Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
```

Copy `.env.example` to `.env.local` and fill it in (see "Appointment enquiries" below).

## Where the content lives

All business content is in `lib/`, separate from the layout code. Each value was taken from the practice's existing website in December 2026.

| File | Contents |
| --- | --- |
| `lib/site.ts` | Address, phone numbers, email, opening hours, Google rating, navigation |
| `lib/treatments.ts` | Treatment categories, descriptions and "from" prices |
| `lib/fees.ts` | The full fee guide, exactly as published |
| `lib/team.ts` | Team members, roles, GDC numbers, qualifications and biographies |
| `lib/content.ts` | Smile gallery cases, Google reviews and FAQs |

The Google rating (5.0 from 56 reviews) is typed into `lib/site.ts` by hand and does not update itself. Check it against Google from time to time.

## Pages

`/`, `/about-us`, `/treatments`, `/treatments/{general-dentistry,dentures,cosmetic-dentistry,dental-implants}`, `/our-team`, `/our-team/[slug]`, `/our-fees`, `/smile-gallery`, `/contact-us`, `/privacy-policy`. The build also generates `sitemap.xml`, `robots.txt`, an Open Graph image and Dentist structured data (JSON-LD).

## Appointment enquiries

The practice does not use an online booking system, so "Book an Appointment" opens an enquiry form (`/contact-us#book`). The form never claims an appointment is confirmed.

- **With** `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL` set, enquiries are emailed to the practice (`app/actions.ts`).
- **Without** them, nothing is sent. The patient sees that clearly and is offered a pre-filled email and the phone number instead.

## Images

Photos in `public/images` come from the practice's current website: team portraits, treatment illustrations and before/after cases. Each before/after case was published as one stacked image; it was split into separate `-before` and `-after` files in `public/images/cases` for the comparison slider.
