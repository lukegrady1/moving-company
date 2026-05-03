import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Thanks — Quote received",
  description: "We've received your quote request and will be in touch shortly.",
  robots: { index: false, follow: false },
};

const NEXT_STEPS = [
  {
    n: "01",
    title: "We'll call within 2 business hours",
    body: "A real person, asking the few extra questions we need to write you an accurate quote. No phone tree.",
  },
  {
    n: "02",
    title: "Quote in your inbox same-day",
    body: "Written quote with a clear scope, valid for 30 days. No fine-print fees added later.",
  },
  {
    n: "03",
    title: "No pressure, no spam",
    body: "We won't add you to a mailing list. If we don't hear back, we'll send one follow-up and then leave you alone.",
  },
];

export default async function QuoteSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string }>;
}) {
  const params = await searchParams;
  const firstName = params.name || "friend";

  return (
    <div className="grain pt-12 pb-24 md:pt-16 md:pb-32">
      <div className="container-tight">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20 items-start">
          <div>
            <p className="eyebrow mb-4">Quote received</p>
            <h1
              className="font-serif font-semibold text-balance"
              style={{ fontSize: "clamp(2.75rem, 7vw, 5.5rem)", lineHeight: "1.02", letterSpacing: "-0.025em" }}
            >
              Thanks, <span className="italic">{firstName}.</span>
            </h1>
            <span className="sig-rule mt-7" />
            <p className="mt-7 text-body text-ink-muted text-balance max-w-xl">
              We've got your details and someone's already looking at them. Here's exactly what to expect — no surprises.
            </p>

            <ol className="mt-10 space-y-6 max-w-xl">
              {NEXT_STEPS.map((s) => (
                <li key={s.n} className="flex gap-5 border-l-2 border-signal pl-5">
                  <div>
                    <p className="font-serif text-signal font-semibold mb-1">{s.n}</p>
                    <p className="font-serif text-xl font-semibold">{s.title}</p>
                    <p className="mt-1.5 text-ink-muted text-pretty">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-12 rounded border border-rule p-6 max-w-xl">
              <p className="eyebrow mb-2">Need to talk to someone now?</p>
              <p className="text-ink-muted mb-4 text-pretty">
                Move next week? Lost a quote elsewhere and need help today? Just call us.
              </p>
              <a href={COMPANY.phoneHref} className="btn-secondary">
                Call {COMPANY.phone}
              </a>
            </div>

            <Link href="/" className="btn-link mt-10 text-sm">
              ← Back to homepage
            </Link>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden grain-light">
            <Image
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&q=80"
              alt="A crew member smiling on the job"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover grayscale contrast-105"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
