import Link from "next/link";
import FadeIn from "./FadeIn";

const services = [
  {
    icon: "✂️",
    title: "Precision Cuts",
    description:
      "From classic bobs to textured layers. Your perfect cut, every time.",
    price: "From £45",
  },
  {
    icon: "🎨",
    title: "Colour & Highlights",
    description:
      "Balayage, ombré, full colour. Our colourists are award-winning.",
    price: "From £75",
  },
  {
    icon: "💆",
    title: "Treatments & Masks",
    description:
      "Keratin smoothing, deep conditioning, Olaplex repair.",
    price: "From £35",
  },
  {
    icon: "👰",
    title: "Bridal Hair",
    description:
      "Trial and wedding day styling. Book early — dates fill fast.",
    price: "From £120",
  },
  {
    icon: "✨",
    title: "Blow Dry & Styling",
    description: "Special occasion or everyday glam.",
    price: "From £30",
  },
  {
    icon: "🧖",
    title: "Hair & Scalp Treatments",
    description:
      "Scalp analysis, targeted treatments for growth and health.",
    price: "From £40",
  },
];

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-background" id="services">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <h2 className="section-title">Our Signature Services</h2>
          <p className="section-subtitle mx-auto">
            Every service is tailored to you.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.1}>
              <div className="card-hover gold-top-border h-full rounded-lg bg-surface p-6 shadow-md">
                <span className="text-3xl" role="img" aria-hidden="true">
                  {service.icon}
                </span>
                <h3 className="mt-4 font-heading text-xl text-text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {service.description}
                </p>
                <p className="mt-4 text-sm font-semibold text-accent">
                  {service.price}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10 text-center">
          <Link href="/services" className="btn-outline">
            View All Services →
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
