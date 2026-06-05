"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const filters = ["All", "Colour", "Cuts", "Bridal", "Treatments"] as const;
type Filter = (typeof filters)[number];

const galleryItems: {
  gradient: string;
  client: string;
  service: string;
  category: Exclude<Filter, "All">;
  aspect: string;
}[] = [
  {
    gradient: "from-amber-200 via-yellow-100 to-amber-300",
    client: "Sarah M.",
    service: "Balayage",
    category: "Colour",
    aspect: "aspect-[3/4]",
  },
  {
    gradient: "from-stone-300 via-stone-200 to-stone-400",
    client: "James L.",
    service: "Precision Cut",
    category: "Cuts",
    aspect: "aspect-square",
  },
  {
    gradient: "from-amber-800 via-amber-700 to-amber-900",
    client: "Priya K.",
    service: "Full Colour",
    category: "Colour",
    aspect: "aspect-[4/5]",
  },
  {
    gradient: "from-rose-200 via-pink-100 to-rose-300",
    client: "Jess W.",
    service: "Bridal Updo",
    category: "Bridal",
    aspect: "aspect-[3/4]",
  },
  {
    gradient: "from-gray-200 via-gray-100 to-gray-300",
    client: "Lucy H.",
    service: "Platinum Blonde",
    category: "Colour",
    aspect: "aspect-square",
  },
  {
    gradient: "from-red-800 via-red-700 to-amber-800",
    client: "Emma R.",
    service: "Auburn Tones",
    category: "Colour",
    aspect: "aspect-[4/5]",
  },
  {
    gradient: "from-stone-800 via-stone-700 to-stone-900",
    client: "Michael T.",
    service: "Textured Fade",
    category: "Cuts",
    aspect: "aspect-[3/4]",
  },
  {
    gradient: "from-emerald-200 via-teal-100 to-emerald-300",
    client: "Hannah P.",
    service: "Olaplex Treatment",
    category: "Treatments",
    aspect: "aspect-square",
  },
  {
    gradient: "from-yellow-600 via-amber-500 to-yellow-700",
    client: "Anna B.",
    service: "Honey Highlights",
    category: "Colour",
    aspect: "aspect-[4/5]",
  },
  {
    gradient: "from-rose-100 via-amber-50 to-rose-200",
    client: "Claire D.",
    service: "Bridal Trial",
    category: "Bridal",
    aspect: "aspect-[3/4]",
  },
  {
    gradient: "from-stone-400 via-stone-300 to-stone-500",
    client: "Tom R.",
    service: "Skin Fade",
    category: "Cuts",
    aspect: "aspect-square",
  },
  {
    gradient: "from-amber-400 via-orange-300 to-amber-500",
    client: "Kate D.",
    service: "Ombré",
    category: "Colour",
    aspect: "aspect-[4/5]",
  },
];

export default function GalleryContent() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-background pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center">
            <h1 className="section-title">Our Gallery</h1>
            <p className="section-subtitle mx-auto">
              Browse our portfolio of transformations — colour, cuts, bridal,
              and more.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter
                      ? "bg-primary text-white shadow-md"
                      : "border border-border bg-surface text-text-secondary hover:border-primary hover:text-primary"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {filtered.map((item, index) => (
              <FadeIn key={`${item.client}-${item.service}`} delay={index * 0.05}>
                <div className="group relative mb-4 break-inside-avoid overflow-hidden rounded-lg">
                  <div
                    className={`${item.aspect} bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-110`}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-dark/70 via-dark/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="font-heading text-lg text-white">{item.client}</p>
                    <p className="text-sm text-accent">{item.service}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-12 text-center">
            <Link href="/contact" className="btn-primary px-8 py-4">
              Book Your Transformation →
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
