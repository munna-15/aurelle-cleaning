import Link from "next/link";
import { ArrowRight, Clock, Navigation } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import ServiceMap from "./ServiceMap";

/** Home section: short content on the left, the dotted map (same style, smaller) on the right. */
export default function ServiceArea() {
  const city = s.city.split(",")[0];
  const { lat, lon } = s.mapCenter;
  const coords = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"}  ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? "E" : "W"}`;
  return (
    <section className="relative isolate overflow-hidden bg-ink py-14 text-white md:py-20">
      <span
        className="pointer-events-none absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-brand/40 blur-3xl"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />
      <div className="wrap grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="eyebrow !text-accent">Service area</p>
          <h2 className="h2 max-w-md !text-4xl md:!text-5xl">
            Rooted in {city}. Close to wherever you are.
          </h2>
          <p className="mt-4 max-w-md text-white/70">
            Our teams live and work across {s.region}, so arrival windows stay
            short. We cover a {s.serviceRadius} around {city}.
          </p>

          <div className="mt-6 space-y-2.5 text-sm text-white/75">
            <p className="flex items-center gap-2.5">
              <Clock size={16} className="shrink-0 text-accent" />
              Same-week availability in most areas
            </p>
            <p className="flex items-center gap-2.5">
              <Navigation size={16} className="shrink-0 text-accent" />
              No travel fee inside the radius
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/book" className="btn-primary">
              Check my address
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
            >
              Not on the list? Ask us
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <ServiceMap
          lat={lat}
          lon={lon}
          label={`${s.businessName} HQ`}
          sub={`${city} · ${coords}`}
        />
      </div>
    </section>
  );
}
