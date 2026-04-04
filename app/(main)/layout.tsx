"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import ChatBot from "@/components/ChatBot";
import StressAssessmentModal from "@/components/StressAssessmentModal";
import NotificationManager from "@/components/NotificationManager";
import UserProfile from "@/components/UserProfile";

import Sidebar from "@/components/Sidebar";

const navItems = [
  { label: "Home", href: "/dashboard", icon: "space_dashboard" },
  { label: "Materials", href: "/materials", icon: "book_4" },
  { label: "Exams", href: "/schedule", icon: "history_edu" },
  { label: "Placement", href: "/placement", icon: "work" },
  { label: "Higher Study", href: "/higher-study", icon: "school" },
  { label: "Communities", href: "/communities", icon: "groups" },
  { label: "Progress", href: "/dashboard/progress", icon: "monitoring" },
  { label: "Well-being", href: "/stress-analytics", icon: "psychology_alt" },
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Sync state on navigation
  useEffect(() => {
    setIsMobileOpen(false);
    if (window.innerWidth >= 768) {
      setIsCollapsed(true);
    }
  }, [pathname]);

  const activeTab = navItems.find(i => pathname === i.href || pathname.startsWith(i.href + "/"))?.label || "Heroic HUD";

  return (
    <div className="min-h-screen bg-[#0e0e11] text-white font-body selection:bg-[#ff544e]/30 selection:text-white flex overflow-hidden">
      
      <Sidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        navItems={navItems}
      />

      {/* Main Content Area */}
      <main 
        className={`flex-1 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] h-screen overflow-y-auto w-full
          ${isCollapsed ? "md:ml-[80px]" : "md:ml-[260px]"}
          pt-16 md:pt-0
        `}
      >
        <div className="hidden md:flex h-[80px] items-center px-8 border-b border-white/[0.02] sticky top-0 bg-[#0e0e11]/80 backdrop-blur-xl z-[40] justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ff544e] mb-1">Mission Module</span>
            <h1 className="font-headline text-2xl font-black uppercase text-white tracking-widest leading-none">
              {activeTab}
            </h1>
          </div>
          <UserProfile />
        </div>
        
        {/* Render child pages */}
        <div className="p-4 md:p-8 max-w-[1400px] mx-auto min-h-[calc(100vh-80px)]">
          {children}
        </div>
      </main>

      <ChatBot />
      <StressAssessmentModal />
      <NotificationManager />
    </div>
  );
}
