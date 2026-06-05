"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import FadeIn from "./FadeIn";

const services = [
  "Precision Cuts",
  "Colour & Highlights",
  "Treatments & Masks",
  "Bridal Hair",
  "Blow Dry & Styling",
  "Hair & Scalp Treatments",
];

export default function ContactSection() {
  return (
    <section className="section-padding bg-surface" id="contact">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle mx-auto">
            Request an appointment and we&apos;ll confirm within 24 hours.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <FadeIn delay={0.1}>
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="07XXX XXXXXX"
                />
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="datetime" className="mb-1.5 block text-sm font-medium">
                  Preferred Date / Time
                </label>
                <input
                  type="text"
                  id="datetime"
                  name="datetime"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="e.g. Saturday 15th, 2pm"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Tell us about your hair goals..."
                />
              </div>
              <button type="submit" className="btn-primary w-full py-4">
                Request Appointment
              </button>
            </form>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-8">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-sm text-text-secondary">
                      14 King Street, Manchester, M2 6AZ
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a
                      href="tel:01611234567"
                      className="text-sm text-text-secondary hover:text-primary"
                    >
                      0161 123 4567
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a
                      href="mailto:hello@studioonehair.co.uk"
                      className="text-sm text-text-secondary hover:text-primary"
                    >
                      hello@studioonehair.co.uk
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Opening Hours</p>
                    <p className="text-sm text-text-secondary">
                      Mon–Fri: 9am–7pm
                      <br />
                      Sat: 8am–6pm
                      <br />
                      Sun: 10am–4pm
                    </p>
                  </div>
                </div>
              </div>

              <p className="rounded-lg bg-background p-4 text-sm text-text-secondary">
                <strong className="text-text-primary">Parking:</strong> NCP
                King Street car park is a 2-minute walk. Street parking available
                on Deansgate after 6pm and all day Sunday.
              </p>

              <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-lg bg-dark">
                <div className="absolute inset-0 bg-gradient-to-br from-stone-800 to-stone-900 opacity-80" />
                <div className="relative z-10 text-center">
                  <MapPin className="mx-auto h-10 w-10 text-accent" />
                  <p className="mt-3 font-heading text-lg text-white">
                    14 King Street
                  </p>
                  <p className="text-sm text-white/60">Manchester, M2 6AZ</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
