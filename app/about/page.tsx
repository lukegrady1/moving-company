import Image from "next/image";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/data/company";
import { TEAM } from "@/lib/data/team";
import { CTABand } from "@/components/sections/CTABand";
import { Award, ShieldCheck, FileBadge2, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: `Family-owned movers in ${COMPANY.city} since ${COMPANY.founded}. Meet the team and read our story.`,
};

const credentials = [
  {
    icon: FileBadge2,
    label: "USDOT",
    value: COMPANY.credentials.usdot.replace("USDOT ", ""),
    sub: "Federally registered",
  },
  {
    icon: Award,
    label: "MA License",
    value: COMPANY.credentials.license.replace("MA Lic. #", ""),
    sub: "State of Massachusetts",
  },
  {
    icon: ShieldCheck,
    label: "Insurance",
    value: COMPANY.stats.insuranceCoverage,
    sub: "Cargo + general liability",
  },
  {
    icon: Star,
    label: "BBB Rating",
    value: "A+",
    sub: "Accredited since 2010",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Editorial hero */}
      <section className="grain pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-tight">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 items-center">
            <div className="relative aspect-[4/5] overflow-hidden grain-light">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80"
                alt="Daniel Mercer, founder, photographed in front of a brick wall"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover grayscale contrast-105"
              />
            </div>
            <div>
              <p className="eyebrow">Our story</p>
              <h1
                className="mt-4 font-serif font-semibold text-balance"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: "1.02", letterSpacing: "-0.025em" }}
              >
                We started {COMPANY.name} in {COMPANY.founded} because moving deserved <span className="italic">better.</span>
              </h1>
              <span className="sig-rule mt-7" />
              <div className="mt-7 space-y-5 text-ink-muted text-pretty max-w-xl text-[17px] leading-relaxed">
                <p>
                  Daniel Mercer was 26, working three jobs, and watching his sister get fleeced by a moving company that doubled her quote on delivery day. The next week he bought a used box truck. The week after that, he hired a friend who needed work and a foreman who'd been moving since the seventies.
                </p>
                <p>
                  Eighteen years later we have thirty-eight crew, six trucks, and a process that's been refined a thousand moves at a time. We've kept it family-owned because we wanted to keep the parts that matter — the slow walkthroughs, the hand-written quotes, the fact that the foreman's name and number is on the contract.
                </p>
                <p>
                  We're not the cheapest movers in {COMPANY.region}, and we don't try to be. What we are is the company you'd want moving your grandmother. That standard hasn't changed since {COMPANY.founded}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crew */}
      <section className="bg-paper border-y border-rule py-24 md:py-32">
        <div className="container-tight">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow mb-4">Our crew</p>
            <h2 className="text-h1 font-serif font-semibold text-balance">
              The people <span className="italic">on your move.</span>
            </h2>
            <p className="mt-5 text-ink-muted max-w-md">
              Every name on the contract is someone who'll be in your home. Most of our crew has been with us five years or more.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((m) => (
              <div key={m.name}>
                <div className="relative aspect-[4/5] overflow-hidden mb-5">
                  <Image
                    src={m.image}
                    alt={`Portrait of ${m.name}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 400px"
                    className="object-cover grayscale contrast-105"
                  />
                </div>
                <p className="font-serif text-2xl font-semibold">{m.name}</p>
                <p className="text-sm uppercase tracking-eyebrow text-ink-muted mt-1">
                  {m.role} · {m.yearsWithCompany} {m.yearsWithCompany === 1 ? "yr" : "yrs"}
                </p>
                <p className="mt-3 text-ink-muted text-pretty italic font-serif text-[17px] leading-snug">
                  &ldquo;{m.note}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="container-tight py-24 md:py-32">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-4">Credentials</p>
          <h2 className="text-h1 font-serif font-semibold text-balance">
            Licensed, insured, accountable.
          </h2>
        </div>
        <div className="grid gap-px bg-rule border border-rule sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c) => (
            <div key={c.label} className="bg-canvas p-7">
              <c.icon className="h-7 w-7 text-moss stroke-[1.5] mb-5" aria-hidden />
              <p className="eyebrow mb-2 !text-[11px]">{c.label}</p>
              <p className="font-serif text-2xl font-semibold mb-1">{c.value}</p>
              <p className="text-sm text-ink-muted">{c.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community */}
      <section className="bg-paper border-y border-rule py-24 md:py-32">
        <div className="container-tight">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div>
              <p className="eyebrow mb-4">In the community</p>
              <h2 className="text-h1 font-serif font-semibold text-balance mb-6">
                We move <span className="italic">where we live.</span>
              </h2>
              <div className="space-y-4 text-ink-muted text-pretty max-w-md">
                <p>
                  Two days a month, our crews donate moves for families in transitional housing, seniors aging in place, and survivors of domestic violence — coordinated through partner non-profits across {COMPANY.region}.
                </p>
                <p>
                  We sponsor the Somerville Little League, plow the parking lot at Father Bill's & MainSpring every winter, and donate gently-used moving blankets to animal shelters every spring.
                </p>
                <p className="text-ink">
                  If you know an organization that could use a hand, tell us. We'll make room.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80"
                alt="Crew unloading boxes for a community move"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
                style={{ filter: "saturate(0.9)" }}
              />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Now you've met us."
        body="Get a quote, or call and ask for the foreman by name."
      />
    </>
  );
}
