import Header from "@/components/Header";
import Hero from "@/components/Hero";
import {
  FAQ,
  Testimonials,
  HowItWorks,
  ContactSection,
  WhatsAppButton,
} from "@/components/InteractiveSections";
import {
  WhyChooseUs,
  Services,
  HealthPackages,
  HomeCollection,
} from "@/components/Sections";
import Footer from "@/components/Footer";
import BookingBar from "@/components/BookingBar";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <HealthPackages />
        <HomeCollection />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <BookingBar />
    </>
  );
}
