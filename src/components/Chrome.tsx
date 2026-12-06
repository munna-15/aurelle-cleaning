"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import {
  Phone,
  Menu,
  X,
  Mail,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  MessageCircle,
} from "lucide-react";

import { FaInstagram, FaFacebookF } from "react-icons/fa6";

import { siteConfig as s } from "@/config/siteConfig";

const nav = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/gallery", "Our work"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
];

const Mark = ({ size = 40 }: { size?: number }) => {
  const g = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden
      className="shrink-0 drop-shadow-sm"
    >
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--brand)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-dark)" }} />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${g})`} />
      <rect
        x=".5"
        y=".5"
        width="39"
        height="39"
        rx="10.5"
        fill="none"
        stroke="#fff"
        strokeOpacity=".2"
      />
      <path
        d="M11.5 30 20 9.5 28.5 30"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 20Q20.9 23.6 24 24.5 20.9 25.4 20 29 19.1 25.4 16 24.5 19.1 23.6 20 20Z"
        fill="var(--accent)"
      />
    </svg>
  );
};

/** Transparent over the dark page opening, then a calm frosted bar once scrolled.
 *  The bar never changes height: only the slim top strip slides away (GPU transform) and the
 *  background fades in, with no border, so nothing jumps or flickers while it animates. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const path = usePathname();
  useEffect(() => {
    // Small hysteresis so the bar never flickers when sitting right at the threshold.
    const f = () => setSolid((prev) => (prev ? window.scrollY > 8 : window.scrollY > 32));
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open]);
  const light = !solid;
  const ease = "ease-[cubic-bezier(.22,.8,.24,1)]";
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-transform duration-[650ms] ${ease} will-change-transform ${solid ? "-translate-y-10 md:-translate-y-11" : "translate-y-0"}`}
      >
        {/* Top strip: fixed height, slides up out of view with the whole header */}
        <div className="h-10 bg-ink text-white md:h-11">
          <div className="wrap flex h-full items-center justify-center gap-x-8 text-[13px] md:justify-between md:text-sm">
            <span className="flex items-center gap-x-6">
              <span>100% satisfaction guarantee</span>
              <span className="hidden items-center gap-1.5 sm:inline-flex">
                <ShieldCheck size={16} className="text-accent" />
                Insured &amp; background-checked
              </span>
              <span className="hidden items-center gap-1.5 md:inline-flex">
                <MapPin size={16} className="text-accent" />
                Serving {s.city}
              </span>
            </span>
            <a
              href={`tel:${s.phoneHref}`}
              className="hidden items-center gap-1.5 font-semibold md:inline-flex"
            >
              <Phone size={15} />
              {s.phone}
            </a>
          </div>
        </div>
        {/* Main bar: constant height. Background and shadow fade in; no border at any point. */}
        <div
          className={`relative isolate h-[76px] transition-colors duration-500 ${light ? "text-white" : "text-ink"}`}
        >
          <div
            aria-hidden
            className={`absolute inset-0 -z-10 bg-paper/85 shadow-[0_18px_40px_-24px_rgba(10,27,42,.45)] backdrop-blur-xl transition-opacity duration-[650ms] ${ease} ${solid ? "opacity-100" : "opacity-0"}`}
          />
          <div className="wrap grid h-full grid-cols-[auto_1fr_auto] items-center gap-6">
            <Link
              href="/"
              className={`flex items-center gap-2.5 whitespace-nowrap font-display text-2xl font-medium transition-[text-shadow] duration-500 ${light ? "[text-shadow:0_1px_14px_rgba(10,27,42,.5)]" : "[text-shadow:none]"}`}
            >
              <Mark />
              {s.businessName}
            </Link>
            <nav
              aria-label="Main"
              className="hidden justify-self-center xl:block"
            >
              <ul
                className={`flex items-center gap-1 rounded-full p-1.5 text-[15px] font-medium backdrop-blur-md transition-colors duration-500 ${light ? "bg-ink/45" : "bg-ink/[.05]"}`}
              >
                {nav.map(([h, l]) => (
                  <li key={h}>
                    <Link
                      href={h}
                      aria-current={path === h ? "page" : undefined}
                      className={`block rounded-full px-5 py-2.5 transition-colors duration-300 ${path === h ? (light ? "bg-white text-ink" : "bg-ink text-white") : light ? "text-white hover:bg-white/15" : "text-ink/75 hover:bg-ink/5"}`}
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-4 justify-self-end">
              <a
                href={`tel:${s.phoneHref}`}
                className={`hidden items-center gap-2 text-[15px] font-semibold transition-[text-shadow] duration-500 xl:flex ${light ? "[text-shadow:0_1px_14px_rgba(10,27,42,.5)]" : "[text-shadow:none]"}`}
              >
                <Phone size={16} />
                {s.phone}
              </a>
              <Link
                href="/book"
                className="btn-primary hidden !px-7 !py-3 text-[15px] xl:inline-flex"
              >
                Book now
              </Link>
              <button
                className={`grid h-12 w-12 place-items-center rounded-full transition-colors duration-500 xl:hidden ${light ? "bg-white/10 hover:bg-white/20" : "bg-ink/[.06] hover:bg-ink/10"}`}
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer: slides in from the right. Kept outside <header> so backdrop-blur cannot trap it. */}
      <div
        className={`fixed inset-0 z-50 transition-[visibility] duration-500 xl:hidden ${open ? "visible" : "invisible"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-ink p-7 text-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <span
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            aria-hidden
          />
          <div className="relative flex items-center justify-between">
            <span className="flex items-center gap-2.5 font-display text-lg">
              <Mark />
              {s.businessName}
            </span>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X size={20} />
            </button>
          </div>
          <nav aria-label="Mobile" className="relative mt-10 flex-1">
            {nav.map(([h, l], i) => (
              <Link
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
                className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-light transition duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"} ${path === h ? "text-accent" : ""}`}
              >
                {l}
                {path === h && (
                  <span className="h-2 w-2 rounded-full bg-accent" />
                )}
              </Link>
            ))}
          </nav>
          <div className="relative mt-8 space-y-3">
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Book now
            </Link>
            <a href={`tel:${s.phoneHref}`} className="btn-outline-light w-full">
              <Phone size={16} />
              {s.phone}
            </a>
            <p className="pt-3 text-center text-xs text-white/50">
              {s.hours[0].days}, {s.hours[0].time}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

export function WhatsAppButton() {
  if (!s.social.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${s.social.whatsapp}?text=${encodeURIComponent(`Hi ${s.businessName}, I would like a cleaning quote.`)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-layered transition hover:scale-105 xl:bottom-6 xl:right-6"
    >
      <MessageCircle size={26} />
    </a>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/10 bg-paper/95 p-3 backdrop-blur xl:hidden">
      <a href={`tel:${s.phoneHref}`} className="btn-ghost">
        <Phone size={16} />
        Call now
      </a>
      <Link href="/book" className="btn-primary">
        Book now
      </Link>
    </div>
  );
}


export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-center text-white/70 xl:pb-10 xl:pt-20">
      <div className="wrap grid justify-items-center gap-10 md:grid-cols-2 md:justify-items-start md:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col items-center md:items-start">
          <p className="flex items-center justify-center gap-2.5 font-display text-2xl text-white">
            <Mark />
            {s.businessName}
          </p>

          <p className="mt-4 max-w-xs text-sm leading-relaxed">{s.tagline}</p>

          <p className="mt-6 flex items-center justify-center gap-2 text-sm">
            <Mail size={14} />
            {s.email}
          </p>

          <p className="mt-2 flex items-center justify-center gap-2 text-sm">
            <Phone size={14} />
            {s.phone}
          </p>

          <ul className="mt-6 flex items-center gap-3">
            {(
              [
                [s.social.instagram, FaInstagram , "Instagram"],
                [s.social.facebook, FaFacebookF, "Facebook"],
                [s.social.google, Star, "Google reviews"],
              ] as const
            )
              .filter(([href]) => href)
              .map(([href, I, name]) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10 hover:text-white"
                  >
                    <I size={16} />
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <p className="mb-4 font-semibold text-white">Explore</p>
          <ul className="space-y-2.5 text-sm">
            {nav.map(([h, l]) => (
              <li key={h}>
                <Link href={h} className="transition-colors hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <p className="mb-4 flex items-center justify-center gap-2 font-semibold text-white">
            <MapPin size={15} />
            Areas we serve
          </p>
          <ul className="space-y-2.5 text-sm">
            {s.serviceAreas.slice(0, 6).map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <p className="mb-4 flex items-center justify-center gap-2 font-semibold text-white">
            <Clock size={15} />
            Opening hours
          </p>
          <ul className="space-y-3 text-sm">
            {s.hours.map((h) => (
              <li key={h.days}>
                <span className="text-white">{h.days}</span>
                <br />
                {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center text-xs text-white/50 md:mt-16 md:flex-row md:justify-between md:text-left">
        <p>
          © {new Date().getFullYear()} {s.businessName}. All rights reserved.
          <span className="mt-1 block md:inline md:before:mx-2 md:before:content-['·']">
            {s.license}
          </span>
        </p>

        <p className="flex justify-center gap-5">
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-white">
            Terms
          </Link>
        </p>
      </div>
    </footer>
  );
}
