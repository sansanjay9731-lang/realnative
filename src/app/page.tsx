import { Hero } from "@/components/sections/Hero";
import { ProblemAgitation } from "@/components/sections/ProblemAgitation";
import { TrustArchitecture } from "@/components/sections/TrustArchitecture";
import { SocialProof } from "@/components/sections/SocialProof";
import { SubscriptionFunnel } from "@/components/sections/SubscriptionFunnel";
import { CommunityBelonging } from "@/components/sections/CommunityBelonging";
import { QRTraceability } from "@/components/sections/QRTraceability";
import { FOMOSeasonality } from "@/components/sections/FOMOSeasonality";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemAgitation />
      <TrustArchitecture />
      <SocialProof />
      <SubscriptionFunnel />
      <CommunityBelonging />
      <QRTraceability />
      <FOMOSeasonality />
      <FinalCTA />
    </>
  );
}
