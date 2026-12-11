import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Smile on the Square collects, uses and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        {site.name} ({fullAddress}) is responsible for personal information collected through this website. If you have any
        questions about this policy or your information, contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or on <a href={site.phone.href}>{site.phone.display}</a>.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>When you send an enquiry through our website, we collect the details you choose to give us:</p>
        <ul>
          <li>your name, email address and, optionally, your phone number;</li>
          <li>the treatment you are enquiring about and your preferred appointment time;</li>
          <li>whether you are a new or existing patient, and any message you write;</li>
          <li>whether you would like to receive occasional updates from the practice.</li>
        </ul>
        <p>
          Please don&apos;t include detailed medical information in the enquiry form. We&apos;ll discuss your health with you
          directly and record it securely in your patient records.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use it",
    body: (
      <>
        <p>We use the information you provide to:</p>
        <ul>
          <li>respond to your enquiry and arrange an appointment;</li>
          <li>send you practice updates, only if you have asked us to.</li>
        </ul>
        <p>
          We rely on your consent, which you give when you submit the form, to respond to your enquiry. You can withdraw consent for
          marketing at any time by contacting us. We never sell your information.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <p>
        Enquiries may be delivered to us using a secure email service provider acting on our behalf. We do not share your details
        with anyone else unless the law requires us to.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry information only for as long as we need it to respond and to arrange your care. If you become a patient,
        your information will be held in your clinical records in line with our patient privacy notice.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and third-party content",
    body: (
      <p>
        This website does not use advertising or analytics cookies. Our contact page includes an embedded Google Map; Google may set
        its own cookies when the map loads, under Google&apos;s privacy policy.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under UK data protection law you have the right to:</p>
        <ul>
          <li>ask for a copy of the information we hold about you;</li>
          <li>ask us to correct or delete it;</li>
          <li>object to or restrict how we use it, and withdraw your consent;</li>
          <li>
            complain to the Information Commissioner&apos;s Office at{" "}
            <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
              ico.org.uk
            </a>
            .
          </li>
        </ul>
        <p>To exercise any of these rights, please contact the practice using the details above.</p>
      </>
    ),
  },
  {
    id: "patient-notice",
    title: "Patient privacy notice",
    body: (
      <p>
        This policy covers information collected through our website. How we handle patient records is set out in our Patient
        Privacy Notice, available from the practice on request.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Privacy Policy"
        intro={<p>How we collect, use and protect the information you share with us through this website.</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <div className="border-t border-forest/10 bg-ivory-50 py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">On this page</p>
              <ol className="mt-4 space-y-2.5 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-forest/75 hover:text-forest">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="max-w-3xl space-y-14 lg:col-span-8 lg:col-start-5 [&_a]:font-medium [&_a]:text-forest [&_a]:underline [&_a]:decoration-champagne [&_a]:underline-offset-4 [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.7em] [&_li]:before:size-1.5 [&_li]:before:rounded-full [&_li]:before:bg-champagne [&_p]:leading-relaxed [&_p+p]:mt-4 [&_ul]:my-4 [&_ul]:space-y-2">
            {sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="text-muted">
                <h2 id={`${s.id}-h`} className="mb-5 text-3xl text-forest">
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
            <p className="border-t border-forest/10 pt-8 text-sm text-muted">
              Questions? <Link href="/contact-us">Contact the practice</Link>.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
