"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { AcademyProvider, useAcademy } from "@/context/AcademyContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CourseDetailModal } from "./CourseDetailModal";
import { CartDrawer } from "./CartDrawer";
import { LoginModal } from "./LoginModal";
import { DemoModal } from "./DemoModal";

function GlobalModals() {
  const {
    currency,
    clearCart,
    addMultipleToCart,
    selectedCourse,
    setSelectedCourse,
    setIsCartOpen,
    isDemoOpen,
    setIsDemoOpen,
  } = useAcademy();

  const handleEnrollNow = (courseId: string) => {
    clearCart();
    addMultipleToCart([courseId]);
    setSelectedCourse(null);
    setIsCartOpen(true);
  };

  return (
    <>
      <CourseDetailModal
        course={selectedCourse}
        currency={currency}
        onClose={() => setSelectedCourse(null)}
        onEnrollNow={handleEnrollNow}
      />
      <CartDrawer />
      <LoginModal />
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </>
  );
}

function ShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {children}
        <LoginModal />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      {children}
      <Footer />
      <GlobalModals />
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AcademyProvider>
      <ShellLayout>{children}</ShellLayout>
    </AcademyProvider>
  );
}
