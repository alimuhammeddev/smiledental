import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, Star } from "lucide-react";
import { Logo } from "./Logo";
import { fullAddress, mainNav, mapsDirectionsUrl, openingHours, site } from "@/lib/site";
import { treatmentCategories } from "@/lib/treatments";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-ivory/80">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ivory/65">
              Beautiful handcrafted dentures and first-class dentistry in the heart of Shipley, caring for patients since 1995.
            </p>
            <a
              href={site.rating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-ivory/15 px-4 py-2.5 text-sm transition-colors hover:border-champagne"
            >
              <span className="flex text-champagne" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </span>
              <span>
                <strong className="text-ivory">{site.rating.value}</strong> on Google · {site.rating.count} reviews
              </span>
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-[1fr_1fr_1.4fr] lg:col-span-6">
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-200">Practice</h2>
              <ul className="mt-5 space-y-3 text-[0.92rem]">
                {mainNav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="hover:text-ivory">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-200">Treatments</h2>
              <ul className="mt-5 space-y-3 text-[0.92rem]">
                {treatmentCategories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/treatments/${c.slug}`} className="hover:text-ivory">
                      {c.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/treatments/dentures#repairs" className="hover:text-ivory">
                    Denture Repairs
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-200">Opening hours</h2>
              <dl className="mt-5 space-y-2.5 text-[0.88rem]">
                {openingHours.slice(0, 5).map((d) => (
                  <div key={d.day} className="flex justify-between gap-3">
                    <dt className="text-ivory/60">{d.short}</dt>
                    <dd className="text-right">
                      {d.sessions.map((s) => (
                        <span key={s.label} className="block whitespace-nowrap">
                          {s.label}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
                <div className="flex justify-between gap-3">
                  <dt className="text-ivory/60">Sat – Sun</dt>
                  <dd>Closed</dd>
                </div>
              </dl>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-champagne-200">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-[0.92rem]">
              <li>
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-ivory">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
                  <span>{fullAddress}</span>
                </a>
              </li>
              <li>
                <a href={site.phone.href} className="flex gap-3 hover:text-ivory">
                  <Phone className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-ivory">
                  <Mail className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="mt-7 space-y-3 border-t border-ivory/10 pt-6 text-[0.88rem]">
              <p>
                <span className="block text-ivory/55">Emergency denture repairs (out of hours)</span>
                <a href={site.emergencyDenture.href} className="font-semibold text-ivory hover:text-champagne-200">
                  {site.emergencyDenture.display}
                </a>
              </p>
              <p>
                <span className="block text-ivory/55">Dental emergencies (out of hours)</span>
                <a href={site.emergencyDental.href} className="font-semibold text-ivory hover:text-champagne-200">
                  {site.emergencyDental.display}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-[0.8rem] text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="hover:text-ivory">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/our-fees" className="hover:text-ivory">
                Fees
              </Link>
            </li>
            <li>
              <a href={site.gdcUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                General Dental Council
              </a>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-ivory">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
