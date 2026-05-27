"use client";

import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import NoiseOverlay from "@/components/NoiseOverlay";
import VideoBackground from "@/components/VideoBackground";
import WebGLScene from "@/components/WebGLScene";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FrameScreen from "@/components/FrameScreen";
import ProgressIndicator from "@/components/ProgressIndicator";
import HeroSection from "@/components/HeroSection";
import AboutJourneySection from "@/components/AboutJourneySection";
import ProjectsSection from "@/components/ProjectsSection";
import MyProjects from "@/components/MyProjects";
import SideProjects from "@/components/SideProjects";
import SkillsLogos from "@/components/SkillsLogos";

export default function Home() {
  return (
    <>
      <Loader />
      <CustomCursor />
      <NoiseOverlay />
      <WebGLScene />
      <VideoBackground />
      <Header />
      <ProgressIndicator />

      <FrameScreen>
        <main>
          <HeroSection />
          <AboutJourneySection />
          <ProjectsSection />
          <MyProjects />
          <SideProjects />
          <SkillsLogos />
        </main>
      </FrameScreen>

      <Footer />
    </>
  );
}
