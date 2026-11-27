// Save as: app/api/apply/route.ts
import { NextResponse } from "next/server";

const PHONE_RE = /^(?:\+?234|0)([789][01]\d{8})$/;
const DEVICES = ["Smartphone", "Computer (laptop or desktop)", "Both"];
const INTERNET = ["Yes", "Sometimes", "No"];
const YES_NO = ["Yes", "No"];

// Very small in-memory rate limit (per server instance). Good enough to
// slow down casual spam; the honeypot and duplicate-phone check do the rest.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) =>
  String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!isRecord(body)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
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
  if (!INTERNET.includes(internet)) return bad("Please answer the internet question.");
  if (!YES_NO.includes(onboarding)) return bad("Please answer the onboarding question.");
  if (motivation.length < 20)
    return bad("Please tell us a bit more about why you want to join.");
  if (body.commit !== "on" && body.commit !== true)
    return bad("Please confirm your commitment to the 8 weeks.");

  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  if (!url || !secret) {
    console.error("Missing APPS_SCRIPT_URL or APPS_SCRIPT_SECRET");
    return NextResponse.json(
      { error: "Applications are not available right now. Please try again later." },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        fullName,
        phone: "0" + phoneMatch[1], // normalised for duplicate checks
        email,
        age,
        community,
        device,
        internet,
        onboarding,
        committed: "Yes",
        motivation,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });

    const raw = await res.text();
    let result: { status?: string; message?: string } | null = null;
    try {
      result = JSON.parse(raw);
    } catch {
      /* not JSON: usually a Google sign-in or error page */
    }

    if (result?.status === "duplicate") {
      return NextResponse.json(
        { error: "This phone number has already applied. We have your application." },
        { status: 409 }
      );
    }
    if (!res.ok || result?.status !== "ok") {
      console.error(
        "Apps Script rejected application:",
        JSON.stringify({
          httpStatus: res.status,
          contentType: res.headers.get("content-type"),
          appStatus: result?.status ?? "invalid-response",
        })
      );
      return NextResponse.json(
        { error: "We couldn't save your application. Please try again." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Apps Script request failed:", err);
    return NextResponse.json(
      { error: "We couldn't save your application. Please try again." },
      { status: 502 }
    );
  }
}

function bad(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}