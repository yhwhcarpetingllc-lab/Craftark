import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Interactions } from "@/components/motion/Interactions";
import { SmoothScroll } from "@/components/motion/MotionProvider";
import { INTRO_KEY } from "@/components/motion/constants";
import { Preloader } from "@/components/motion/Preloader";
import { contact, SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Professional flooring installation, removal, and repair for property managers, contractors, and homeowners across New Jersey, New York, and Pennsylvania. Install only, or supply and install.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "YHWH TRUERISE | Flooring Installation in NJ, NY & PA",
    template: "%s",
  },
  description,
  applicationName: "YHWH TRUERISE",
  openGraph: {
    type: "website",
    siteName: "YHWH TRUERISE",
    locale: "en_US",
    title: "YHWH TRUERISE | Flooring Installation in NJ, NY & PA",
    description,
    images: [{ url: "/img/hero.webp", alt: "Finished hardwood floor in a modern living room" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#263028",
  // Lets the mobile CTA bar pad itself clear of the iPhone home indicator (env(safe-area-inset-bottom))
  viewportFit: "cover",
};

// Structured data so search engines understand the business and its service area.
// TODO: add telephone and address once the real contact details are confirmed.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "YHWH TRUERISE",
  description,
  url: SITE_URL,
  email: contact.email,
  areaServed: ["New Jersey", "New York", "Pennsylvania"],
  image: `${SITE_URL}/img/hero.webp`,
};

// Runs before first paint: enables JS-only start states and decides whether the intro plays.
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js","no-curtain");try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("${INTRO_KEY}"))d.classList.add("is-loading");}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React hydrates */}
      <body className="min-h-full font-sans" suppressHydrationWarning>
        <Preloader />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Interactions />
        {children}
      </body>
    </html>
  );
}
