import FadeIn from "./FadeIn";

const ladiesPricing = [
  { service: "Wash, Cut & Blow Dry", price: "from £45" },
  { service: "Dry Cut", price: "from £35" },
  { service: "Full Colour", price: "from £75" },
  { service: "Highlights (Full Head)", price: "from £95" },
  { service: "Balayage", price: "from £110" },
  { service: "Toner", price: "from £25" },
  { service: "Olaplex Treatment", price: "from £35" },
  { service: "Keratin Smoothing", price: "from £150" },
  { service: "Bridal Hair (trial)", price: "from £65" },
  { service: "Bridal Hair (wedding day)", price: "from £85" },
];

const gentsPricing = [
  { service: "Cut & Style", price: "from £28" },
  { service: "Fade & Tidy", price: "from £22" },
  { service: "Beard Trim", price: "from £12" },
  { service: "Cut & Beard", price: "from £35" },
  { service: "Hair Treatment", price: "from £25" },
];

function PricingColumn({
  title,
  items,
}: {
  title: string;
  items: { service: string; price: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="bg-primary px-6 py-4">
        <h3 className="font-heading text-xl text-white">{title}</h3>
      </div>
      <div>
        {items.map((item, index) => (
          <div
            key={item.service}
            className={`flex items-center justify-between px-6 py-4 ${
              index % 2 === 0 ? "bg-background" : "bg-surface"
            }`}
          >
            <span className="text-sm text-text-primary">{item.service}</span>
            <span className="text-sm font-semibold text-accent">{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PricingTable() {
  return (
    <section className="section-padding bg-background" id="pricing">
      <div className="mx-auto max-w-5xl">
        <FadeIn className="text-center">
          <h2 className="section-title">Transparent Pricing</h2>
          <p className="section-subtitle mx-auto">
            No hidden fees. No surprises.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <FadeIn delay={0.1}>
            <PricingColumn title="Ladies" items={ladiesPricing} />
          </FadeIn>
          <FadeIn delay={0.2}>
            <PricingColumn title="Gents" items={gentsPricing} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
