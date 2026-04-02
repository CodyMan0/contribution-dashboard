import Nav from "@/components/Nav";
import FloatingPlane from "@/components/FloatingPlane";
import Hero from "@/components/Hero";
import SkillRadar from "@/components/SkillRadar";
import FeaturedCards from "@/components/FeaturedCards";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <FloatingPlane />
      <main className="h-dvh overflow-y-auto snap-y snap-mandatory">
        <Hero />
        <SkillRadar />
        <FeaturedCards />
        <Footer />
      </main>
    </>
  );
}
