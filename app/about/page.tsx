import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import TeamSection from "@/components/TeamSection";

export const metadata: Metadata = {
  title: "About Us | Studio One Hair Manchester",
  description:
    "Discover the story behind Studio One Hair — Manchester's award-winning salon on King Street. Meet our team and learn about our values.",
};

const values = [
  {
    title: "Craftsmanship",
    description:
      "Every cut, colour, and style is executed with precision and care. We never rush — your hair deserves our full attention.",
  },
  {
    title: "Personal Connection",
    description:
      "We take time to understand you — your lifestyle, your preferences, your hair history. Great hair starts with listening.",
  },
  {
    title: "Continuous Learning",
    description:
      "Our team trains regularly in London, Paris, and Milan. We stay ahead of trends so you always leave with something fresh.",
  },
  {
    title: "Sustainable Beauty",
    description:
      "We choose ethical, cruelty-free products and minimise waste. Looking good shouldn't cost the planet.",
  },
];

const accreditations = [
  "Wella Professionals Partner Salon",
  "Olaplex Certified Treatment Provider",
  "National Hair & Beauty Federation Member",
  "Manchester Salon Awards — Best Colour 2023",
  "Great Lengths Extension Specialist",
];

export default function AboutPage() {
  return (
    <div className="bg-background pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-4xl">
          <FadeIn className="text-center">
            <h1 className="section-title">Our Story</h1>
            <p className="section-subtitle mx-auto">
              Born in Manchester, built on passion.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-12 space-y-6 text-base leading-relaxed text-text-secondary">
              <p>
                Studio One Hair opened its doors on King Street in 2016 with a
                simple belief: every person deserves to feel extraordinary when
                they look in the mirror. Founded by Emma Clarke after a decade
                working in London&apos;s most prestigious salons, Studio One
                brought world-class hair artistry to the heart of Manchester.
              </p>
              <p>
                What started as a two-chair studio has grown into one of
                Manchester&apos;s most loved salons — but our ethos hasn&apos;t
                changed. We still know every client by name. We still take the
                time to understand your hair before we touch it. And we still
                believe that the best salon experience feels like visiting an
                old friend who happens to be brilliant at hair.
              </p>
              <p>
                Today, our team of six passionate stylists serves over 2,000
                clients across Greater Manchester. From everyday cuts to
                once-in-a-lifetime bridal styling, we treat every appointment
                with the same care and creativity.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="mx-auto max-w-5xl">
          <FadeIn className="text-center">
            <h2 className="section-title">Our Values</h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 0.1}>
                <div className="rounded-lg border border-border bg-background p-8">
                  <h3 className="font-heading text-xl text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      <section className="section-padding bg-background">
        <div className="mx-auto max-w-3xl">
          <FadeIn className="text-center">
            <h2 className="section-title">Accreditations</h2>
            <p className="section-subtitle mx-auto">
              Trusted by industry leaders and loved by our community.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <ul className="mt-10 space-y-4">
              {accreditations.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface px-6 py-4 text-sm text-text-primary"
                >
                  <span className="text-accent">★</span>
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-primary">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <MapPin className="mx-auto h-10 w-10 text-accent" />
            <h2 className="mt-4 font-heading text-3xl text-white sm:text-4xl">
              Visit Us
            </h2>
            <p className="mt-4 text-lg text-white/80">
              14 King Street, Manchester, M2 6AZ
            </p>
            <p className="mt-2 text-sm text-white/60">
              In the heart of Manchester city centre, moments from Market
              Street and Deansgate.
            </p>
            <Link
              href="/contact"
              className="btn-accent mt-8 inline-flex"
            >
              Get Directions & Book →
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
