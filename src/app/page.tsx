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
import { ContactProvider } from "@/components/ContactContext";
import ContactModal from "@/components/ContactModal";
import { useContact } from "@/components/ContactContext";

function ContactModalConsumer() {
  const { isOpen, closeContact } = useContact();
  return <ContactModal isOpen={isOpen} onClose={closeContact} />;
}

export default function Home() {
  return (
    <ContactProvider>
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
      <ContactModalConsumer />
    </ContactProvider>
  );
}
