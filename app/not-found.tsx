import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-32 lg:py-44">
      <div className="container-x max-w-3xl text-center">
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="mt-6 text-6xl text-forest sm:text-7xl">
          This page seems to have <em>slipped</em>.
        </h1>
        <p className="mt-6 text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact-us" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
