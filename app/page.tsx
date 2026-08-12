"use client";

import AmphibiousShowcase from "./components/AmphibiousShowcase";
import AssetFlywheel from "./components/AssetFlywheel";
import CommunityFooter from "./components/CommunityFooter";
import HeroMotion from "./components/HeroMotion";
import {
  ComplianceSection,
  PositioningSection,
  RoadmapSection,
  TechnologySection,
  TokenEconomySection,
} from "./components/HomeV2Sections";
import SubscriptionDemo from "./components/SubscriptionDemo";

export default function Home() {
  return (
    <main>
      <HeroMotion />
      <PositioningSection />
      <AmphibiousShowcase />
      <TokenEconomySection />
      <AssetFlywheel />
      <TechnologySection />
      <RoadmapSection />
      <ComplianceSection />
      <SubscriptionDemo />
      <CommunityFooter />
    </main>
  );
}
