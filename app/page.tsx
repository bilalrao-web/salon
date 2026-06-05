import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/Hero"));
const ServicesPreview = dynamic(() => import("@/components/ServicesPreview"));
const BookingCTA = dynamic(() => import("@/components/BookingCTA"));
const Gallery = dynamic(() => import("@/components/Gallery"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const TeamSection = dynamic(() => import("@/components/TeamSection"));
const PricingTable = dynamic(() => import("@/components/PricingTable"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <BookingCTA />
      <Gallery />
      <Testimonials />
      <TeamSection />
      <PricingTable />
      <ContactSection />
    </>
  );
}
