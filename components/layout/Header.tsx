"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, Wrench, X } from "lucide-react";
import { Logo } from "./Logo";
import { buttonClasses } from "@/components/ui/Button";
import { BOOKING_HREF, mainNav, site } from "@/lib/site";
import { treatmentCategories } from "@/lib/treatments";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (reset during render when the route changes)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setTreatmentsOpen(false);
  }

  // Lock scroll and support Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>

      {/* Emergency strip */}
      <div className="bg-forest-950 text-ivory/85">
        <div className="container-x flex h-10 items-center justify-between gap-4 text-[0.78rem]">
          <p className="flex min-w-0 items-center gap-2">
            <Wrench aria-hidden className="size-3.5 shrink-0 text-champagne" />
            <span className="truncate">
              <span className="hidden sm:inline">Emergency denture repairs, seen same day. </span>
              <span className="sm:hidden">Denture repairs: </span>
              Out of hours{" "}
              <a href={site.emergencyDenture.href} className="font-semibold text-ivory underline-offset-4 hover:underline">
                {site.emergencyDenture.display}
              </a>
            </span>
          </p>
          <div className="hidden items-center gap-6 md:flex">
            <span className="text-ivory/60">19a Kirkgate, Shipley</span>
            <a href={`mailto:${site.email}`} className="hover:text-ivory">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
          scrolled || open
            ? "border-b border-forest/10 bg-ivory shadow-[0_1px_0_rgba(31,58,50,0.04)]"
            : "border-b border-transparent bg-ivory"
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-[4.5rem]" : "h-[5.5rem]"}`}>
          <Logo />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {mainNav.slice(1).map((item) =>
                item.href === "/treatments" ? (
                  <li
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setTreatmentsOpen(true)}
                    onMouseLeave={() => setTreatmentsOpen(false)}
                  >
                    <div className="flex items-center">
                      <NavLink href={item.href} active={isActive(item.href)}>
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        aria-expanded={treatmentsOpen}
                        aria-controls="treatments-menu"
                        aria-label="Show treatment categories"
                        onClick={() => setTreatmentsOpen((v) => !v)}
                        className="-ml-2 rounded-full p-1.5 text-forest/60 hover:text-forest"
                      >
                        <ChevronDown className={`size-4 transition-transform duration-300 ${treatmentsOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {treatmentsOpen && (
                        <motion.div
                          id="treatments-menu"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
                          onKeyDown={(e) => e.key === "Escape" && setTreatmentsOpen(false)}
                        >
                          <div className="grid grid-cols-2 gap-1 rounded-2xl border border-forest/10 bg-ivory-50 p-3 shadow-[0_24px_60px_-30px_rgba(15,31,26,0.35)]">
                            {treatmentCategories.map((c) => (
                              <Link
                                key={c.slug}
                                href={`/treatments/${c.slug}`}
                                className="group rounded-xl p-4 transition-colors hover:bg-sand/60"
                              >
                                <span className="font-display text-xl text-forest">{c.name}</span>
                                <span className="mt-1 block text-[0.8rem] leading-snug text-muted">{c.kicker}</span>
                              </Link>
                            ))}
                            <Link
                              href="/treatments"
                              className="col-span-2 mt-1 rounded-xl bg-forest px-4 py-3 text-center text-sm font-semibold text-ivory hover:bg-forest-700"
                            >
                              View all treatments
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={item.href}>
                    <NavLink href={item.href} active={isActive(item.href)}>
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phone.href}
              className="hidden items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-forest hover:text-forest-600 2xl:flex"
            >
              <Phone aria-hidden className="size-4 text-gold-ink" />
              {site.phone.display}
            </a>
            <span className="hidden sm:block">
              <Link href={BOOKING_HREF} className={buttonClasses("primary", "whitespace-nowrap !px-5 !py-3")}>
                Book an Appointment
              </Link>
            </span>
            <a
              href={site.phone.href}
              aria-label={`Call ${site.phone.display}`}
              className="grid size-11 place-items-center rounded-full border border-forest/15 text-forest sm:hidden"
            >
              <Phone className="size-[1.1rem]" />
            </a>
            <button
              ref={menuButton}
              type="button"
              className="grid size-11 place-items-center rounded-full bg-forest text-ivory xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-ivory xl:hidden"
              style={{ top: menuTop }}
            >
              <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
                <ul className="divide-y divide-forest/10 border-y border-forest/10">
                  {mainNav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className="flex items-baseline justify-between py-4 font-display text-[2rem] leading-none text-forest"
                      >
                        {item.label}
                        <span className="font-sans text-xs tracking-[0.2em] text-gold-ink">0{i + 1}</span>
                      </Link>
                      {item.href === "/treatments" && (
                        <ul className="-mt-1 grid grid-cols-2 gap-2 pb-4">
                          {treatmentCategories.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={`/treatments/${c.slug}`}
                                onClick={() => setOpen(false)}
                                className="block rounded-lg bg-sand/60 px-3 py-2.5 text-sm font-medium text-forest"
                              >
                                {c.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-8 grid gap-3">
                  <Link href={BOOKING_HREF} onClick={() => setOpen(false)} className={buttonClasses("primary", "w-full")}>
                    Book an Appointment
                  </Link>
                  <a href={site.phone.href} className={buttonClasses("outline", "w-full")}>
                    <Phone className="size-4" /> Call {site.phone.display}
                  </a>
                </div>
                <div className="mt-8 rounded-2xl bg-forest p-5 text-ivory">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-200">Emergencies</p>
                  <p className="mt-3 text-sm text-ivory/80">
                    Denture repairs, out of hours:{" "}
                    <a href={site.emergencyDenture.href} className="font-semibold text-ivory underline">
                      {site.emergencyDenture.display}
                    </a>
                  </p>
                  <p className="mt-1 text-sm text-ivory/80">
                    Dental emergencies, out of hours:{" "}
                    <a href={site.emergencyDental.href} className="font-semibold text-ivory underline">
                      {site.emergencyDental.display}
                    </a>
                  </p>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative inline-flex whitespace-nowrap rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors ${
        active ? "text-forest" : "text-forest/70 hover:text-forest"
      }`}
    >
      {children}
      <span
        aria-hidden
        className={`absolute inset-x-3 bottom-0.5 h-px origin-left bg-champagne transition-transform duration-500 ease-[var(--ease-soft)] ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </Link>
  );
}
