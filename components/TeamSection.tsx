import FadeIn from "./FadeIn";

const team = [
  {
    name: "Emma Clarke",
    title: "Senior Stylist & Colour Specialist",
    bio: "8 years at Studio One. Balayage expert.",
    initials: "EC",
    gradient: "from-primary to-primary-light",
    instagram: "@emma_studioone",
  },
  {
    name: "Sophie Reid",
    title: "Master Colourist",
    bio: "Trained in Paris. Specialises in blondes and creative colour.",
    initials: "SR",
    gradient: "from-accent to-amber-600",
    instagram: "@sophie_reid_hair",
  },
  {
    name: "Jake Morris",
    title: "Men's Grooming & Texture",
    bio: "The team's texture and fade specialist.",
    initials: "JM",
    gradient: "from-stone-700 to-stone-900",
    instagram: "@jake_morris_cuts",
  },
];

export default function TeamSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <h2 className="section-title">Meet Your Stylists</h2>
          <p className="section-subtitle mx-auto">
            Passionate professionals who love what they do.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <FadeIn key={member.name} delay={index * 0.12}>
              <div className="card-hover rounded-lg border border-border bg-background p-8 text-center">
                <div
                  className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${member.gradient} text-2xl font-semibold text-white`}
                >
                  {member.initials}
                </div>
                <h3 className="mt-6 font-heading text-xl text-text-primary">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {member.title}
                </p>
                <p className="mt-3 text-sm text-text-secondary">{member.bio}</p>
                <p className="mt-4 text-sm text-accent">{member.instagram}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
