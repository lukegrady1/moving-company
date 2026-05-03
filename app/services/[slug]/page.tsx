import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES } from "@/lib/data/services";
import { HeroService } from "@/components/sections/HeroService";
import { IncludedChecklist } from "@/components/sections/IncludedChecklist";
import { VerticalTimeline } from "@/components/sections/VerticalTimeline";
import { PricingTransparency } from "@/components/sections/PricingTransparency";
import { TestimonialQuote } from "@/components/sections/TestimonialQuote";
import { FAQ } from "@/components/sections/FAQ";
import { CTABand } from "@/components/sections/CTABand";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.name,
    description: s.blurb,
  };
}

const heroHeadlines: Record<
  string,
  { headline: string; italicWord: string; trailingHeadline?: string }
> = {
  residential: {
    headline: "A residential move that actually",
    italicWord: "feels handled.",
  },
  commercial: {
    headline: "Move the office",
    italicWord: "without losing",
    trailingHeadline: "a workday.",
  },
  "long-distance": {
    headline: "A long move that doesn't feel like",
    italicWord: "a leap of faith.",
  },
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const hero = heroHeadlines[service.slug] ?? {
    headline: service.benefit,
    italicWord: "",
  };

  return (
    <>
      <HeroService
        eyebrow={service.short}
        headline={hero.headline}
        italicWord={hero.italicWord}
        trailingHeadline={hero.trailingHeadline}
        body={service.longBlurb}
        image={service.image}
        imageAlt={service.name}
      />

      <IncludedChecklist
        philosophy={service.philosophy}
        items={service.included}
      />

      <VerticalTimeline steps={service.steps} />

      <PricingTransparency
        headline={service.pricing.headline}
        body={service.pricing.body}
        bullets={service.pricing.bullets}
      />

      <TestimonialQuote />

      <FAQ
        items={service.faqs}
        eyebrow={`${service.name} FAQ`}
        heading="Questions, answered."
      />

      <CTABand
        heading={`${service.name.split(" ")[0]} move? Let's talk.`}
        body="Tell us about your move. Written quote in 24 hours, no pressure."
      />
    </>
  );
}
