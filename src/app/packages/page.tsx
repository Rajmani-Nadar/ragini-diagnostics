import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PackageBrowser from "@/components/PackageBrowser";
import BookingBar from "@/components/BookingBar";
export default function PackagesPage() {
  return (
    <>
      <Header />
      <main>
        <PackageBrowser />
      </main>
      <Footer />
      <BookingBar />
    </>
  );
}
