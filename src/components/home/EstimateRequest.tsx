"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { MAX_FILES, MAX_TOTAL_BYTES } from "@/lib/estimate";
import { services } from "@/lib/services";
import { contact } from "@/lib/site";
import { ArrowButton, CheckItem, Eyebrow } from "../ui";

const roles = ["Property manager", "General contractor", "Homeowner", "Business owner"];
const needs = ["Installation only", "Supply & install", "Not sure yet"];
const propertyTypes = ["House", "Apartment / condo", "Multifamily", "Office", "Retail", "Other"];
// Budget ranges are a suggestion; the Figma file only shows "Not sure yet".
const budgets = ["Not sure yet", "Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+"];

const field =
  "h-[47px] w-full rounded-[3px] border border-line bg-cream px-[15px] text-[16px] text-ink placeholder:text-[#8c8c8c] focus:border-forest focus:outline-none";
const label = "mb-[5px] block text-[13px] leading-[20.1px] font-semibold";
const groupLabel = "mb-2.5 block text-[13px] leading-[20.1px] font-semibold tracking-[1px] text-muted uppercase";

function ChipGroup({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset>
      <legend className={groupLabel}>{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label
            key={o}
            className="flex cursor-pointer items-center gap-2 rounded-[3px] border border-line px-[15px] py-[10px] text-[15px] leading-[23.2px] font-medium transition-colors hover:border-forest has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-forest"
          >
            <input type="radio" name={name} value={o} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Field({ id, text, children, className = "" }: { id: string; text: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      {children}
    </div>
  );
}

/** Phone photos run 3–12 MB; re-encode them to a ~2000px JPEG so a handful fit in one request. */
async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type)) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file; // the browser can't decode it (e.g. HEIC outside Safari): send the original
  }
}

const errorText: Record<string, string> = {
  too_many_files: `Please attach up to ${MAX_FILES} files.`,
  files_too_large: "Those files are too large to send together. Try fewer photos, or email them to us.",
  file_type: "Photos (JPG, PNG, HEIC) and PDF plans only, please.",
  missing_fields: "Please add your name, phone, and a valid email.",
};

export function EstimateRequest() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [fileCount, setFileCount] = useState(0);

  function showError(code: string) {
    setError(errorText[code] ?? "We couldn’t send your request just now. Please try again, or call us.");
    setStatus("error");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const body = new FormData(form);
    const picked = body.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
    if (picked.length > MAX_FILES) return showError("too_many_files");

    setStatus("sending");
    const files = await Promise.all(picked.map(shrinkImage));
    if (files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL_BYTES) return showError("files_too_large");
    body.delete("files");
    files.forEach((f) => body.append("files", f, f.name));
    body.set("page", window.location.pathname);

    try {
      const res = await fetch("/api/estimate", { method: "POST", body });
      const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!result?.ok) return showError(result?.error ?? "upstream");
      setStatus("sent");
    } catch {
      showError("network");
    }
  }

  const sending = status === "sending";

  return (
    <section id="estimate" className="scroll-mt-6 pt-18 lg:pt-[102px] pb-18 lg:pb-[103px]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_653px] lg:gap-14">
        <div>
          <Eyebrow>Request an estimate</Eyebrow>
          <h2 className="h-section-sm mt-4 max-w-[330px]">Tell us about your project.</h2>
          <p className="mt-4 max-w-[398px] text-[17px] leading-[26.4px] text-muted">
            The more we know, the more accurate your estimate. Photos and plans help.
          </p>
          <ul className="mt-6 flex flex-col gap-3 text-[17px] leading-[27px]">
            <CheckItem tone="dark">Free estimate, no obligation</CheckItem>
            <CheckItem tone="dark">Scope, materials, and dates in writing</CheckItem>
            <CheckItem tone="dark">Install only or supply &amp; install</CheckItem>
          </ul>
          <div className="mt-[30px] max-w-[483px] rounded-[4px] bg-white px-[22px] py-[19px]">
            <p className="text-[15px] leading-6 text-muted">Prefer to talk?</p>
            <a href={contact.phoneHref} className="mt-1 block text-[20px] leading-[31px] font-bold hover:text-forest">
              {contact.phone}
            </a>
            <p className="mt-1 text-[15px] leading-6 text-muted">
              <a href={`mailto:${contact.email}`} className="hover:text-ink">
                {contact.email}
              </a>{" "}
              · New Jersey
            </p>
          </div>
        </div>

        <div className="rounded-[4px] bg-white p-5 sm:p-10">
          {status === "sent" ? (
            <div role="status" className="grid min-h-[400px] place-content-center text-center">
              <p className="text-[28px] leading-[1.1] font-bold tracking-[-0.5px]">Thanks, we got your request.</p>
              <p className="mx-auto mt-3 max-w-[360px] text-[16px] leading-[25px] text-muted">
                We’ll review your project and come back with a clear scope and estimate.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-busy={sending} className="flex flex-col gap-6">
              {/* Honeypot: invisible to people, filled in by spam bots */}
              <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <ChipGroup name="role" legend="I am a" options={roles} />
              <ChipGroup name="need" legend="I need" options={needs} />

              <div className="grid gap-x-[15px] gap-y-[17px] sm:grid-cols-2">
                <Field id="service" text="Service">
                  <select id="service" name="service" className={field} defaultValue="Installation">
                    <option>Installation</option>
                    {services.map((s) => (
                      <option key={s.slug}>{s.title}</option>
                    ))}
                  </select>
                </Field>
                <Field id="property" text="Property type">
                  <select id="property" name="property" className={field}>
                    {propertyTypes.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Field>
                <Field id="area" text="Approx. area (sq ft)">
                  <input id="area" name="area" type="number" min={0} inputMode="numeric" placeholder="e.g. 850" className={field} />
                </Field>
                <Field id="zip" text="Project ZIP code">
                  <input
                    id="zip"
                    name="zip"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    pattern="[0-9]{5}"
                    placeholder="e.g. 07030"
                    className={field}
                  />
                </Field>
                <Field id="budget" text="Budget range" className="sm:col-span-2">
                  <select id="budget" name="budget" className={field}>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </Field>
                <Field id="details" text="Project details" className="sm:col-span-2">
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    placeholder="Rooms or units, current floor, timeline, anything we should know"
                    className={`${field} h-auto py-3 leading-[21px]`}
                  />
                </Field>
                <Field id="files" text="Photos or plans (optional)" className="sm:col-span-2">
                  <input
                    id="files"
                    name="files"
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    aria-describedby="files-hint"
                    onChange={(e) => setFileCount(e.currentTarget.files?.length ?? 0)}
                    className="block w-full text-[13px] text-muted file:mr-3 file:rounded-[3px] file:border-0 file:bg-cream file:px-3 file:py-2 file:font-semibold file:text-ink"
                  />
                  <p id="files-hint" className={`mt-1.5 text-[13px] leading-[19px] ${fileCount > MAX_FILES ? "text-[#b3261e]" : "text-muted"}`}>
                    {fileCount > MAX_FILES
                      ? `${fileCount} files selected. Please choose up to ${MAX_FILES}.`
                      : `Up to ${MAX_FILES} files. Photos are resized automatically before sending.`}
                  </p>
                </Field>
                <Field id="name" text="Name">
                  <input id="name" name="name" autoComplete="name" required className={field} />
                </Field>
                <Field id="phone" text="Phone">
                  <input id="phone" name="phone" type="tel" autoComplete="tel" required className={field} />
                </Field>
                <Field id="email" text="Email" className="sm:col-span-2">
                  <input id="email" name="email" type="email" autoComplete="email" required className={field} />
                </Field>
              </div>

              {status === "error" && (
                <p role="alert" className="rounded-[3px] border border-[#e8b4ae] bg-[#fbeeec] px-4 py-3 text-[15px] leading-[22px] text-[#8c1d18]">
                  {error}{" "}
                  <a href={contact.phoneHref} className="font-semibold underline">
                    Call {contact.phone}
                  </a>
                </p>
              )}

              <div className="flex flex-col-reverse gap-4 pt-[18px] sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[14px] leading-[22px] text-muted">We use your details only to prepare your estimate.</p>
                <ArrowButton type="submit" disabled={sending}>
                  {sending ? "Sending…" : "Send My Request"}
                </ArrowButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
