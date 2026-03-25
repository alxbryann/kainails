import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#fbf9f4] text-[#31332c]">
      <Navbar />
      <Hero />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <Footer />
    </main>
  );
}
