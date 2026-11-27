import Image from "next/image";
import ApplicationForm from "./components/ApplicationForm";
import CurrentYear from "./components/CurrentYear";

// ─────────────────────────────────────────────────────────────
// EDIT THESE when VIPAN announces application details.
// ─────────────────────────────────────────────────────────────
const APPLY_URL = ""; // application form link, e.g. "https://forms.gle/xxxx"
const FACEBOOK_URL = ""; // e.g. "https://facebook.com/vipan"

// WhatsApp number: international format, digits only (no +, spaces, dashes).
// Nigeria example: 08012345678 becomes "2348012345678"
const WHATSAPP_NUMBER = "";
const WHATSAPP_MESSAGE =
  "Hello VIPAN, I'm interested in the free Digital Empowerment & Virtual Assistance Training Programme. Please share more details.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

// Optional hero photo. Put the file in /public and set e.g. "/hero.jpg".
// Leave empty to show the stats card instead.
const HERO_IMAGE = "";

const skills = [
  "Canva & Graphic Design",
  "Google Workspace",
  "Project Management",
  "Customer Support",
  "Social Media Management",
  "Video Editing",
  "VA Soft Skills",
  "AI Tools & Applications",
  "Copywriting",
  "SEO Basics",
  "Facebook Ads",
  "Freelancing Strategies",
  "Finding Clients",
  "Niche Selection",
  "Portfolio Building",
  "And More!",
];

const criteria = [
  "Are you genuinely interested in acquiring digital skills?",
  "Can you commit to completing weekly assignments?",
  "Do you have access to a smartphone or computer and reliable internet?",
  "Can you attend the physical onboarding in Alimosho, Lagos?",
];

/* ───────────── small building blocks ───────────── */

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        d="M7 12.5l3.2 3.2L17 9"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const ICON = {
  calendar:
    "M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  laptop: "M5 5h14v10H5zM3 19h18",
  clipboard:
    "M9 4h6v3H9zM7 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1M9 13l2 2 4-4",
  people:
    "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 8 1 8 5",
  pin: "M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};

const highlights = [
  { icon: ICON.calendar, title: "8 Weeks", text: "Structured Training" },
  { icon: ICON.laptop, title: "100% Online", text: "Study at Your Convenience" },
  { icon: ICON.clipboard, title: "Weekly Practical Exercises", text: "and Assignments" },
  { icon: ICON.people, title: "Weekly Interaction", text: "with the Trainer" },
];

function LogoDots() {
  return (
    <span className="grid grid-cols-2 gap-1" aria-hidden="true">
      <i className="h-4 w-4 rounded-full bg-gold" />
      <i className="h-4 w-4 rounded-full bg-brand" />
      <i className="h-4 w-4 rounded-full bg-brand" />
      <i className="h-4 w-4 rounded-full bg-gold" />
    </span>
  );
}

function SectionPill({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="inline-block rounded-full bg-linear-to-r from-gold-light to-gold px-7 py-2.5 text-lg font-extrabold uppercase tracking-wide text-cocoa shadow-md sm:text-xl">
      {children}
    </h2>
  );
}

function FreeBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid h-36 w-36 place-items-center rounded-full bg-brand text-center text-white shadow-xl ring-[10px] ring-gold-light sm:h-40 sm:w-40 ${className}`}
    >
      <span className="leading-none">
        <span className="block text-3xl font-extrabold sm:text-4xl">FREE</span>
        <span className="mt-1 block text-sm font-bold tracking-wide sm:text-base">
          ADMISSION
        </span>
      </span>
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.18 1.6 6L4 28l7.17-1.88a12 12 0 0 0 4.87 1.03h.01C22.68 27.15 28 21.75 28 15.12 28 8.4 22.68 3 16.04 3zm0 21.97h-.01a9.97 9.97 0 0 1-5.08-1.39l-.36-.22-4.26 1.12 1.14-4.15-.24-.38a9.93 9.93 0 0 1-1.53-5.3c0-5.5 4.5-9.97 10.03-9.97 5.52 0 10.01 4.47 10.01 9.97 0 5.5-4.5 9.97-10.03 9.97zm5.5-7.46c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.13 4.53.72.31 1.28.5 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.78-.72 2.03-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35z" />
    </svg>
  );
}

function WhatsAppButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-lg shadow-[#25D366]/30 transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] ${className}`}
    >
      <WhatsAppIcon className="h-6 w-6" />
      Chat with us on WhatsApp
    </a>
  );
}

/* ───────────── page ───────────── */

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-gold/30 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <LogoDots />
            <span className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-cocoa sm:text-xs">
                Violence Prevention &amp;
                <br />
                Awareness Network
              </span>
              <span className="block text-2xl font-extrabold tracking-tight text-brand">
                VIPAN
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <a href="#learn" className="hover:text-brand">What You&apos;ll Learn</a>
            <a href="#who" className="hover:text-brand">Who Should Apply</a>
            <a
              href="#apply"
              className="rounded-full bg-brand px-6 py-2.5 font-bold text-white shadow hover:bg-brand-dark"
            >
              How to Apply
            </a>
          </nav>
          <a
            href="#apply"
            className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white md:hidden"
          >
            Apply
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-gold/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 md:grid-cols-2 md:pt-20">
          <div>
            <h1 className="text-4xl font-extrabold uppercase leading-[1.08] text-cocoa sm:text-5xl lg:text-[3.4rem]">
              Digital Empowerment
              <br />
              &amp; Virtual Assistance
              <br />
              Training Program
            </h1>
            <p className="mt-8 inline-block rounded-[2rem] bg-linear-to-r from-brand to-gold px-7 py-4 text-xl font-bold italic leading-snug text-white shadow-lg shadow-brand/30 sm:text-2xl">
              Build In-Demand Skills,
              <br />
              Create Better Opportunities!
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#apply"
                className="rounded-full bg-brand px-8 py-4 font-bold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                How to Apply
              </a>
              <a
                href="#learn"
                className="rounded-full border-2 border-gold px-8 py-4 font-bold text-cocoa transition hover:bg-gold/20"
              >
                See what you&apos;ll learn
              </a>
            </div>
          </div>

          <div className="relative pb-10">
            {HERO_IMAGE ? (
              <div className="relative aspect-4/3 overflow-hidden rounded-3xl border-4 border-gold shadow-2xl">
                <Image
                  src={HERO_IMAGE}
                  alt="Participants learning digital skills together"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="rounded-3xl border-4 border-gold bg-peach p-8 pb-14 shadow-2xl">
                <dl className="grid grid-cols-3 divide-x divide-gold/50 text-center">
                  <div className="px-2">
                    <dt className="text-4xl font-extrabold text-brand sm:text-5xl">8</dt>
                    <dd className="mt-1 text-sm font-semibold">Weeks</dd>
                  </div>
                  <div className="px-2">
                    <dt className="text-4xl font-extrabold text-brand sm:text-5xl">20</dt>
                    <dd className="mt-1 text-sm font-semibold">Participants</dd>
                  </div>
                  <div className="px-2">
                    <dt className="text-4xl font-extrabold text-brand sm:text-5xl">100%</dt>
                    <dd className="mt-1 text-sm font-semibold">Online</dd>
                  </div>
                </dl>
                <p className="mt-8 text-center text-lg font-bold">
                  Young people &amp; young women in Alimosho, Lagos
                </p>
              </div>
            )}
            <FreeBadge className="absolute -bottom-2 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0" />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-2xl font-extrabold uppercase leading-snug text-brand sm:text-3xl">
            Your next opportunity could begin with learning a new digital skill!
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-cocoa/85">
            Are you a young person or young woman looking to acquire practical
            digital skills and explore opportunities in the digital world?
            VIPAN is offering a <strong>FREE 8-week Digital Empowerment and
            Virtual Assistance Training Programme</strong> for 20 committed
            participants.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-cocoa/85">
            From Canva and Google Workspace to Social Media Management, Video
            Editing, AI Tools, Customer Support and Freelancing Strategies, this
            programme is designed to help you develop practical skills for
            today&apos;s digital economy.
          </p>
        </div>
      </section>

      {/* WHAT YOU'LL LEARN + HIGHLIGHTS */}
      <section id="learn" className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <SectionPill>What will you learn?</SectionPill>
            <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-flow-col sm:grid-rows-8">
              {skills.map((s) => (
                <li key={s} className="flex items-center gap-3 text-lg font-medium">
                  <Check className="text-brand" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-3xl border-2 border-gold/60 bg-peach p-7 shadow-md">
              <h2 className="inline-block rounded-full bg-linear-to-r from-gold-light to-gold px-5 py-2 text-base font-extrabold uppercase tracking-wide text-cocoa">
                Programme Highlights
              </h2>
              <ul className="mt-6 space-y-5">
                {highlights.map((h) => (
                  <li key={h.title} className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-white text-brand shadow">
                      <Icon d={h.icon} className="h-8 w-8" />
                    </span>
                    <span className="leading-tight">
                      <strong className="block text-lg">{h.title}</strong>
                      <span className="text-cocoa/80">{h.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHO SHOULD APPLY + IMPORTANT NOTE */}
      <section id="who" className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <SectionPill>Who should apply?</SectionPill>
            <div className="mt-6 rounded-3xl bg-cream p-7 shadow-inner ring-1 ring-gold/30">
              <ul className="space-y-5">
                {criteria.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-lg">
                    <Check className="mt-0.5 text-brand" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="self-start overflow-hidden rounded-3xl border-2 border-peach bg-peach/60 shadow-md">
            <div className="bg-alert px-6 py-3 text-center text-lg font-extrabold uppercase tracking-wide text-white">
              Important Note
            </div>
            <div className="flex items-start gap-4 p-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-alert text-2xl font-extrabold text-white">
                !
              </span>
              <p className="text-lg leading-relaxed">
                This is <strong>not</strong> a programme for people who just
                want to register and collect a certificate. We are looking for{" "}
                <strong className="text-alert">
                  serious and committed individuals
                </strong>{" "}
                who are ready to learn, practise, complete weekly assignments
                and commit to the full eight weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION / SLOTS / HOW TO APPLY */}
      <section id="apply" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid overflow-hidden rounded-3xl bg-brown shadow-2xl md:grid-cols-3 md:divide-x md:divide-gold/60">
            <div className="flex items-center gap-4 p-8">
              <Icon d={ICON.pin} className="h-14 w-14 shrink-0 text-gold" />
              <p className="text-lg font-semibold leading-snug text-white">
                Location for Physical Onboarding:
                <span className="mt-1 block text-xl font-extrabold text-gold-light">
                  Alimosho, Lagos
                </span>
              </p>
            </div>

            <div className="flex items-center gap-4 border-t border-gold/60 p-8 md:border-t-0">
              <Icon d={ICON.people} className="h-14 w-14 shrink-0 text-gold" />
              <p className="leading-snug text-white">
                <span className="text-2xl font-extrabold text-gold-light">Only </span>
                <span className="text-4xl font-extrabold text-gold-light">20</span>
                <span className="mt-1 block text-lg font-bold">Participants</span>
                <span className="block text-base">for the First Cohort</span>
              </p>
            </div>

            <div className="border-t border-gold/60 bg-brown-dark p-8 md:border-t-0">
              <span className="inline-block rounded-full bg-white px-6 py-2 text-lg font-extrabold uppercase text-cocoa">
                How to Apply
              </span>
              <p className="mt-4 text-lg leading-snug text-white">
                Send us a message through our Facebook page or application link.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-lg font-semibold">
              Application details and commencement date will be announced
              shortly.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              {APPLY_URL && (
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-brand px-8 py-4 font-bold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  Apply Now
                </a>
              )}
              {FACEBOOK_URL && (
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-gold px-8 py-4 font-bold text-cocoa shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-light"
                >
                  Message us on Facebook
                </a>
              )}
              <WhatsAppButton />
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section id="apply-form" className="bg-white pb-24 pt-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="mb-8 text-center">
            <SectionPill>Apply now</SectionPill>
            <p className="mt-5 text-lg text-cocoa/85">
              Fill in the form below. Only 20 committed participants will be
              selected for the first cohort.
            </p>
          </div>
          <ApplicationForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t-8 border-gold bg-linear-to-r from-brand to-brand-dark text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-12 text-center md:flex-row md:text-left">
          <p className="max-w-xl text-xl font-bold italic leading-snug sm:text-2xl">
            Empowering Young People and Young Women with Practical Digital
            Skills for a Better Future.
          </p>
          <div className="text-center md:text-right">
            <p className="text-4xl font-extrabold tracking-tight">VIPAN</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide">
              Violence Prevention &amp; Awareness Network
            </p>
          </div>
        </div>
        <p className="bg-black/10 py-3 text-center text-xs">
          © <CurrentYear /> VIPAN. All rights reserved.
        </p>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with VIPAN on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 transition hover:scale-110 sm:h-16 sm:w-16"
      >
        <WhatsAppIcon className="h-8 w-8 sm:h-9 sm:w-9" />
      </a>
    </main>
  );
}