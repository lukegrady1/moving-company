export type Testimonial = {
  quote: string;
  name: string;
  context: string;
  date: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I've moved seven times in fifteen years. This is the first crew that didn't make me regret the decision to hire movers. Calm, careful, and on time — every detail.",
    name: "Maya R.",
    context: "3BR · Cambridge → Newton",
    date: "April 2026",
  },
  {
    quote:
      "We moved our 40-person office on a Saturday and were back to work Monday morning. Their project manager handled everything I would've forgotten — building COIs, freight elevators, the works.",
    name: "James L.",
    context: "Office relocation · Boston → Waltham",
    date: "February 2026",
  },
  {
    quote:
      "They moved my mother out of the house she'd lived in for 52 years. The crew was patient with her in a way I really needed them to be. I cried; they kept working. I'm grateful.",
    name: "Anne T.",
    context: "Senior relocation · Brookline",
    date: "January 2026",
  },
  {
    quote:
      "Quoted me a binding flat rate for a Boston-to-Charleston move. The number on the invoice was the number on the quote. The same two guys who packed my truck unpacked it. That alone was worth twice what I paid.",
    name: "David K.",
    context: "Long-distance · Somerville → Charleston, SC",
    date: "March 2026",
  },
  {
    quote:
      "They wrapped a Steinway like it was a baby. Not a scratch. The crew lead even tuned it for me afterward — turns out he'd been a piano tech before this.",
    name: "Priya S.",
    context: "Piano move · Beacon Hill",
    date: "March 2026",
  },
];
