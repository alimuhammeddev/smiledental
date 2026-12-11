import Image from "next/image";
import { Phone } from "lucide-react";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BOOKING_HREF, site } from "@/lib/site";

export function FinalCta({
  title = (
    <>
      Your new smile starts <em>with a conversation.</em>
    </>
  ),
  text = "Tell us what you'd like to change and our team will get back to you to arrange a time that suits you. Denture consultations are free.",
}: {
  title?: React.ReactNode;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain relative overflow-hidden rounded-[2rem] bg-forest text-ivory lg:rounded-[2.5rem]">
        <svg aria-hidden viewBox="0 0 600 600" className="absolute -right-40 -top-40 size-[38rem] text-champagne/25">
          <circle cx="300" cy="300" r="299" fill="none" stroke="currentColor" />
          <circle cx="300" cy="300" r="220" fill="none" stroke="currentColor" />
          <circle cx="300" cy="300" r="140" fill="none" stroke="currentColor" />
        </svg>
        <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow eyebrow-light">Book an appointment</p>
            <h2 id="cta-title" className="mt-6 text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ivory/75">{text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={BOOKING_HREF} variant="gold" arrow>
                Book an Appointment
              </ButtonLink>
              <ButtonAnchor href={site.phone.href} variant="outline-light" icon={<Phone className="size-4" aria-hidden />}>
                {site.phone.display}
              </ButtonAnchor>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative hidden lg:col-span-5 lg:block">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full">
              <Image
                src="/images/team/amanda-benson.png"
                alt="Amanda Benson, Clinical Dental Technician and Practice Manager"
                fill
                sizes="384px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-2xl bg-ivory px-5 py-4 text-forest">
              <p className="font-display text-2xl leading-none">Since 1995</p>
              <p className="mt-1 text-xs text-muted">Family-run in Shipley</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
