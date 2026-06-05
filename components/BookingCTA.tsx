import Link from "next/link";
import FadeIn from "./FadeIn";

export default function BookingCTA() {
  return (
    <section className="section-padding bg-primary">
      <div className="mx-auto max-w-4xl text-center">
        <FadeIn>
          <h2 className="font-heading text-3xl font-medium text-white sm:text-4xl lg:text-5xl">
            Ready for Your Transformation?
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-4 text-lg text-white/80">
            Book online in 60 seconds. No waiting, no phone calls needed.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <Link
            href="/contact"
            className="btn-accent mt-8 inline-flex px-10 py-4 text-lg"
          >
            Book Now →
          </Link>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p className="mt-8 text-sm text-white/70">
            Or call us:{" "}
            <a href="tel:01611234567" className="text-accent hover:underline">
              0161 123 4567
            </a>{" "}
            | Mon–Sat 9am–7pm
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
