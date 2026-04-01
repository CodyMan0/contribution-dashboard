import Hero from "@/components/Hero";
import SkillRadar from "@/components/SkillRadar";
import FeaturedCards from "@/components/FeaturedCards";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <SkillRadar />
      <FeaturedCards />
      <Footer />
    </main>
  );
}
