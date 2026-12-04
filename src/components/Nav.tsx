import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import { contact } from "@/lib/site";
import { NavClient } from "./NavClient";

/** Languages whose menu labels need more room: the full desktop menu waits for xl screens. */
const ROOMY = new Set(["es", "pt", "ru", "uk"]);

export async function Nav() {
  const { locale, c } = await getContent();
  const n = c.common.nav;
  return (
    <NavClient
      roomy={ROOMY.has(locale)}
      labels={{
        links: { services: n.services, supplyInstall: n.supplyInstall, commercial: n.commercial, ourWork: n.ourWork, about: n.about },
        ctaHome: n.ctaHome,
        cta: n.cta,
        mobileCtaHome: n.mobileCtaHome,
        mobileCta: n.mobileCta,
        openMenu: n.openMenu,
        closeMenu: n.closeMenu,
        orCall: n.orCall,
        call: fmt(n.call, { phone: contact.phone }),
        mainLabel: n.mainLabel,
        mobileLabel: n.mobileLabel,
        homeLabel: c.common.homeLabel,
        language: c.common.language,
      }}
    />
  );
}
