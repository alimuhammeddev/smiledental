import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/interactive/EnquiryForm";
import { EmergencyPanel } from "@/components/sections/EmergencyPanel";
import { ButtonAnchor } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, mapsDirectionsUrl, mapsEmbedUrl, openingHours, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us & Book an Appointment",
  description:
    "Contact Smile on the Square, 19a Kirkgate, Shipley BD18 3QW. Call 01274 597966 or send an appointment enquiry. Emergency denture repairs out of hours: 07540 294330.",
  path: "/contact-us",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & booking"
        title={
          <>
            Let&apos;s arrange <em className="text-forest-600">your visit</em>
          </>
        }
        intro={<p>Call, email or send us an enquiry below. Our team will get back to you to arrange an appointment at a time that suits you.</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      >
        <ButtonAnchor href={site.phone.href} icon={<Phone className="size-4" aria-hidden />}>
          Call {site.phone.display}
        </ButtonAnchor>
        <ButtonAnchor href={`mailto:${site.email}`} variant="outline" icon={<Mail className="size-4" aria-hidden />}>
          Email us
        </ButtonAnchor>
      </PageHero>

      <section id="book" aria-labelledby="book-title" className="border-t border-forest/10 bg-ivory-50 py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Appointment enquiry</p>
              <h2 id="book-title" className="mt-5 text-4xl text-forest sm:text-5xl">
                Request an appointment
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                Tell us a little about what you need. Fields marked * are required. For urgent denture repairs, simply walk in during
                opening hours.
              </p>
            </Reveal>
            <Reveal delay={0.05} className="mt-10">
              <EnquiryForm tone="card" />
            </Reveal>
          </div>

          <aside className="space-y-6 lg:col-span-5" aria-label="Practice details">
            <Reveal delay={0.1} className="rounded-[1.75rem] bg-forest p-8 text-ivory">
              <h2 className="text-3xl">Visit the practice</h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-champagne" aria-hidden />
                  <address className="not-italic leading-relaxed text-ivory/85">
                    {site.name}
                    <br />
                    {site.address.line1}
                    <br />
                    {site.address.town}, {site.address.postcode}
                  </address>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-1 size-5 shrink-0 text-champagne" aria-hidden />
                  <a href={site.phone.href} className="font-display text-2xl hover:text-champagne-200">
                    {site.phone.display}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 size-5 shrink-0 text-champagne" aria-hidden />
                  <a href={`mailto:${site.email}`} className="break-all hover:text-champagne-200">
                    {site.email}
                  </a>
                </li>
              </ul>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-3 text-sm font-semibold text-forest hover:bg-white"
              >
                <Navigation className="size-4" aria-hidden /> Get directions
              </a>
            </Reveal>

            <Reveal delay={0.15} className="rounded-[1.75rem] border border-forest/10 bg-ivory p-8">
              <h2 className="text-3xl text-forest">Opening hours</h2>
              <table className="mt-6 w-full text-[0.95rem]">
                <caption className="sr-only">Opening hours</caption>
                <tbody className="divide-y divide-forest/10">
                  {openingHours.map((d) => (
                    <tr key={d.day}>
                      <th scope="row" className="py-3 text-left font-medium text-forest">
                        {d.day}
                      </th>
                      <td className="py-3 text-right text-muted">
                        {d.sessions.length ? d.sessions.map((s) => <span key={s.label} className="block">{s.label}</span>) : "Closed"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs text-muted">The practice closes for lunch between 1:00pm and 2:00pm, Monday to Thursday.</p>
            </Reveal>
          </aside>
        </div>
      </section>

      <section aria-labelledby="map-title" className="py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Find us</p>
              <h2 id="map-title" className="mt-4 text-4xl text-forest sm:text-5xl">
                In the heart of Shipley
              </h2>
            </div>
            <p className="text-muted">{fullAddress}</p>
          </div>
          <Reveal className="mt-10 overflow-hidden rounded-[2rem] border border-forest/10">
            <iframe
              title={`Map showing ${site.name}, ${fullAddress}`}
              src={mapsEmbedUrl}
              className="block h-[26rem] w-full grayscale-[40%] lg:h-[32rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      <EmergencyPanel />
    </>
  );
}
