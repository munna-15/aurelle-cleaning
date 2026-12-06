export const metadata = { title: "Contact" };
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";

export default function Contact() {
  return (
    <main>
      <PageHero
        image="hero-contact"
        title="Let&rsquo;s talk about your space."
        sub="Send us a message and a real person replies within one business hour."
      />

      {/* Contact details + form, overlapping the dark opening. Nothing follows the form. */}
      <section className="wrap relative z-10 -mt-10 pb-20 md:-mt-14 md:pb-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:items-stretch">
          <aside className="rounded-xl bg-ink p-8 text-white shadow-layered md:p-10">
            <h2 className="font-display text-3xl font-light">
              Contact details
            </h2>
            <ul className="mt-8 space-y-7">
              <li className="flex gap-4">
                <Phone size={20} className="mt-1 shrink-0 text-accent" />
                <div>
                  <p className="text-sm text-white/60">Call us</p>
                  <a
                    href={`tel:${s.phoneHref}`}
                    className="text-lg font-semibold"
                  >
                    {s.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail size={20} className="mt-1 shrink-0 text-accent" />
                <div>
                  <p className="text-sm text-white/60">Email</p>
                  <a
                    href={`mailto:${s.email}`}
                    className="break-all text-lg font-semibold"
                  >
                    {s.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin size={20} className="mt-1 shrink-0 text-accent" />
                <div>
                  <p className="text-sm text-white/60">
                    Office (by appointment)
                  </p>
                  <p className="text-lg font-semibold">{s.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock size={20} className="mt-1 shrink-0 text-accent" />
                <div className="w-full">
                  <p className="text-sm text-white/60">Opening hours</p>
                  <div className="mt-1 space-y-1 text-sm">
                    {s.hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4">
                        <span>{h.days}</span>
                        <span className="text-white/70">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </aside>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
