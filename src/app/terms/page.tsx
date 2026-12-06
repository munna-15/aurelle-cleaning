import Legal from "@/components/Legal";
import { siteConfig as s } from "@/config/siteConfig";
export const metadata = { title: "Terms of service" };
export default function Terms() {
  return (
    <Legal title="Terms of service.">
      <p>By booking with {s.businessName} you agree to these terms.</p>
      <h2>Quotes and pricing</h2>
      <p>Prices on this site are estimates based on the details you give us. We confirm the final price before every clean, and it will not change without your agreement.</p>
      <h2>Our guarantee</h2>
      <p>If you are not happy, tell us within 24 hours and we will re-clean the affected areas at no charge.</p>
      <h2>Cancellations</h2>
      <p>Cancel or reschedule at least 24 hours before your appointment to avoid a fee. Late cancellations may be charged up to 50% of the booked price.</p>
      <h2>Access and safety</h2>
      <p>Please make sure our team can safely access your space, and tell us about pets, alarms or anything fragile. We are bonded and insured; breakages caused by our team are covered by our policy.</p>
      <h2>Contact</h2>
      <p>Questions? Email {s.email} or call {s.phone}.</p>
    </Legal>
  );
}
