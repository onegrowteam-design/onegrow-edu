"use client";

import React from "react";
import { useAcademy } from "@/context/AcademyContext";
import { HeroSection } from "./HeroSection";
import { CourseCatalog } from "./CourseCatalog";
import { LearningPaths } from "./LearningPaths";
import { WhyTechIT } from "./WhyTechIT";
import { TestimonialsAndFAQ } from "./TestimonialsAndFAQ";

export function TechITApp() {
  const {
    currency,
    clearCart,
    addMultipleToCart,
    setSelectedCourse,
    setIsCartOpen,
    setIsDemoOpen,
  } = useAcademy();

  const handleEnrollCourse = (courseId: string) => {
    clearCart();
    addMultipleToCart([courseId]);
    setIsCartOpen(true);
  };

  const handleEnrollPath = (courseIds: string[]) => {
    clearCart();
    addMultipleToCart(courseIds);
    setIsCartOpen(true);
  };

  return (
    <main className="flex-1">
      <HeroSection onOpenDemoModal={() => setIsDemoOpen(true)} />
      <CourseCatalog
        currency={currency}
        onEnrollCourse={handleEnrollCourse}
        onSelectCourse={setSelectedCourse}
      />
      <LearningPaths onEnrollPath={handleEnrollPath} />
      <WhyTechIT />
      <TestimonialsAndFAQ />
    </main>
  );
}
