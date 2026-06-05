import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Services | Studio One Hair Manchester",
  description:
    "Explore our full range of hair services — cuts, colour, balayage, bridal styling, treatments and more. Transparent pricing at Studio One Hair.",
};

const services = [
  {
    icon: "✂️",
    title: "Precision Cuts",
    price: "From £45",
    duration: "45–60 mins",
    includes: [
      "Consultation and style analysis",
      "Precision cut tailored to your face shape",
      "Professional wash and blow dry",
      "Styling tips for at-home maintenance",
    ],
    forWhom:
      "Anyone looking for a fresh shape, regular maintenance, or a complete style transformation.",
  },
  {
    icon: "🎨",
    title: "Colour & Highlights",
    price: "From £75",
    duration: "2–3 hours",
    includes: [
      "Full colour consultation",
      "Premium Wella colour products",
      "Toner and gloss finish",
      "Aftercare advice and product recommendations",
    ],
    forWhom:
      "Clients wanting full colour, highlights, lowlights, or a complete colour refresh.",
  },
  {
    icon: "🌅",
    title: "Balayage & Ombré",
    price: "From £110",
    duration: "3–4 hours",
    includes: [
      "Hand-painted balayage technique",
      "Custom colour placement",
      "Toner and gloss treatment",
      "Bond repair treatment included",
    ],
    forWhom:
      "Those seeking natural, sun-kissed dimension with low-maintenance grow-out.",
  },
  {
    icon: "💆",
    title: "Treatments & Masks",
    price: "From £35",
    duration: "30–45 mins",
    includes: [
      "Hair health assessment",
      "Olaplex or deep conditioning treatment",
      "Scalp massage",
      "Blow dry finish",
    ],
    forWhom:
      "Damaged, dry, or over-processed hair needing restoration and nourishment.",
  },
  {
    icon: "👰",
    title: "Bridal Hair",
    price: "From £120",
    duration: "Trial: 90 mins | Wedding: 2 hours",
    includes: [
      "Bridal consultation and trial session",
      "Wedding day styling at salon or venue",
      "Accessories fitting and placement",
      "Emergency touch-up kit",
    ],
    forWhom:
      "Brides and bridal parties wanting flawless, long-lasting wedding day hair.",
  },
  {
    icon: "✨",
    title: "Blow Dry & Styling",
    price: "From £30",
    duration: "30–45 mins",
    includes: [
      "Wash with premium products",
      "Professional blow dry",
      "Curls, waves, or sleek finish",
      "Finishing products applied",
    ],
    forWhom:
      "Special occasions, events, or whenever you want salon-fresh hair without the cut or colour.",
  },
  {
    icon: "🧖",
    title: "Hair & Scalp Treatments",
    price: "From £40",
    duration: "45–60 mins",
    includes: [
      "Scalp analysis with microscope",
      "Targeted treatment for your concerns",
      "Relaxing scalp massage",
      "Take-home care plan",
    ],
    forWhom:
      "Clients experiencing thinning, dryness, dandruff, or wanting to improve scalp health.",
  },
  {
    icon: "💈",
    title: "Men's Grooming",
    price: "From £22",
    duration: "30–45 mins",
    includes: [
      "Consultation on style and texture",
      "Precision cut or fade",
      "Hot towel treatment",
      "Styling and product application",
    ],
    forWhom:
      "Gentlemen wanting sharp cuts, fades, beard trims, or complete grooming packages.",
  },
];

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking 2–3 weeks ahead for cuts and styling, and 4–6 weeks for colour services. Bridal appointments should be booked 3–6 months in advance.",
  },
  {
    q: "Do you offer consultations before colour?",
    a: "Yes — every colour service includes a complimentary consultation. For major colour changes, we offer a separate 30-minute consultation for £15 (redeemable against your service).",
  },
  {
    q: "What if I'm not happy with my hair?",
    a: "Your satisfaction is our priority. If you're not completely happy, contact us within 7 days and we'll arrange a complimentary adjustment with your stylist.",
  },
  {
    q: "Do you use cruelty-free products?",
    a: "Absolutely. We partner with Wella, Olaplex, and other premium brands that share our commitment to ethical, sustainable beauty.",
  },
  {
    q: "Can I bring inspiration photos?",
    a: "We love when you do! Bring photos from Pinterest, Instagram, or magazines. It helps us understand your vision and set realistic expectations.",
  },
  {
    q: "Is there parking nearby?",
    a: "NCP King Street is a 2-minute walk. Street parking on Deansgate is available after 6pm weekdays and all day Sunday.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-4xl">
          <FadeIn className="text-center">
            <h1 className="section-title">Our Services</h1>
            <p className="section-subtitle mx-auto">
              Expert care for every hair type, style, and occasion.
            </p>
          </FadeIn>

          <div className="mt-16 space-y-12">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 0.05}>
                <article className="overflow-hidden rounded-lg border border-border bg-surface shadow-md">
                  <div className="gold-top-border p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="text-4xl" role="img" aria-hidden="true">
                          {service.icon}
                        </span>
                        <div>
                          <h2 className="font-heading text-2xl text-text-primary">
                            {service.title}
                          </h2>
                          <p className="mt-1 text-sm text-text-secondary">
                            {service.duration}
                          </p>
                        </div>
                      </div>
                      <p className="text-lg font-semibold text-accent">
                        {service.price}
                      </p>
                    </div>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
                          What&apos;s Included
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {service.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-text-secondary"
                            >
                              <span className="mt-1 text-accent">✓</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
                          Who It&apos;s For
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                          {service.forWhom}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="btn-primary mt-8 inline-flex"
                    >
                      Book This Service →
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="mx-auto max-w-3xl">
          <FadeIn className="text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </FadeIn>

          <div className="mt-12 space-y-6">
            {faqs.map((faq, index) => (
              <FadeIn key={faq.q} delay={index * 0.08}>
                <div className="rounded-lg border border-border bg-background p-6">
                  <h3 className="font-heading text-lg text-text-primary">
                    {faq.q}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {faq.a}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
