import HeroSection from "../components/home/HeroSection";
import JourneySection from "../components/home/JourneySection";
import PhilosophySection from "../components/home/PhilosophySection";
import TransformationSection from "../components/home/TransformationSection";
import AdvantagesSection from "../components/home/AdvantagesSection";
import CurriculumSection from "../components/home/CurriculumSection";
import PathwaysSection from "../components/home/PathwaysSection";
import ApplicationSection from "../components/home/ApplicationSection";
import CalloutSection from "../components/home/CalloutSection";
import Leadership from "../components/home/Leadership";
import SiteShell from "../components/layout/SiteShell";

export default function HomePage() {
  return (
    <SiteShell>
      <div className="flex flex-col w-full text-on-surface">
        <HeroSection />
        <JourneySection />
        <PhilosophySection />
        <TransformationSection />
        <AdvantagesSection />
        <CurriculumSection />
        <PathwaysSection />
        <ApplicationSection />
        <CalloutSection />
        <Leadership />
      </div>
    </SiteShell>
  );
}
