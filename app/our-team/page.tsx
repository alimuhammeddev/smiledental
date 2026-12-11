import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { team, type TeamMember } from "@/lib/team";

export const metadata = pageMetadata({
  title: "Our Team",
  description:
    "Meet the Smile on the Square team in Shipley: Clinical Dental Technicians Nick Peacock and Amanda Benson, Principal Dentist Dr Nik Stoy, dentists, hygienist and practice team.",
  path: "/our-team",
});

const groups: TeamMember["group"][] = ["Clinical Dental Technicians", "Dentists", "Hygiene & Nursing", "Practice Team"];

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title={
          <>
            Experienced hands, <em className="text-forest-600">familiar faces</em>
          </>
        }
        intro={
          <p>
            Our skilled team of Clinical Dental Technicians, dentists and a dental hygienist will provide you with a unique and
            exceptional dental experience. Registration numbers can be checked on the{" "}
            <a href={site.gdcUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-forest underline decoration-champagne underline-offset-4">
              General Dental Council register
            </a>
            .
          </p>
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
      />

      <div className="border-t border-forest/10 pb-24 lg:pb-36">
        {groups.map((g) => {
          const members = team.filter((m) => m.group === g);
          return (
            <section key={g} aria-labelledby={`g-${g.replace(/\W+/g, "-")}`} className="container-x pt-20">
              <div className="flex items-baseline justify-between border-b border-forest/15 pb-5">
                <h2 id={`g-${g.replace(/\W+/g, "-")}`} className="text-3xl text-forest sm:text-4xl">
                  {g}
                </h2>
                <span className="text-sm text-muted">{members.length}</span>
              </div>
              <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((m, i) => (
                  <Reveal as="li" key={m.slug} delay={i * 0.06}>
                    <article className="group">
                      <Link href={`/our-team/${m.slug}`} className="block">
                        <span className="relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#929296]">
                          <Image
                            src={m.photo}
                            alt={`${m.name}, ${m.role}`}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                          <span className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-forest-950/80 to-transparent p-6 pt-16 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                            <span className="flex items-center gap-2 text-sm font-semibold text-ivory">
                              View profile <ArrowUpRight className="size-4" aria-hidden />
                            </span>
                          </span>
                        </span>
                        <h3 className="mt-6 text-[1.9rem] leading-tight text-forest">{m.name}</h3>
                      </Link>
                      <p className="mt-1 text-[0.95rem] font-medium text-gold-ink">{m.role}</p>
                      <p className="mt-3 leading-relaxed text-muted">{m.intro}</p>
                      {(m.gdc || m.qualifications) && (
                        <dl className="mt-5 flex flex-wrap gap-2 text-xs">
                          {m.gdc && (
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-forest">
                              <BadgeCheck className="size-3.5 text-gold-ink" aria-hidden />
                              <dt>GDC</dt>
                              <dd className="font-semibold">{m.gdc}</dd>
                            </div>
                          )}
                          {m.qualifications && (
                            <div className="rounded-full border border-forest/15 px-3 py-1.5 text-forest">
                              <dt className="sr-only">Qualifications</dt>
                              <dd>{m.qualifications}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </article>
                  </Reveal>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <FinalCta />
    </>
  );
}
