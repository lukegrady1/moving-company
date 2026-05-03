import Image from "next/image";

const MOVES = [
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    alt: "Crew loading boxes into a truck on a tree-lined Cambridge street",
    caption: "3BR · Cambridge → Newton",
    date: "April 2026",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=600&q=80",
    alt: "Wrapped armchair being carried through a doorway",
    caption: "Studio → 1BR · Beacon Hill",
    date: "March 2026",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1581877201556-12f879b78a8b?w=600&q=80",
    alt: "Boxes labeled and stacked in a sunlit dining room",
    caption: "Office relocation · Waltham",
    date: "February 2026",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
    alt: "Mover unloading a moving truck onto a quiet residential street",
    caption: "4BR · Brookline → Hingham",
    date: "January 2026",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    alt: "Piano being wheeled across a hardwood floor on a piano board",
    caption: "Piano move · Back Bay",
    date: "December 2025",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&q=80",
    alt: "Furniture in a living room with afternoon light through tall windows",
    caption: "Long-distance · Somerville → Charleston",
    date: "December 2025",
    span: "",
  },
];

export function RecentMovesGallery() {
  return (
    <section className="container-tight py-24 md:py-32" aria-labelledby="recent-heading">
      <div className="max-w-2xl mb-14">
        <p className="eyebrow mb-4">Recent moves</p>
        <h2 id="recent-heading" className="text-h1 font-serif font-semibold text-balance">
          A week in the life,
          <br />
          <span className="italic">made tangible.</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[280px]">
        {MOVES.map((m, i) => (
          <figure
            key={i}
            className={`group relative overflow-hidden ${
              i === 0 ? "col-span-2 row-span-2 md:col-span-2 md:row-span-2" : i === 3 ? "col-span-2 md:col-span-1 md:row-span-2" : ""
            }`}
          >
            <Image
              src={m.src}
              alt={m.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              style={{ filter: "saturate(0.92)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-canvas opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <p className="font-serif text-lg font-semibold">{m.caption}</p>
              <p className="text-xs uppercase tracking-eyebrow text-canvas/70 mt-0.5">
                {m.date}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
