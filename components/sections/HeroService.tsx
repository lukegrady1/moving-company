import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/data/company";

export function HeroService({
  eyebrow,
  headline,
  italicWord,
  trailingHeadline,
  body,
  image,
  imageAlt,
}: {
  eyebrow: string;
  headline: string;
  italicWord?: string;
  trailingHeadline?: string;
  body: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="grain pt-12 pb-16 md:pt-16 md:pb-20">
      <div className="container-tight">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 items-center">
          <div>
            <p className="eyebrow animate-[fade-up_0.4s_ease-out_both]">
              {eyebrow}
            </p>
            <h1
              className="mt-5 font-serif font-semibold text-balance animate-[fade-up_0.6s_0.1s_ease-out_both]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: "1.02", letterSpacing: "-0.025em" }}
            >
              {headline}
              {italicWord && (
                <>
                  {" "}
                  <span className="italic font-normal">{italicWord}</span>
                </>
              )}
              {trailingHeadline && (
                <>
                  {" "}
                  {trailingHeadline}
                </>
              )}
            </h1>
            <span className="sig-rule mt-7 origin-left animate-[scale-x_0.5s_0.4s_ease-out_both]" />
            <p className="mt-6 text-body text-ink-muted text-balance max-w-xl animate-[fade-up_0.5s_0.5s_ease-out_both]">
              {body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row animate-[fade-up_0.5s_0.65s_ease-out_both]">
              <Link href="/quote" className="btn-primary">
                Get a Free Quote →
              </Link>
              <a href={COMPANY.phoneHref} className="btn-secondary">
                <Phone className="h-4 w-4" />
                {COMPANY.phone}
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full overflow-hidden grain-light animate-[fade-in_0.8s_ease-out_both]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover animate-[ken-burns_1.4s_ease-out_both]"
              style={{ filter: "saturate(0.92) contrast(1.02)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
