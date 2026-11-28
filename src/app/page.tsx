import { CommunityLinks } from "@/components/home/CommunityLinks";
import { FeaturedEvents } from "@/components/home/FeaturedEvents";
import { HeroSection } from "@/components/home/HeroSection";
import { LatestRecap } from "@/components/home/LatestRecap";
import { ScrollMarqueeBand } from "@/components/home/ScrollMarqueeBand";
import { ElasticDivider } from "@/components/ui/ElasticDivider";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScrollMarqueeBand />
      <FeaturedEvents />
      <ElasticDivider />
      <LatestRecap />
      <CommunityLinks />
    </>
  );
}
