import { Footer } from "@/components/Footer";
import { About } from "@/components/home/About";
import { Commercial } from "@/components/home/Commercial";
import { Comparison } from "@/components/home/Comparison";
import { EstimateRequest } from "@/components/home/EstimateRequest";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { HowWeWork } from "@/components/home/HowWeWork";
import { MaterialsMarquee } from "@/components/home/MaterialsMarquee";
import { Process } from "@/components/home/Process";
import { Purpose } from "@/components/home/Purpose";
import { QuoteOptions } from "@/components/home/QuoteOptions";
import { Reels } from "@/components/home/Reels";
import { Reviews } from "@/components/home/Reviews";
import { ServiceArea } from "@/components/home/ServiceArea";
import { Services } from "@/components/home/Services";
import { WhyUs } from "@/components/home/WhyUs";
import { Nav } from "@/components/Nav";
import { getContent } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const { locale, c } = await getContent();
  return pageMetadata({ locale, title: c.home.meta.title, description: c.common.meta.homeDescription, path: "/" });
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MaterialsMarquee />
        <About />
        <Services />
        <QuoteOptions />
        <HowWeWork />
        <WhyUs />
        <Process />
        <Reels />
        <Comparison />
        <Commercial />
        <Reviews />
        <ServiceArea />
        <Purpose />
        <Faq />
        <EstimateRequest />
      </main>
      <Footer />
    </>
  );
}
