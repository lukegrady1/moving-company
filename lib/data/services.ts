export type Service = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  longBlurb: string;
  benefit: string;
  image: string;
  icon: "home" | "briefcase" | "route" | "piano";
  philosophy: string;
  included: string[];
  steps: { title: string; body: string }[];
  pricing: {
    headline: string;
    body: string;
    bullets: string[];
  };
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "residential",
    name: "Residential Moving",
    short: "Homes & apartments",
    blurb:
      "From a studio walk-up to a four-bedroom across town, we treat every box like it's our own.",
    longBlurb:
      "We move homes the way you'd want a friend to move yours — slowly enough to be careful, fast enough to make the deadline. Floors get protected, doorframes get padded, and your grandmother's china rides in our truck the way it would in your own car.",
    benefit: "A residential move that actually feels handled.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
    icon: "home",
    philosophy:
      "Most residential moves go sideways at the small things — a scuffed floor, a missing screw, the sofa that won't fit through the door. We've built our process around catching all of that before it happens.",
    included: [
      "Protective floor and doorway covering",
      "Quilted blankets on every piece of furniture",
      "Disassembly and reassembly of beds, tables, mirrors",
      "Stretch wrap on upholstered items",
      "Custom crating for art, glass, and antiques",
      "All tools, dollies, ramps, and hardware",
      "Real-time updates from your crew lead",
      "Walk-through with you before we leave",
    ],
    steps: [
      {
        title: "First call",
        body: "A 10-minute conversation about your home, your timeline, and anything that needs special care. No high-pressure pitch.",
      },
      {
        title: "Walkthrough",
        body: "Either virtual or on-site. We see what you're moving so the quote is exact, not a guess.",
      },
      {
        title: "Written quote",
        body: "A flat-rate or hourly estimate, in writing, valid for 30 days. No fuel surcharges or 'stair fees' added later.",
      },
      {
        title: "Move day",
        body: "Crew arrives in uniform, in our own trucks. We pad, wrap, load, and drive.",
      },
      {
        title: "Placement",
        body: "Furniture goes where you want it, beds get reassembled, and we don't leave until you're settled.",
      },
      {
        title: "Walkthrough & sign-off",
        body: "We walk both homes with you. Anything missed gets fixed. Then you tell us how we did.",
      },
    ],
    pricing: {
      headline: "Hourly for local, flat-rate for everything else.",
      body: "Local moves under 50 miles are billed hourly with a 3-hour minimum. Anything longer gets a flat-rate quote based on a real walkthrough — not square footage guesswork.",
      bullets: [
        "Hourly rate covers crew, truck, fuel, and materials",
        "No charge for stairs, long carries, or weekend moves",
        "Packing materials billed at cost, returned for credit if unused",
        "Tipping is appreciated but never expected",
      ],
    },
    faqs: [
      {
        q: "How much does a typical local move cost?",
        a: "A 1-bedroom apartment usually runs $600–$900 with a 3-person crew over 4–5 hours. A 3-bedroom home is typically $1,800–$2,800. We'll send a written quote after a quick walkthrough — no surprises on move day.",
      },
      {
        q: "How far in advance should I book?",
        a: "For weekend moves between May and September, book 4–6 weeks out. Weekday moves and off-season can often be scheduled within a week. If you're flexible on dates, we'll find you something faster.",
      },
      {
        q: "Do you pack for us?",
        a: "Yes — full pack, partial pack, or just the kitchen. Our packers use new boxes and proper materials. We can also unpack at the destination so you're not staring at a wall of boxes.",
      },
      {
        q: "What about my piano / safe / artwork?",
        a: "Specialty items are handled by our specialty crew with the right gear — piano boards, safe dollies, custom crates. We carry coverage well above industry minimums.",
      },
      {
        q: "Are you actually licensed and insured?",
        a: "Yes. We carry general liability, workers' comp, and cargo insurance with $2M in coverage. License and USDOT numbers are at the bottom of every page on this site.",
      },
    ],
  },
  {
    slug: "commercial",
    name: "Commercial Moving",
    short: "Offices & retail",
    blurb:
      "Office moves planned around your downtime — not the other way around.",
    longBlurb:
      "Commercial moves live and die on coordination. We project-manage from week one — building access, freight elevators, IT cutover, COIs to property management. By move day there are no questions.",
    benefit: "Move the office without losing a workday.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80",
    icon: "briefcase",
    philosophy:
      "Every commercial move has the same hidden cost: the morning your team can't work. We plan around that. Most of our office moves happen Friday night through Sunday so Monday looks like every other Monday.",
    included: [
      "Dedicated project manager from quote through close-out",
      "Building, freight elevator, and dock coordination",
      "Certificates of insurance to building management",
      "Color-coded labeling and floor plans",
      "Cubicle, workstation, and conference table tear-down",
      "IT and AV decommission and reconnect",
      "Secure document transport with chain-of-custody",
      "Off-hours and weekend crews available",
    ],
    steps: [
      {
        title: "Site visit",
        body: "We walk both spaces with your facilities lead. Measurements, elevator specs, dock access, the works.",
      },
      {
        title: "Move plan",
        body: "A written plan with timeline, crew size, sequencing, and contingencies — reviewed with your stakeholders.",
      },
      {
        title: "Pre-move prep",
        body: "We deliver crates, labels, and floor plans a week out. Your team packs personal items; we handle everything else.",
      },
      {
        title: "Move execution",
        body: "Crews work in shifts, with a project manager on-site coordinating with both buildings.",
      },
      {
        title: "Day-one ready",
        body: "Workstations reassembled, IT online, common areas restocked. Your team walks in to a working office.",
      },
      {
        title: "Close-out",
        body: "Crate pickup, debris removal, post-move walkthrough. Final invoice matches the quote.",
      },
    ],
    pricing: {
      headline: "Quoted per project — flat-rate based on a real plan.",
      body: "Commercial moves are too variable for hourly billing to make sense. After a site visit we provide a flat-rate quote with a published scope and a published exclusion list. No change orders without your sign-off.",
      bullets: [
        "Flat-rate based on inventory, distance, and access",
        "Off-hours premiums disclosed up front",
        "Crate rental included — no per-day fees",
        "30-day net terms available with credit approval",
      ],
    },
    faqs: [
      {
        q: "Can you handle our IT and AV equipment?",
        a: "Yes. We coordinate with your IT vendor or ours to decommission, transport, and reconnect workstations, networking gear, and AV. Drive-bag tracking and chain-of-custody documentation included.",
      },
      {
        q: "Will the move disrupt our operations?",
        a: "We plan around your business, not the reverse. Most office moves run Friday evening through Sunday so Monday is normal. For 24/7 operations we move in phases.",
      },
      {
        q: "Do you provide certificates of insurance?",
        a: "Yes — COIs are issued to both your origin and destination property management within 24 hours of contract signing. Standard limits or custom-named additional insureds, no charge.",
      },
      {
        q: "How early should we engage you?",
        a: "Six to eight weeks before the move date is ideal for offices over 5,000 sqft. Smaller offices can be planned in 3–4 weeks. We can move faster if needed — call us.",
      },
    ],
  },
  {
    slug: "long-distance",
    name: "Long-Distance Moving",
    short: "Across state lines",
    blurb:
      "Interstate moves with one crew, one truck, and a guaranteed delivery window.",
    longBlurb:
      "Long-distance moving is where the industry earns its bad reputation — vague quotes, broker hand-offs, and 'delivery between the 12th and the 27th'. We don't broker. The crew that loads your truck is the crew that unloads it, and we give you a two-day delivery window in writing.",
    benefit: "A long move that doesn't feel like a leap of faith.",
    image:
      "https://images.unsplash.com/photo-1601562876804-91e8f1eee0ea?w=1600&q=80",
    icon: "route",
    philosophy:
      "We say no to a lot of long-distance work because we won't broker. If we can't move you with our own truck and our own crew, we'll tell you and refer you to someone we trust. That refusal is what makes the yes mean something.",
    included: [
      "Same crew loads and unloads — no transfers",
      "Dedicated truck for your move only",
      "Guaranteed two-day delivery window in writing",
      "GPS tracking shared with you en route",
      "Full-value protection coverage included",
      "Custom crating for fragile items at no charge",
      "Storage-in-transit available up to 30 days",
      "Real-time check-ins from the road",
    ],
    steps: [
      {
        title: "Virtual or in-home estimate",
        body: "We see exactly what's moving so the binding quote is the price you actually pay.",
      },
      {
        title: "Binding written quote",
        body: "A binding flat-rate quote — not an estimate that becomes a number on delivery day.",
      },
      {
        title: "Schedule lock",
        body: "Pickup window narrows to a single day at 14 days out, a two-hour window at 48 hours out.",
      },
      {
        title: "Loading day",
        body: "Crew arrives in our truck, in uniform, with the quote in hand. Inventory list goes on the wall.",
      },
      {
        title: "On the road",
        body: "Driver checks in daily. GPS link in your inbox. Delivery window holds.",
      },
      {
        title: "Delivery & placement",
        body: "Same crew unloads. Furniture placed, beds reassembled, every box checked off the inventory.",
      },
    ],
    pricing: {
      headline: "Binding flat-rate. Period.",
      body: "Long-distance moves are quoted as a binding flat rate after a real estimate. The number on your contract is the number you pay on delivery day. No 'gross weight came in higher,' no 'fuel surcharge added.'",
      bullets: [
        "Binding flat rate based on inventory and distance",
        "Full-value protection coverage included",
        "Storage-in-transit available, billed weekly",
        "Delivery window guarantee — late credits if we miss",
      ],
    },
    faqs: [
      {
        q: "Will my stuff actually arrive when you say it will?",
        a: "Yes. We commit to a two-day delivery window in writing. If we miss it, we credit you. Most long-distance movers won't put that in writing because they broker the actual driving — we don't.",
      },
      {
        q: "What states do you serve?",
        a: "We move from anywhere in New England to anywhere in the lower 48. Most of our long-distance work is to Florida, the Carolinas, Texas, and the Pacific Northwest, but we go where you go.",
      },
      {
        q: "Do you broker my move to another company?",
        a: "Never. Our crew loads your truck and our crew unloads it. If we can't do the move ourselves we'll tell you up front and refer you to someone we trust.",
      },
      {
        q: "What about my car?",
        a: "We coordinate auto transport with vetted partners and include it on a single combined quote. You get one invoice, one point of contact, one delivery window.",
      },
    ],
  },
];

export const SPECIALTY_SERVICES = [
  {
    name: "Piano & instrument moves",
    description: "Uprights, baby grands, organs — climate-controlled when needed.",
    icon: "piano" as const,
  },
  {
    name: "Safe & gun safe moves",
    description: "Up to 2,500 lbs, including stair carries with proper rigging.",
    icon: "shield" as const,
  },
  {
    name: "Senior relocation",
    description: "Patient, gentle, and coordinated with family or care facilities.",
    icon: "heart" as const,
  },
  {
    name: "Packing only",
    description: "Full pack-out by our team if you're moving yourself or with another crew.",
    icon: "package" as const,
  },
];
