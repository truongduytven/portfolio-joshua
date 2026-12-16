"use client";

import React from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutAndExperience } from "@/components/sections/AboutAndExperience";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CredentialsAndContact } from "@/components/sections/CredentialsAndContact";

const SpatialScene = dynamic(
  () =>
    import("@/components/three/SpatialScene").then((mod) => mod.SpatialScene),
  { ssr: false }
);

export function PortfolioApp() {
  return (
    <MotionConfig reducedMotion="user">
      <SpatialScene />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutAndExperience />
        <TechStackSection />
        <ProjectsSection />
        <CredentialsAndContact />
      </main>
    </MotionConfig>
  );
}
