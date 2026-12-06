import Legal from "@/components/Legal";
import { siteConfig as s } from "@/config/siteConfig";
export const metadata = { title: "Privacy policy" };
export default function Privacy() {
  return (
    <Legal title="Privacy policy.">
      <p>{s.businessName} respects your privacy. This policy explains what we collect when you request a quote, book a clean or contact us, and how we use it.</p>
      <h2>What we collect</h2>
      <p>Your name, email, phone number, service address, property details and any notes you choose to share, such as access instructions.</p>
      <h2>How we use it</h2>
      <p>Only to quote, schedule and deliver your cleaning service, to contact you about it, and to improve our service. We never sell your data.</p>
      <h2>Who we share it with</h2>
      <p>Only providers we need to run the service, such as email, scheduling and payment tools, and the cleaners assigned to your home.</p>
      <h2>Your choices</h2>
      <p>You can ask to see, correct or delete your data at any time. Email {s.email} and we will respond within 30 days.</p>
      <h2>Contact</h2>
      <p>{s.businessName}, {s.address}.</p>
    </Legal>
  );
}
