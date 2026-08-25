import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesBrowser from "@/components/ServicesBrowser";
import BookingBar from "@/components/BookingBar";
export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesBrowser />
      </main>
      <Footer />
      <BookingBar />
    </>
  );
}
