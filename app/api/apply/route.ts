// Save as: app/api/apply/route.ts
//
// Validates the application and keeps a LOCAL record in data/applications.csv
// (open it in Excel, or import it into Google Sheets: File → Import → Upload).
// The applicant's details are then sent to VIPAN on WhatsApp by the form itself.
import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const FILE = path.join(process.cwd(), "data", "applications.csv");
const HEADERS = [
  "Timestamp",
  "Full name",
  "Phone",
  "Email",
  "Age",
  "Community",
  "Device",
  "Reliable internet",
  "Can attend onboarding",
  "Committed to 8 weeks",
  "Motivation",
  "Status", // update by hand: Shortlisted / Selected / Waitlist …
];

const PHONE_RE = /^(?:\+?234|0)([789][01]\d{8})$/;
const DEVICES = ["Smartphone", "Computer (laptop or desktop)", "Both"];
const INTERNET = ["Yes", "Sometimes", "No"];
const YES_NO = ["Yes", "No"];

/* ───── tiny in-memory rate limit (per server instance) ───── */
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

/* ───── CSV helpers ───── */
function cell(v: unknown) {
  let s = String(v ?? "").replace(/\r?\n/g, " ");
  if (/^[=+\-@]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
}
// Keeps the leading 0 of phone numbers when opened in Excel / Sheets
const phoneCell = (p: string) => `"=""${p}"""`;

// Serialise writes so two submissions can't interleave
let queue: Promise<unknown> = Promise.resolve();
function enqueue<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => {});
  return run;
}

async function saveRow(r: {
  fullName: string;
  phone: string;
  email: string;
  age: number;
  community: string;
  device: string;
  internet: string;
  onboarding: string;
  motivation: string;
}): Promise<"saved" | "duplicate"> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });

  let existing = "";
  try {
    existing = await fs.readFile(FILE, "utf8");
  } catch {
    /* first submission: file doesn't exist yet */
  }

  if (existing.includes(`=""${r.phone}""`)) return "duplicate";

  const lines: string[] = [];
  if (!existing) lines.push("\uFEFF" + HEADERS.map(cell).join(",")); // BOM = Excel reads UTF-8

  const timestamp = new Date().toLocaleString("en-GB", {
    timeZone: "Africa/Lagos",
  });
  lines.push(
    [
      cell(timestamp),
      cell(r.fullName),
      phoneCell(r.phone),
      cell(r.email),
      cell(r.age),
      cell(r.community),
      cell(r.device),
      cell(r.internet),
      cell(r.onboarding),
      cell("Yes"),
      cell(r.motivation),
      cell("New"),
    ].join(",")
  );

  await fs.appendFile(FILE, lines.join("\r\n") + "\r\n", "utf8");
  return "saved";
}

const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const bad = (error: string) => NextResponse.json({ error }, { status: 400 });

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid request.");
  }

  // Honeypot: pretend success so bots don't retry
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const fullName = clean(body.fullName, 100);
  const email = clean(body.email, 120);
  const community = clean(body.community, 100);
  const motivation = clean(body.motivation, 800);
  const device = clean(body.device, 60);
  const internet = clean(body.internet, 20);
  const onboarding = clean(body.onboarding, 10);
  const age = Number(body.age);
  const phoneMatch = clean(body.phone, 20)
    .replace(/[\s-]/g, "")
    .match(PHONE_RE);

  if (fullName.length < 2) return bad("Please enter your full name.");
  if (!phoneMatch) return bad("Please enter a valid Nigerian phone number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return bad("Please enter a valid email address.");
  if (!Number.isInteger(age) || age < 10 || age > 99)
    return bad("Please enter a valid age.");
  if (community.length < 2) return bad("Please enter your area in Lagos.");
  if (!DEVICES.includes(device)) return bad("Please choose your device.");
  if (!INTERNET.includes(internet))
    return bad("Please answer the internet question.");
  if (!YES_NO.includes(onboarding))
    return bad("Please answer the onboarding question.");
  if (motivation.length < 20)
    return bad("Please tell us a bit more about why you want to join.");
  if (!body.commit) return bad("Please confirm your commitment to the 8 weeks.");

  // Bookkeeping must never stop someone from reaching WhatsApp, so a failed
  // or duplicate save still returns ok (the WhatsApp message is the application).
  try {
    const result = await enqueue(() =>
      saveRow({
        fullName,
        phone: "0" + phoneMatch[1], // normalised
        email,
        age,
        community,
        device,
        internet,
        onboarding,
        motivation,
      })
    );
    return NextResponse.json({ ok: true, duplicate: result === "duplicate" });
  } catch (err) {
    console.error("Could not write data/applications.csv:", err);
    return NextResponse.json({ ok: true, saved: false });
  }
}