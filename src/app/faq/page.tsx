export const metadata = { title: "FAQ" };
import Link from "next/link";
import { Phone } from "lucide-react";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import TrustStrip from "@/components/TrustStrip";
import { siteConfig as s } from "@/config/siteConfig";

export default function FaqPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        image="hero-faq"
        eyebrow="FAQ"
        title="Questions, answered."
        sub="Everything people ask before their first clean."
      />
      <TrustStrip />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="h2 mb-10 max-w-xl">Before you book.</h2>
            <Faq />
          </div>
          <aside className="h-fit space-y-5 lg:sticky lg:top-32">
            <div className="rounded-3xl bg-ink p-7 text-white shadow-layered md:p-8">
              <h2 className="font-display text-3xl font-light">Still unsure?</h2>
              <p className="mt-3 text-white/70">Talk to a real person. We reply within one business hour.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link href="/contact" className="btn-primary">
                  Message us
                </Link>
                <a href={`tel:${s.phoneHref}`} className="btn-outline-light">
                  <Phone size={16} />
                  {s.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
