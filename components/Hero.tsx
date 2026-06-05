"use client";

import Link from "next/link";
import { Calendar, Star, Scissors, Trophy } from "lucide-react";
import FadeIn from "./FadeIn";

function HairSilhouette() {
  return (
    <svg
      className="pointer-events-none absolute right-0 top-1/2 h-[80%] w-1/2 -translate-y-1/2 opacity-[0.06]"
      viewBox="0 0 400 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M200 50 C120 50 60 120 60 200 C60 280 80 340 100 400 C120 460 140 520 160 560 C170 580 190 590 200 590 C210 590 230 580 240 560 C260 520 280 460 300 400 C320 340 340 280 340 200 C340 120 280 50 200 50Z"
        fill="#6B1E3D"
      />
      <path
        d="M200 80 C150 80 110 130 100 180 C90 230 95 280 110 320 C125 360 145 390 160 410 C175 430 190 440 200 440 C210 440 225 430 240 410 C255 390 275 360 290 320 C305 280 310 230 300 180 C290 130 250 80 200 80Z"
        fill="#8B2E52"
        opacity="0.5"
      />
      <path
        d="M80 220 C40 260 20 320 30 380 C40 440 70 480 110 500"
        stroke="#6B1E3D"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M320 220 C360 260 380 320 370 380 C360 440 330 480 290 500"
        stroke="#6B1E3D"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden diagonal-texture bg-background pt-24">
      <HairSilhouette />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex-1 text-center lg:text-left">
          <FadeIn>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Manchester&apos;s Premier Hair Studio
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="font-heading text-4xl font-medium leading-tight text-text-primary sm:text-5xl lg:text-6xl xl:text-7xl">
              Where Every Visit is a{" "}
              <span className="italic text-primary">Transformation</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-6 max-w-xl text-lg text-text-secondary lg:mx-0 mx-auto">
              Award-winning colourists and stylists in the heart of Manchester.
              Because your hair deserves the best.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/contact" className="btn-primary px-8 py-4 text-base">
                Book Your Appointment →
              </Link>
              <Link href="/gallery" className="btn-outline px-8 py-4 text-base">
                View Our Work
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary lg:justify-start">
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-accent text-accent" />
                4.9 Rating
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span className="flex items-center gap-2">
                <Scissors className="h-4 w-4 text-primary" />
                2000+ Happy Clients
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-primary" />
                8 Years in Manchester
              </span>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} direction="left" className="w-full max-w-sm lg:max-w-md">
          <div className="rounded-2xl border border-border bg-surface p-8 shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Calendar className="h-7 w-7 text-primary" />
            </div>
            <p className="text-sm font-medium uppercase tracking-wider text-text-secondary">
              Next Available
            </p>
            <p className="mt-2 font-heading text-2xl text-text-primary">
              Today at 2:30pm
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              Limited slots this week — book early to secure your preferred time.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center text-sm font-semibold text-primary transition-colors hover:text-primary-light"
            >
              Book This Slot →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
