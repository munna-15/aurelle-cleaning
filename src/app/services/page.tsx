export const metadata = { title: "Services & Pricing" };
import Link from "next/link";
import { Check } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import { icons } from "@/components/icons";
import Checklist from "@/components/Checklist";
import Placeholder from "@/components/Placeholder";
import PageHero from "@/components/PageHero";
import TrustStrip from "@/components/TrustStrip";
import Tiers from "@/components/Tiers";
import CtaBand from "@/components/CtaBand";

export default function Services() {
  return (
    <main>
      <PageHero
        image="hero-services"
        eyebrow="Services"
        title="Services, scopes and prices."
        sub="Clear scopes and clear prices for every kind of space."
      />
      <TrustStrip />

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">What we clean</p>
          <h2 className="h2 max-w-2xl">Every kind of space, one standard.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {s.services.map((v, i) => {
              const I = icons[v.icon];
              return (
                <article
                  key={v.title}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-layered transition duration-300 hover:-translate-y-1"
                >
                  <div className="relative">
                    <Placeholder
                      file={`service-${i + 1}`}
                      name={`${v.title} in action`}
                      size="1200x900px"
                      ratio="aspect-[4/3]"
                      className="!rounded-none"
                    />
                    <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-white/90 text-brand shadow-sm backdrop-blur">
                      <I size={22} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="font-display text-2xl font-light">{v.title}</h3>
                    <p className="mt-2 text-ink/70">{v.blurb}</p>
                    <ul className="mt-5 space-y-2.5 text-sm">
                      {v.includes?.map((x) => (
                        <li key={x} className="flex gap-2.5">
                          <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent" />
                          {x}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-5">
                        <p className="text-sm text-ink/60">
                          From{" "}
                          <b className="font-display text-3xl font-light text-ink">
                            {s.currency}
                            {v.from}
                          </b>
                        </p>
                        <Link href="/book" className="btn-dark !px-5 !py-2.5">
                          Book
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Pricing</p>
              <h2 className="h2">Pricing tiers.</h2>
            </div>
            <p className="max-w-sm text-ink/70">
              Starting prices for a standard home. Your exact estimate updates as you choose size, frequency and extras.
            </p>
          </div>
          <div className="mt-14">
            <Tiers />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Extras</p>
            <h2 className="h2">Add-ons.</h2>
            <p className="mt-5 max-w-sm text-ink/70">
              Add any of these to a booking and the estimate updates instantly. Everything is priced upfront.
            </p>
            <Link href="/book" className="btn-dark mt-8">
              Build my booking
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-layered">
            {s.addOns.map((a) => (
              <div key={a.name} className="flex items-center justify-between gap-4 border-b border-ink/10 px-6 py-5 last:border-b-0 md:px-8">
                <span className="flex items-center gap-3">
                  <Check size={16} strokeWidth={3} className="shrink-0 text-accent" />
                  {a.name}
                </span>
                <span className="rounded-full bg-soft px-3.5 py-1 text-sm font-semibold">
                  +{s.currency}
                  {a.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.6fr] lg:gap-16">
          <div>
            <p className="eyebrow">What is included</p>
            <h2 className="h2">Room by room, nothing skipped.</h2>
            <p className="mt-5 max-w-sm text-ink/70">
              Every team follows the same written checklist and messages you a photo summary when they finish.
            </p>
          </div>
          <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-layered md:p-8">
            <Checklist />
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
