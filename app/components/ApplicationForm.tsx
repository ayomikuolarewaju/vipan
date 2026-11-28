"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const field =
  "w-full rounded-xl border-2 border-gold/40 bg-white px-4 py-3 text-base outline-none transition placeholder:text-cocoa/40 focus:border-brand focus:ring-4 focus:ring-brand/15";
const label = "mb-1.5 block text-sm font-bold";

function Radio({ name, options }: { name: string; options: string[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((o) => (
        <label
          key={o}
          className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-gold/40 bg-white px-4 py-2.5 font-medium has-checked:border-brand has-checked:bg-peach"
        >
          <input
            type="radio"
            name={name}
            value={o}
            required
            className="h-4 w-4 accent-brand"
          />
          {o}
        </label>
      ))}
    </div>
  );
}

function buildWhatsAppUrl(number: string, d: Record<string, string>) {
  const lines = [
    "*NEW APPLICATION: VIPAN Digital Empowerment & Virtual Assistance Training*",
    "",
    `Name: ${d.fullName}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email || "-"}`,
    `Age: ${d.age}`,
    `Area/Community: ${d.community}`,
    `Device: ${d.device}`,
    `Reliable internet: ${d.internet}`,
    `Can attend onboarding in Alimosho: ${d.onboarding}`,
    `Committed to all 8 weeks: Yes`,
    "",
    `Why I want to join:`,
    d.motivation,
  ];
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function ApplicationForm({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [waUrl, setWaUrl] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setMessage("");

    const data = Object.fromEntries(new FormData(form).entries()) as Record<
      string,
      string
    >;

    try {
      // 1. Validate + keep a local record of the application
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong. Please try again.");
        return;
      }

      // 2. Hand the details to WhatsApp, ready to send
      const url = buildWhatsAppUrl(whatsappNumber, data);
      form.reset();
      setWaUrl(url);
      setStatus("success");
      window.location.assign(url);
    } catch {
      setStatus("error");
      setMessage("Network problem. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border-2 border-gold bg-peach p-10 text-center shadow-lg">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-brand text-3xl text-white">
          ✓
        </div>
        <h3 className="text-2xl font-extrabold">One last step!</h3>
        <p className="mx-auto mt-3 max-w-md text-lg">
          WhatsApp should open with your application ready. Tap{" "}
          <strong>Send</strong> to complete it. Your application is only
          received once the message is sent.
        </p>
        <p className="mt-5 text-sm">
          WhatsApp didn&apos;t open?{" "}
          <a
            href={waUrl}
            className="font-bold text-brand underline underline-offset-2"
          >
            Tap here to open it again
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border-2 border-gold/50 bg-peach/60 p-6 shadow-lg sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={label}>Full name *</label>
          <input id="fullName" name="fullName" required maxLength={100} autoComplete="name" className={field} placeholder="e.g. Adaeze Okafor" />
        </div>

        <div>
          <label htmlFor="phone" className={label}>Phone / WhatsApp number *</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} placeholder="e.g. 08012345678" />
        </div>

        <div>
          <label htmlFor="email" className={label}>Email (optional)</label>
          <input id="email" name="email" type="email" maxLength={120} autoComplete="email" className={field} placeholder="you@example.com" />
        </div>

        <div>
          <label htmlFor="age" className={label}>Age *</label>
          <input id="age" name="age" type="number" required min={10} max={99} inputMode="numeric" className={field} placeholder="e.g. 22" />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="community" className={label}>Your area / community in Lagos *</label>
          <input id="community" name="community" required maxLength={100} className={field} placeholder="e.g. Egbeda, Ipaja, Igando" />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="device" className={label}>What device will you use for the training? *</label>
          <select id="device" name="device" required defaultValue="" className={field}>
            <option value="" disabled>Select one</option>
            <option>Smartphone</option>
            <option>Computer (laptop or desktop)</option>
            <option>Both</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <span className={label}>Do you have reliable internet access? *</span>
          <Radio name="internet" options={["Yes", "Sometimes", "No"]} />
        </div>

        <div className="sm:col-span-2">
          <span className={label}>Can you attend the physical onboarding in Alimosho, Lagos? *</span>
          <Radio name="onboarding" options={["Yes", "No"]} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="motivation" className={label}>
            Why do you want to join, and what do you hope to do with these skills? *
          </label>
          <textarea id="motivation" name="motivation" required minLength={20} maxLength={800} rows={5} className={field} placeholder="Tell us a little about yourself and your goals…" />
        </div>

        <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
          <input type="checkbox" name="commit" required className="mt-1 h-5 w-5 accent-brand" />
          <span className="font-medium">
            I commit to completing the weekly assignments for all 8 weeks. *
          </span>
        </label>

        {/* Honeypot: hidden from people, bots tend to fill it */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-6 rounded-xl bg-alert/10 px-4 py-3 font-semibold text-alert">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 w-full rounded-full bg-brand px-8 py-4 text-lg font-extrabold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Preparing…" : "Submit Application"}
      </button>
      <p className="mt-3 text-center text-sm text-cocoa/70">
        After you submit, WhatsApp will open with your details. Tap Send to
        complete your application.
      </p>
    </form>
  );
}