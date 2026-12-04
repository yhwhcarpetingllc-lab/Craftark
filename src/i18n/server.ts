import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./config";
import { contentFor } from "./content";

/** The language of the page being rendered (from the [lang] segment). Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

/** The site copy in the current page's language. */
export async function getContent() {
  const locale = await getLocale();
  return { locale, c: contentFor(locale) };
}
