import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import BookingCTA from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "Contact & Book | Studio One Hair Manchester",
  description:
    "Book your appointment at Studio One Hair, Manchester. Call 0161 123 4567 or request online. 14 King Street, M2 6AZ.",
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-background pt-16">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl text-text-primary sm:text-5xl">
            Book Your Appointment
          </h1>
          <p className="mt-4 text-lg text-text-secondary">
            We&apos;d love to hear from you. Fill in the form below and
            we&apos;ll confirm within 24 hours.
          </p>
        </div>
      </div>
      <ContactSection />
      <BookingCTA />
    </>
  );
}
