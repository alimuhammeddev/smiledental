import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck, GraduationCap } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import { BOOKING_HREF, SITE_URL, site } from "@/lib/site";
import { getMember, team } from "@/lib/team";

export function generateStaticParams() {
  return team.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/our-team/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = getMember(slug);
  if (!m) return {};
  return pageMetadata({
    title: `${m.name}, ${m.role}`,
    description: `${m.name}, ${m.role} at Smile on the Square in Shipley.${m.gdc ? ` GDC ${m.gdc}.` : ""} ${m.intro}`,
    path: `/our-team/${m.slug}`,
  });
}

export default async function MemberPage({ params }: PageProps<"/our-team/[slug]">) {
  const { slug } = await params;
  const m = getMember(slug);
  if (!m) notFound();

  const idx = team.indexOf(m);
  const prev = team[(idx - 1 + team.length) % team.length];
  const next = team[(idx + 1) % team.length];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: m.name,
          jobTitle: m.role,
          image: `${SITE_URL}${m.photo}`,
          worksFor: { "@id": `${SITE_URL}/#practice` },
          ...(m.qualifications ? { hasCredential: m.qualifications } : {}),
        }}
      />
      <section className="pb-24 pt-10 lg:pb-32 lg:pt-14">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-[0.8rem] text-muted">
            <ol className="flex flex-wrap gap-1.5">
              <li>
                <Link href="/" className="hover:text-forest">Home</Link> /
              </li>
              <li>
                <Link href="/our-team" className="hover:text-forest">Our Team</Link> /
              </li>
              <li aria-current="page" className="text-forest">{m.name}</li>
            </ol>
          </nav>

          <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-[#929296]">
                <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:pt-10">
              <p className="eyebrow">{m.group}</p>
              <h1 className="mt-6 text-[3rem] leading-[1] text-forest sm:text-6xl lg:text-7xl">{m.name}</h1>
              <p className="mt-4 text-lg font-medium text-gold-ink">{m.role}</p>

              {m.quote && (
                <blockquote className="mt-10 border-l-2 border-champagne pl-6 font-display text-[1.7rem] italic leading-snug text-forest">
                  “{m.quote}”
                </blockquote>
              )}

              <div className="prose-soft mt-10 max-w-2xl text-[1.05rem] leading-relaxed text-muted">
                {m.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-forest/10 sm:grid-cols-2">
                {m.gdc && (
                  <div className="bg-ivory-50 p-6">
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      <BadgeCheck className="size-4 text-gold-ink" aria-hidden /> GDC registration
                    </dt>
                    <dd className="mt-2 font-display text-3xl text-forest">{m.gdc}</dd>
                    <dd className="mt-1 text-sm">
                      <a href={site.gdcUrl} target="_blank" rel="noopener noreferrer" className="text-forest underline decoration-champagne underline-offset-4">
                        Check the GDC register
                      </a>
                    </dd>
                  </div>
                )}
                {m.qualifications && (
                  <div className="bg-ivory-50 p-6">
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      <GraduationCap className="size-4 text-gold-ink" aria-hidden /> Qualifications
                    </dt>
                    <dd className="mt-2 font-display text-2xl leading-snug text-forest">{m.qualifications}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-12">
                <ButtonLink href={BOOKING_HREF} arrow>
                  Book an appointment
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <nav aria-label="More team members" className="mt-24 grid grid-cols-2 gap-4 border-t border-forest/15 pt-8">
            <Link href={`/our-team/${prev.slug}`} className="group flex items-center gap-4">
              <ArrowLeft className="size-5 text-forest transition-transform group-hover:-translate-x-1" aria-hidden />
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-muted">Previous</span>
                <span className="font-display text-xl text-forest sm:text-2xl">{prev.name}</span>
              </span>
            </Link>
            <Link href={`/our-team/${next.slug}`} className="group flex items-center justify-end gap-4 text-right">
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-muted">Next</span>
                <span className="font-display text-xl text-forest sm:text-2xl">{next.name}</span>
              </span>
              <ArrowRight className="size-5 text-forest transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </nav>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
