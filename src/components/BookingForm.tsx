"use client";
import { useState, type ReactNode } from "react";
import { Check, CheckCircle2, Phone, ShieldCheck, Clock, Leaf } from "lucide-react";
import { siteConfig as s, type Frequency } from "@/config/siteConfig";
import { icons } from "@/components/icons";
import { submitLead } from "@/lib/submitLead";

type F = {
  service: number; property: string; beds: number; baths: number; freq: Frequency;
  addons: string[]; access: string; pets: string; notes: string;
  date: string; slot: string;
  name: string; email: string; phone: string; address: string; zip: string; source: string; consent: boolean;
};
type Errs = Partial<Record<keyof F, string>>;

const properties = ["Apartment / flat", "House", "Townhouse", "Office / commercial", "Rental / Airbnb"];
const freqs: [Frequency, string][] = [["oneTime", "One-time"], ["weekly", "Weekly"], ["biWeekly", "Every 2 weeks"]];
const accessOpts = ["I will be home", "Key or lockbox", "Door code or concierge"];
const petOpts = ["No pets", "Dog", "Cat", "Other pets"];
const slots: [string, string, string][] = [["morning", "Morning", "8am to 12pm"], ["afternoon", "Afternoon", "12pm to 4pm"], ["evening", "Evening", "4pm to 7pm"]];
const sources = ["Google search", "Friend or family", "Social media", "Property manager", "Other"];
const stepNames = ["Service", "Extras", "Schedule", "Details"];

const empty: F = { service: 0, property: properties[0], beds: 2, baths: 1, freq: "oneTime", addons: [], access: accessOpts[0], pets: petOpts[0], notes: "", date: "", slot: "", name: "", email: "", phone: "", address: "", zip: "", source: sources[0], consent: false };

const Pills = ({ options, value, onPick, label }: { options: [string, string][]; value: string; onPick: (v: string) => void; label: string }) => (
  <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
    {options.map(([k, l]) => <button type="button" role="radio" aria-checked={value === k} key={k} onClick={() => onPick(k)}
      className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${value === k ? "bg-ink text-white" : "bg-soft text-ink hover:bg-soft/70"}`}>{l}</button>)}
  </div>
);
const Group = ({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) => (
  <div><p className="font-semibold">{title}</p>{hint && <p className="mb-3 text-sm text-ink/60">{hint}</p>}<div className={hint ? "" : "mt-3"}>{children}</div></div>
);

function priceOf(f: F) {
  const svc = s.services[f.service];
  const addons = f.addons.reduce((t, n) => t + (s.addOns.find((a) => a.name === n)?.price ?? 0), 0);
  const raw = svc.from + Math.max(0, f.beds - 1) * s.pricing.perBedroom + Math.max(0, f.baths - 1) * s.pricing.perBathroom + addons;
  const disc = s.pricing.frequencyDiscount[f.freq];
  return { price: Math.round(raw * (1 - disc)), disc };
}
const prettyDate = (d: string) => d ? new Date(d + "T12:00:00").toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long" }) : "";

function Summary({ f }: { f: F }) {
  const { price, disc } = priceOf(f);
  const slot = slots.find((x) => x[0] === f.slot);
  const rows: [string, string][] = [
    ["Service", s.services[f.service].title], ["Property", `${f.property}, ${f.beds} bed, ${f.baths} bath`],
    ["Frequency", freqs.find((x) => x[0] === f.freq)![1]],
  ];
  if (f.addons.length) rows.push(["Extras", f.addons.join(", ")]);
  if (f.date) rows.push(["When", `${prettyDate(f.date)}${slot ? `, ${slot[1].toLowerCase()}` : ""}`]);
  return (
    <aside className="rounded-xl bg-ink p-7 text-white lg:sticky lg:top-28">
      <h3 className="font-display text-2xl font-light">Your booking</h3>
      <dl className="mt-5 space-y-3 border-t border-white/15 pt-5 text-sm">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-white/60">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl>
      <div className="mt-6 border-t border-white/15 pt-5">
        <p className="text-sm text-white/60">Estimated price</p>
        <p className="font-display text-5xl font-light" aria-live="polite">{s.currency}{price}</p>
        {disc > 0 && <p className="mt-2 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink">{Math.round(disc * 100)}% recurring discount applied</p>}
        <p className="mt-3 text-xs text-white/60">An estimate based on your answers. We confirm the final price before your clean. You pay nothing now.</p>
      </div>
      <ul className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm text-white/85">
        <li className="flex gap-3"><Clock size={16} className="mt-0.5 shrink-0 text-accent" />24-hour re-clean guarantee</li>
        <li className="flex gap-3"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" />Bonded, insured, background-checked</li>
        <li className="flex gap-3"><Leaf size={16} className="mt-0.5 shrink-0 text-accent" />Non-toxic, pet-safe products</li>
      </ul>
      <a href={`tel:${s.phoneHref}`} className="btn-outline-light mt-7 w-full"><Phone size={16} />Prefer to talk? {s.phone}</a>
    </aside>
  );
}

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<F>(empty);
  const [errs, setErrs] = useState<Errs>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const up = <K extends keyof F>(k: K, v: F[K]) => setF((p) => ({ ...p, [k]: v }));
  const text = (k: "name" | "email" | "phone" | "address" | "zip" | "notes") => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => up(k, e.target.value);
  const toggle = (n: string) => up("addons", f.addons.includes(n) ? f.addons.filter((x) => x !== n) : [...f.addons, n]);
  const today = new Date().toISOString().slice(0, 10);

  const validate = (): boolean => {
    const e: Errs = {};
    if (step === 2) { if (!f.date) e.date = "Choose a date."; else if (f.date < today) e.date = "Choose a date from today onwards."; if (!f.slot) e.slot = "Choose an arrival window."; }
    if (step === 3) {
      if (!f.name.trim()) e.name = "Enter your name.";
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
      if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number.";
      if (!f.address.trim()) e.address = "Enter the service address.";
      if (!f.zip.trim()) e.zip = "Enter your ZIP or postcode.";
      if (!f.consent) e.consent = "Please agree so we can contact you about this booking.";
    }
    setErrs(e); return Object.keys(e).length === 0;
  };
  const next = async () => {
    if (!validate()) return;
    if (step < 3) { setStep(step + 1); return; }
    setBusy(true); setFailed(false);
    const { price } = priceOf(f); const slot = slots.find((x) => x[0] === f.slot);
    const ok = await submitLead("booking", {
      name: f.name, email: f.email, phone: f.phone, address: f.address, zip: f.zip,
      service: s.services[f.service].title, property: f.property, bedrooms: f.beds, bathrooms: f.baths,
      frequency: freqs.find((x) => x[0] === f.freq)![1], extras: f.addons, access: f.access, pets: f.pets,
      date: f.date, window: slot ? `${slot[1]} (${slot[2]})` : "", estimate: `${s.currency}${price}`, notes: f.notes, heardFrom: f.source,
    });
    setBusy(false);
    if (ok) setDone(true); else setFailed(true);
  };
  const Err = ({ k }: { k: keyof F }) => errs[k] ? <p role="alert" className="mt-1.5 text-sm text-red-600">{errs[k]}</p> : null;

  if (done) {
    const { price } = priceOf(f); const slot = slots.find((x) => x[0] === f.slot);
    return (
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <div className="card p-8 md:p-12">
          <CheckCircle2 className="text-accent" size={44} />
          <h2 className="mt-5 font-display text-4xl font-light">Request received, {f.name.split(" ")[0]}.</h2>
          <p className="mt-3 max-w-lg text-ink/70">We will email {f.email} within one business hour to confirm your {s.services[f.service].title.toLowerCase()} on {prettyDate(f.date)} ({slot?.[1].toLowerCase()}) and your final price. Your estimate is {s.currency}{price}.</p>
          <p className="mt-6 text-sm text-ink/60">Need to change something? Call {s.phone} and mention your name and ZIP or postcode.</p>
        </div>
        <Summary f={f} />
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      <div className="card p-6 md:p-10">
        <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Booking steps">
          {stepNames.map((n, i) => (
            <li key={n} aria-current={i === step ? "step" : undefined}>
              <div className={`h-1 rounded-full ${i <= step ? "bg-ink" : "bg-ink/10"}`} />
              <p className={`mt-2 flex items-center gap-1.5 text-xs font-semibold sm:text-sm ${i === step ? "text-ink" : "text-ink/50"}`}>{i < step ? <Check size={14} strokeWidth={3} className="text-accent" /> : <span>{i + 1}.</span>}{n}</p>
            </li>))}
        </ol>

        <div className="space-y-8">
          {step === 0 && <>
            <Group title="What do you need cleaned?">
              <div className="grid gap-3 sm:grid-cols-2">{s.services.map((v, i) => { const I = icons[v.icon]; const on = f.service === i; return (
                <button type="button" key={v.title} aria-pressed={on} onClick={() => up("service", i)} className={`flex items-start gap-3 rounded-lg border p-4 text-left transition ${on ? "border-ink bg-soft ring-1 ring-ink" : "border-ink/15 hover:border-ink/40"}`}>
                  <I size={20} className="mt-0.5 shrink-0 text-brand" /><span><b className="block">{v.title}</b><span className="text-sm text-ink/60">From {s.currency}{v.from}</span></span></button>); })}</div>
            </Group>
            <Group title="Property type"><Pills label="Property type" options={properties.map((p) => [p, p])} value={f.property} onPick={(v) => up("property", v)} /></Group>
            <div className="grid gap-8 sm:grid-cols-2">
              <Group title="Bedrooms"><Pills label="Bedrooms" options={["1", "2", "3", "4", "5", "6"].map((n) => [n, n])} value={String(f.beds)} onPick={(v) => up("beds", +v)} /></Group>
              <Group title="Bathrooms"><Pills label="Bathrooms" options={["1", "2", "3", "4"].map((n) => [n, n])} value={String(f.baths)} onPick={(v) => up("baths", +v)} /></Group>
            </div>
            <Group title="How often?" hint="Weekly saves 15%, every two weeks saves 10%."><Pills label="Frequency" options={freqs} value={f.freq} onPick={(v) => up("freq", v as Frequency)} /></Group>
          </>}

          {step === 1 && <>
            <Group title="Add any extras" hint="Optional. Prices are added to your estimate.">
              <div className="grid gap-3 sm:grid-cols-2">{s.addOns.map((a) => { const on = f.addons.includes(a.name); return (
                <label key={a.name} className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-4 transition ${on ? "border-ink bg-soft ring-1 ring-ink" : "border-ink/15 hover:border-ink/40"}`}>
                  <span className="flex items-center gap-3"><input type="checkbox" className="h-4 w-4 accent-[var(--brand)]" checked={on} onChange={() => toggle(a.name)} />{a.name}</span><b className="text-sm">+{s.currency}{a.price}</b></label>); })}</div>
            </Group>
            <Group title="How will we get in?"><Pills label="Access" options={accessOpts.map((a) => [a, a])} value={f.access} onPick={(v) => up("access", v)} /></Group>
            <Group title="Any pets at home?"><Pills label="Pets" options={petOpts.map((a) => [a, a])} value={f.pets} onPick={(v) => up("pets", v)} /></Group>
            <label className="block font-semibold">Anything we should know?<span className="mb-2 block text-sm font-normal text-ink/60">Parking, alarm codes, areas to focus on or avoid.</span>
              <textarea className="input min-h-28 font-normal" value={f.notes} onChange={text("notes")} /></label>
          </>}

          {step === 2 && <>
            <label className="block font-semibold">Preferred date<input type="date" min={today} className="input mt-2 max-w-xs font-normal" value={f.date} onChange={(e) => up("date", e.target.value)} /><Err k="date" /></label>
            <Group title="Arrival window" hint="Your team arrives within the window and messages you on the way.">
              <div className="grid gap-3 sm:grid-cols-3">{slots.map(([k, l, t]) => { const on = f.slot === k; return (
                <button type="button" key={k} aria-pressed={on} onClick={() => up("slot", k)} className={`rounded-lg border p-4 text-left transition ${on ? "border-ink bg-soft ring-1 ring-ink" : "border-ink/15 hover:border-ink/40"}`}><b className="block">{l}</b><span className="text-sm text-ink/60">{t}</span></button>); })}</div>
              <Err k="slot" />
            </Group>
            <p className="rounded-lg bg-soft p-4 text-sm text-ink/70">Your first choice is not guaranteed until we confirm. If it is taken, we will offer the nearest alternative.</p>
          </>}

          {step === 3 && <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold">Full name<input className="input mt-1.5 font-normal" autoComplete="name" value={f.name} onChange={text("name")} /><Err k="name" /></label>
              <label className="block text-sm font-semibold">Email<input type="email" className="input mt-1.5 font-normal" autoComplete="email" value={f.email} onChange={text("email")} /><Err k="email" /></label>
              <label className="block text-sm font-semibold">Phone<input type="tel" className="input mt-1.5 font-normal" autoComplete="tel" value={f.phone} onChange={text("phone")} /><Err k="phone" /></label>
              <label className="block text-sm font-semibold">ZIP or postcode<input className="input mt-1.5 font-normal" autoComplete="postal-code" value={f.zip} onChange={text("zip")} /><Err k="zip" /></label>
            </div>
            <label className="block text-sm font-semibold">Service address<input className="input mt-1.5 font-normal" autoComplete="street-address" value={f.address} onChange={text("address")} /><Err k="address" /></label>
            <Group title="How did you hear about us?"><Pills label="Source" options={sources.map((x) => [x, x])} value={f.source} onPick={(v) => up("source", v)} /></Group>
            <div><label className="flex cursor-pointer items-start gap-3 text-sm"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--brand)]" checked={f.consent} onChange={(e) => up("consent", e.target.checked)} />I agree to be contacted about this booking by email, phone or text. We never share your details.</label><Err k="consent" /></div>
          </>}
        </div>

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-ink/10 pt-6">
          {step > 0 ? <button type="button" onClick={() => { setErrs({}); setStep(step - 1); }} className="btn-ghost">Back</button> : <span />}
          <button type="button" onClick={next} disabled={busy} className="btn-dark disabled:opacity-60">{busy ? "Sending..." : step === 3 ? "Request booking" : "Continue"}</button>
        </div>
        {failed && <p role="alert" className="mt-4 text-sm text-red-600">Something went wrong. Please try again or call {s.phone}.</p>}
      </div>
      <Summary f={f} />
    </div>
  );
}
