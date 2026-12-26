import Navbar from "./components/layout/Navbar";
// import Footer from "./components/layout/Footer";

import  Footer  from "@/app/components/footer";

import Hero from "./components/home/Hero";
import StandardSection from "./components/home/StandardSection";
import Craftsmanship from "./components/home/Craftsmanship";
import Process from "./components/home/Process";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <StandardSection />

        <Craftsmanship />

        <Process />
      </main>

      <Footer />
    </>
  );
}