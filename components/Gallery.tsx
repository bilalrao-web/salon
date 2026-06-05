"use client";

import Link from "next/link";
import FadeIn from "./FadeIn";

const galleryItems = [
  {
    gradient: "from-amber-200 via-yellow-100 to-amber-300",
    client: "Sarah M.",
    service: "Balayage",
  },
  {
    gradient: "from-stone-300 via-stone-200 to-stone-400",
    client: "James L.",
    service: "Precision Cut",
  },
  {
    gradient: "from-amber-800 via-amber-700 to-amber-900",
    client: "Priya K.",
    service: "Full Colour",
  },
  {
    gradient: "from-red-800 via-red-700 to-amber-800",
    client: "Emma R.",
    service: "Auburn Tones",
  },
  {
    gradient: "from-gray-200 via-gray-100 to-gray-300",
    client: "Lucy H.",
    service: "Platinum Blonde",
  },
  {
    gradient: "from-yellow-600 via-amber-500 to-yellow-700",
    client: "Anna B.",
    service: "Honey Highlights",
  },
  {
    gradient: "from-stone-800 via-stone-700 to-stone-900",
    client: "Michael T.",
    service: "Textured Fade",
  },
  {
    gradient: "from-rose-200 via-pink-100 to-rose-300",
    client: "Jess W.",
    service: "Bridal Updo",
  },
  {
    gradient: "from-amber-400 via-orange-300 to-amber-500",
    client: "Kate D.",
    service: "Ombré",
  },
];

export default function Gallery() {
  return (
    <section className="section-padding bg-surface" id="gallery">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <h2 className="section-title">Our Work Speaks for Itself</h2>
          <p className="section-subtitle mx-auto">
            Real results from real clients.
          </p>
        </FadeIn>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, index) => (
            <FadeIn key={item.client} delay={index * 0.08}>
              <div className="group relative mb-4 break-inside-avoid overflow-hidden rounded-lg">
                <div
                  className={`aspect-[3/4] bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-110`}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-dark/70 via-dark/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="font-heading text-lg text-white">{item.client}</p>
                  <p className="text-sm text-accent">{item.service}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10 text-center">
          <Link href="/gallery" className="btn-outline">
            See Full Gallery →
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
