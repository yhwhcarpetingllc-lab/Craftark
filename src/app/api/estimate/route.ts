/**
 * Estimate form → Google Apps Script (google-apps-script/estimate-intake.gs), which appends a row to the
 * Google Sheet and stores any photos/plans in Google Drive.
 *
 * Env: GOOGLE_SCRIPT_URL (the web app's /exec URL) and GOOGLE_SCRIPT_SECRET (same value as the script's SECRET).
 */

import { MAX_FILES, MAX_TOTAL_BYTES } from "@/lib/estimate";
import { defaultLocale, isLocale, localeInfo } from "@/i18n/config";

const TEXT_FIELDS = {
  role: 60,
  need: 60,
  service: 100,
  property: 60,
  area: 12,
  zip: 10,
  budget: 40,
  details: 4000,
  name: 120,
  phone: 40,
  email: 160,
  page: 200,
} as const;

const ALLOWED_TYPES = /^(image\/(jpeg|png|webp|gif|heic|heif)|application\/pdf)$/;

function fail(status: number, error: string) {
  return Response.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  const url = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.GOOGLE_SCRIPT_SECRET;
  if (!url || !secret) {
    console.error("Estimate form: GOOGLE_SCRIPT_URL / GOOGLE_SCRIPT_SECRET are not set");
    return fail(503, "not_configured");
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "bad_request");
  }

  // Honeypot: hidden from people, bots fill it in. Pretend it worked so they don't retry.
  if (String(form.get("website") ?? "").trim()) return Response.json({ ok: true });

  const data: Record<string, string> = {};
  for (const [key, max] of Object.entries(TEXT_FIELDS)) {
    data[key] = String(form.get(key) ?? "").trim().slice(0, max);
  }
  // The language the form was filled in, written for the sheet as "Spanish (ES)"
  const locale = String(form.get("locale") ?? "");
  const info = localeInfo[isLocale(locale) ? locale : defaultLocale];
  data.language = `${info.english} (${info.badge})`;

  if (!data.name || !data.phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return fail(400, "missing_fields");
  }

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) return fail(413, "too_many_files");
  if (files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL_BYTES) return fail(413, "files_too_large");
  if (files.some((f) => !ALLOWED_TYPES.test(f.type))) return fail(415, "file_type");

  const encoded = await Promise.all(
    files.map(async (f) => ({
      name: f.name,
      type: f.type,
      data: Buffer.from(await f.arrayBuffer()).toString("base64"),
    })),
  );

  try {
    // Apps Script answers with a redirect to the result; fetch follows it.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, data, files: encoded }),
      signal: AbortSignal.timeout(45_000),
    });
    const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!result?.ok) {
      console.error("Estimate form: Apps Script rejected the request", res.status, result?.error);
      return fail(502, "upstream");
    }
  } catch (err) {
    console.error("Estimate form: could not reach Apps Script", err);
    return fail(502, "upstream");
  }

  return Response.json({ ok: true });
}
