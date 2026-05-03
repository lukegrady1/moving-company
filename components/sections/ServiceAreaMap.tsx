"use client";

import { useState } from "react";
import Link from "next/link";
import { TOP_CITIES } from "@/lib/data/cities";

type Pin = { name: string; x: number; y: number };

const PINS: Pin[] = [
  { name: "Boston", x: 540, y: 360 },
  { name: "Cambridge", x: 520, y: 350 },
  { name: "Somerville", x: 515, y: 340 },
  { name: "Brookline", x: 510, y: 370 },
  { name: "Newton", x: 480, y: 365 },
  { name: "Quincy", x: 555, y: 395 },
  { name: "Lynn", x: 565, y: 320 },
  { name: "Salem", x: 580, y: 305 },
  { name: "Worcester", x: 360, y: 380 },
  { name: "Providence", x: 410, y: 460 },
  { name: "Lowell", x: 470, y: 280 },
  { name: "Concord", x: 460, y: 320 },
  { name: "Plymouth", x: 605, y: 440 },
  { name: "Hyannis", x: 660, y: 480 },
  { name: "Falmouth", x: 615, y: 490 },
  { name: "Newburyport", x: 580, y: 245 },
  { name: "Manchester, NH", x: 460, y: 200 },
];

export function ServiceAreaMap() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section className="bg-paper py-24 md:py-32 border-y border-rule" aria-labelledby="map-heading">
      <div className="container-tight">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 items-center">
          <div>
            <p className="eyebrow mb-4">Where we work</p>
            <h2 id="map-heading" className="text-h1 font-serif font-semibold text-balance mb-6">
              Anywhere in {" "}
              <span className="italic">New England,</span>
              <br />
              and most places beyond.
            </h2>
            <p className="text-ink-muted mb-8 max-w-md">
              Most of our work is within an hour of Boston, but we move to anywhere in the lower 48. Don't see your city? Ask — we probably go.
            </p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-8 mb-8">
              {TOP_CITIES.map((c) => (
                <p key={c} className="font-serif text-lg">
                  {c}
                </p>
              ))}
            </div>
            <Link href="/areas" className="btn-link">
              View all service areas →
            </Link>
          </div>

          {/* SVG map of New England (stylized) */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <svg
              viewBox="0 0 800 600"
              className="h-full w-full"
              role="img"
              aria-label="Map showing service area across New England"
            >
              {/* Stylized New England landmass */}
              <defs>
                <pattern
                  id="grain"
                  width="100"
                  height="100"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="100" height="100" fill="var(--canvas)" />
                </pattern>
              </defs>

              {/* Massachusetts + Rhode Island + CT shape (simplified) */}
              <path
                d="M 280 380 L 290 360 L 310 350 L 360 350 L 400 340 L 460 330 L 530 330 L 580 320 L 620 325 L 660 340 L 690 360 L 700 400 L 685 440 L 660 470 L 660 475 L 690 470 L 700 490 L 670 510 L 620 505 L 580 495 L 540 480 L 480 470 L 420 475 L 380 480 L 340 478 L 310 470 L 290 450 Z"
                fill="var(--kraft)"
                opacity="0.18"
                stroke="var(--ink)"
                strokeWidth="0.5"
              />

              {/* Cape Cod arm */}
              <path
                d="M 600 470 L 640 460 L 680 470 L 700 490 L 685 510 L 650 510 L 615 500 Z"
                fill="var(--kraft)"
                opacity="0.22"
                stroke="var(--ink)"
                strokeWidth="0.5"
              />

              {/* New Hampshire */}
              <path
                d="M 420 330 L 440 240 L 470 170 L 510 170 L 530 230 L 540 290 L 530 330 Z"
                fill="var(--kraft)"
                opacity="0.15"
                stroke="var(--ink)"
                strokeWidth="0.5"
              />

              {/* Vermont */}
              <path
                d="M 320 320 L 340 240 L 365 170 L 415 170 L 435 240 L 420 320 Z"
                fill="var(--kraft)"
                opacity="0.12"
                stroke="var(--ink)"
                strokeWidth="0.5"
              />

              {/* Pins */}
              {PINS.map((p) => (
                <g
                  key={p.name}
                  onMouseEnter={() => setHover(p.name)}
                  onMouseLeave={() => setHover(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={hover === p.name ? 9 : 5}
                    fill="var(--signal)"
                    className="transition-all duration-200"
                  />
                  {hover === p.name && (
                    <>
                      <rect
                        x={p.x - 60}
                        y={p.y - 36}
                        width={p.name.length * 7 + 24}
                        height={22}
                        rx={3}
                        fill="var(--ink)"
                      />
                      <text
                        x={p.x - 60 + (p.name.length * 7 + 24) / 2}
                        y={p.y - 21}
                        textAnchor="middle"
                        className="fill-canvas"
                        style={{ fontSize: "13px", fontFamily: "var(--font-inter-tight)" }}
                      >
                        {p.name}
                      </text>
                    </>
                  )}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
