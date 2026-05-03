import { HeroHome } from "@/components/sections/HeroHome";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { TestimonialQuote } from "@/components/sections/TestimonialQuote";
import { StatBlock } from "@/components/sections/StatBlock";
import { ServiceAreaMap } from "@/components/sections/ServiceAreaMap";
import { RecentMovesGallery } from "@/components/sections/RecentMovesGallery";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";
import { HOME_FAQS } from "@/lib/data/faq";

export default function HomePage() {
  return (
    <>
      <HeroHome />
      <ServicesGrid />
      <ProcessTimeline />
      <TestimonialQuote />
      <StatBlock />
      <ServiceAreaMap />
      <RecentMovesGallery />
      <FAQ items={HOME_FAQS} />
      <CTABand />
    </>
  );
}
