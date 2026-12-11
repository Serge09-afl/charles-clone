import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Needs from "@/components/Needs";
import Committee from "@/components/Committee";
import Reviews from "@/components/Reviews";
import Articles from "@/components/Articles";
import Footer from "@/components/Footer";

// Page serveur : aucun JavaScript inutile envoyé au navigateur, sauf pour le menu (Header).
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Needs />
        <Committee />
        <Reviews />
        <Articles />
      </main>
      <Footer />
    </>
  );
}
