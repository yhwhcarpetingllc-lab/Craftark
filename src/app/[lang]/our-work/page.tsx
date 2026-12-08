import { Footer } from "@/components/Footer";
import { Icon, type IconName } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { RichText } from "@/components/RichText";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowButton, Eyebrow } from "@/components/ui";
import { WorkGallery } from "@/components/work/WorkGallery";
import { getContent } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { ESTIMATE_HREF } from "@/lib/site";
import { workCategories, workPhoto, workProjects } from "@/lib/work";

export async function generateMetadata() {
  const { locale, c } = await getContent();
  return pageMetadata({ locale, ...c.ourWork.meta, path: "/our-work" });
}

const commitmentIcons: IconName[] = ["document", "person", "layers", "camera-alt"];

export default async function OurWorkPage() {
  const { c } = await getContent();
  const w = c.ourWork;
  const projects = workProjects.map((p, i) => ({
    ...p,
    ...w.projects[i],
    photos: Array.from({ length: p.photos }, (_, n) => workPhoto(p.slug, n + 1)),
  }));
  // Only offer filters that have projects behind them
  const categories = workCategories.filter((cat) => workProjects.some((p) => p.category === cat));
  const commitments = c.home.commitments.map((item, i) => ({ ...item, icon: commitmentIcons[i] }));

  return (
    <>
      <Nav />
      <main>
        {/* The nav is transparent over photo heroes; this page starts on a light background, so give it a solid strip */}
        <div aria-hidden className="h-[76px] bg-ink" />

        <section className="wrap pt-14 pb-10 lg:pt-[72px] lg:pb-[52px]">
          <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-12">
            <div>
              <Eyebrow>{w.hero.eyebrow}</Eyebrow>
              <h1 className="mt-4 text-[clamp(38px,5vw,64px)] leading-[1.02] font-bold tracking-[-0.035em]">
                <RichText value={w.hero.title} />
              </h1>
            </div>
            <p className="max-w-[420px] text-[16px] leading-[25px] text-muted lg:mb-2">{w.hero.lede}</p>
          </div>
        </section>

        <WorkGallery
          projects={projects}
          categories={categories}
          labels={{ filters: w.filters, card: w.card, loadMore: w.loadMore, showing: w.showing, gallery: w.gallery }}
        />

        <section className="bg-stone pt-18 lg:pt-[124px] pb-16 lg:pb-[92px]">
          <div className="wrap">
            <SectionHeader
              eyebrow={w.commitments.eyebrow}
              title={w.commitments.title}
              intro={w.commitments.intro}
              action={
                <ArrowButton href={ESTIMATE_HREF} variant="sage">
                  {c.common.buttons.startProject}
                </ArrowButton>
              }
            />
            <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {commitments.map((item) => (
                <li key={item.title} className="hover-card rounded-[4px] bg-forest-2 p-5 max-sm:flex max-sm:gap-4 sm:min-h-[194px] sm:p-[26px]">
                  <span className="grid size-[42px] shrink-0 place-items-center rounded-[3px] bg-sage text-ink">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3 className="text-[19px] leading-[29.5px] font-bold text-white sm:mt-[18px]">{item.title}</h3>
                  <p className="mt-1.5 max-w-[240px] text-[15px] leading-[23.3px] text-muted-dark">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer backdrop="bg-stone" cta={w.final} />
    </>
  );
}
