export const metadata = { title: "About Us" };
import { siteConfig as s } from "@/config/siteConfig";
import Placeholder from "@/components/Placeholder";
import PageHero from "@/components/PageHero";
import TrustStrip from "@/components/TrustStrip";
import CtaBand from "@/components/CtaBand";

export default function About() {
  const city = s.city.split(",")[0];
  return (
    <main>
      <PageHero
        image="hero-about"
        eyebrow="About us"
        title="Clean homes start with people you trust."
        sub={`Our mission is to give ${s.region} families and businesses their time back, with a team that treats every space like its own.`}
      />
      <TrustStrip />

      <section className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="h2">Hotel-grade standards, neighbourhood service.</h2>
            <div className="mt-6 space-y-4 text-lg text-ink/70">
              <p>
                {s.businessName} started with a simple idea: homes in {city} deserve the same careful reset a good hotel gives a room, without the hassle of finding, vetting and supervising a cleaner.
              </p>
              <p>
                Every cleaner on our team is background-checked, trained on our scorecard and insured. You get the same people, the same checklist and the same standard on every visit.
              </p>
            </div>
          </div>
          <Placeholder
            file="team"
            name="Whole team in uniform, natural light"
            size="1600x700px"
            ratio="aspect-[4/3] lg:aspect-[4/5]"
            className="!rounded-3xl"
          />
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap">
          <p className="eyebrow">Vetting</p>
          <h2 className="h2 max-w-2xl">Our five-step vetting process.</h2>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {s.vetting.map((v, i) => (
              <li key={v.title} className="relative overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_1px_2px_rgba(10,27,42,.04)]">
                <span className="font-display text-5xl font-light text-accent">{i + 1}</span>
                <h3 className="mt-3 font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">The people</p>
          <h2 className="h2">Meet the team.</h2>
          <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {s.team.map((m, n) => (
              <div key={m.name} className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
                <Placeholder
                  file={`team-${n + 1}`}
                  name={`${m.name}, ${m.role}`}
                  size="800x1000px"
                  ratio="aspect-[4/5]"
                  className="!rounded-none"
                />
                <div className="p-4 md:p-6">
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-sm font-medium text-brand">{m.role}</p>
                  <p className="mt-2 hidden text-sm text-ink/70 sm:block">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand soft />
    </main>
  );
}
