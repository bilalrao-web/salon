import FadeIn from "./FadeIn";

const testimonials = [
  {
    quote:
      "I've been coming to Studio One for 4 years and would never go anywhere else. Emma always knows exactly what I want. The salon is beautiful, the team are lovely, and my hair always looks incredible.",
    author: "Rachel T.",
    location: "Didsbury",
  },
  {
    quote:
      "Had my bridal hair done here and it was absolutely perfect. From the trial to the big day, everything was stress-free and stunning. Cried when I looked in the mirror (happy tears!)",
    author: "Sophie W.",
    location: "Chorlton",
  },
  {
    quote:
      "Went in for a full balayage and the result was beyond what I imagined. The colour is so natural and exactly what I showed on my inspiration board. Booked my next appointment before I left!",
    author: "Aisha K.",
    location: "Salford",
  },
];

function Stars() {
  return (
    <span className="text-accent" aria-label="5 out of 5 stars">
      ★★★★★
    </span>
  );
}

export default function Testimonials() {
  return (
    <section className="section-padding bg-background">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <h2 className="section-title">Loved by Manchester</h2>
        </FadeIn>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <FadeIn key={item.author} delay={index * 0.15}>
              <div className="relative h-full rounded-lg bg-surface p-8 shadow-md">
                <span
                  className="absolute left-6 top-4 font-heading text-6xl leading-none text-accent/30"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <div className="relative z-10 pt-8">
                  <Stars />
                  <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                    {item.quote}
                  </p>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="font-medium text-text-primary">{item.author}</p>
                    <p className="text-sm text-text-secondary">{item.location}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
