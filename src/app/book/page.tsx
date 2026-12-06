import BookingForm from "@/components/BookingForm";
import PageHero from "@/components/PageHero";
export const metadata = { title: "Book a clean" };

export default function Book() {
  return (
    <main>
      <PageHero
        image="hero-book"
        eyebrow="Book online"
        title="Book your clean in four steps."
        sub="Pick a service, choose a time and watch your price update. You pay nothing today."
      />
      <section className="wrap relative z-10 -mt-8 pb-16 md:-mt-10 md:pb-20 lg:pb-24">
        <BookingForm />
      </section>
    </main>
  );
}
