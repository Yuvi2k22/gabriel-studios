"use client";
import { useRef } from "react";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";

export default function Home() {
  const servicesRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <HeroSection scrollToRef={servicesRef} />
      <ServicesSection sectionRef={servicesRef} />
    </>
  );
}
