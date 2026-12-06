export const metadata = { title: "Before & After" };
import GalleryView from "@/components/GalleryView";
import PageHero from "@/components/PageHero";
import TrustStrip from "@/components/TrustStrip";
import CtaBand from "@/components/CtaBand";

export default function Gallery() {
  return (
    <main>
      <PageHero
        image="hero-gallery"
        eyebrow="Our work"
        title="Before and after."
        sub="Real projects, with the case notes behind them."
      />
      <TrustStrip />
      <section className="section">
        <div className="wrap">
          <GalleryView />
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
