import Hero from "@/components/Hero";
import ContributionHeatmap from "@/components/ContributionHeatmap";
import Timeline from "@/components/Timeline";
import SkillRadar from "@/components/SkillRadar";
import FeaturedCards from "@/components/FeaturedCards";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <ContributionHeatmap />
      <Timeline />
      <SkillRadar />
      <FeaturedCards />
      <Footer />
    </main>
  );
}
