import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import About from "@/components/About";
import Carta from "@/components/Carta";
import Nights from "@/components/Nights";
import Events from "@/components/Events";
import Services from "@/components/Services";
import Hours from "@/components/Hours";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <About />
        <Carta />
        <Nights />
        <Events />
        <Services />
        <Hours />
        <Reservation />
      </main>
      <Footer />
      <div className="grain" aria-hidden />
    </>
  );
}
