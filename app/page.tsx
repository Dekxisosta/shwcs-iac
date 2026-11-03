import { BookingProvider } from "@/components/BookingContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Studio from "@/components/Studio";
import Services from "@/components/Services";
import Reel from "@/components/Reel";
import Dentists from "@/components/Dentists";
import Journey from "@/components/Journey";
import Booking from "@/components/Booking";
import PatientInfo from "@/components/PatientInfo";
import Faq from "@/components/Faq";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageEffects from "@/components/PageEffects";

export default function Home() {
  return (
    <>
      <div className="demo">Demo site: the clinic, staff, prices and reviews are fictional.</div>
      <Header />
      <BookingProvider>
        <main id="top">
          <Hero />
          <Trust />
          <Studio />
          <Services />
          <Reel />
          <Dentists />
          <Journey />
          <Booking />
          <PatientInfo />
          <Faq />
          <Reviews />
          <Contact />
        </main>
      </BookingProvider>
      <Footer />
      <PageEffects />
    </>
  );
}
