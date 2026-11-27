import HeroSection from "../components/HeroSection";
import Logotype from "../components/Logotype";
import ServicesIntro from "../components/Serviceintro";
import ServicesSection from "../components/Servicesection";


export default function Home() {
  return (
    <main>
      <HeroSection/>
      <Logotype/>
      <ServicesIntro/>
      <ServicesSection/>
    </main>
  );
}