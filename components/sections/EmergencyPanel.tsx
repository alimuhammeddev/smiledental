import { Clock, Phone, Siren, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

/** Clearly separates emergency denture repairs from out-of-hours dental emergencies. */
export function EmergencyPanel({ id = "emergency" }: { id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bg-sand/70 py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Emergency care</p>
          <h2 id={`${id}-title`} className="mt-5 text-[2.5rem] leading-[1.04] text-forest sm:text-5xl">
            Broken denture or dental pain? <em className="text-forest-600">We&apos;re here.</em>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            Denture repairs are seen the same day at the practice, with no appointment needed during opening hours. For anything
            else urgent during the day, call the practice on{" "}
            <a href={site.phone.href} className="font-semibold text-forest underline decoration-champagne underline-offset-4">
              {site.phone.display}
            </a>
            .
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          <Reveal delay={0.05} className="flex flex-col rounded-[1.75rem] bg-forest p-8 text-ivory">
            <div className="flex items-center justify-between">
              <Wrench className="size-6 text-champagne" aria-hidden />
              <span className="rounded-full border border-ivory/20 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-champagne-200">
                Same day
              </span>
            </div>
            <h3 className="mt-8 text-3xl">Emergency denture repairs</h3>
            <ul className="mt-5 space-y-2.5 text-[0.93rem] text-ivory/75">
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
                Express one-hour service for basic repairs, from £85
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
                Walk in during opening hours, no appointment needed
              </li>
            </ul>
            <div className="mt-auto pt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-ivory/55">Out of hours: call Amanda Benson</p>
              <a
                href={site.emergencyDenture.href}
                className="group mt-2 inline-flex items-center gap-3 font-display text-[2.1rem] leading-none text-ivory"
              >
                <Phone className="size-5 text-champagne transition-transform group-hover:-rotate-12" aria-hidden />
                <span className="border-b border-champagne/50 group-hover:border-champagne">{site.emergencyDenture.display}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col rounded-[1.75rem] border border-forest/15 bg-ivory-50 p-8">
            <div className="flex items-center justify-between">
              <Siren className="size-6 text-gold-ink" aria-hidden />
              <span className="rounded-full border border-forest/15 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-forest/70">
                Out of hours
              </span>
            </div>
            <h3 className="mt-8 text-3xl text-forest">Dental emergencies</h3>
            <p className="mt-5 text-[0.93rem] leading-relaxed text-muted">
              For urgent dental problems outside our opening hours, such as pain, swelling or a damaged tooth, use the out-of-hours
              dental emergency number.
            </p>
            <div className="mt-auto pt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Out-of-hours dental line</p>
              <a
                href={site.emergencyDental.href}
                className="group mt-2 inline-flex items-center gap-3 font-display text-[2.1rem] leading-none text-forest"
              >
                <Phone className="size-5 text-gold-ink transition-transform group-hover:-rotate-12" aria-hidden />
                <span className="border-b border-forest/30 group-hover:border-forest">{site.emergencyDental.display}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
