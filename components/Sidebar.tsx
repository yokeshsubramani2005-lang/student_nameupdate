"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (v: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (v: boolean) => void;
  navItems: { label: string; href: string; icon: string }[];
}

export default function Sidebar({ 
  isCollapsed, 
  setIsCollapsed, 
  isMobileOpen, 
  setIsMobileOpen, 
  navItems 
}: SidebarProps) {
  const pathname = usePathname();

  const activeItem = navItems.find(i => pathname === i.href || pathname.startsWith(i.href + "/"));

  return (
    <>
      {/* Mobile Header (Fixed Top) */}
      <div className="md:hidden fixed top-0 left-0 w-full h-16 z-40 bg-[#0e0e11]/90 backdrop-blur-md border-b border-white/5 flex items-center px-4 justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <span className="font-headline uppercase font-black tracking-widest text-[#ff544e] text-xs">
            {activeItem?.label || "Heroic HUD"}
          </span>
        </div>
        <div className="w-8 h-8 rounded shrink-0 bg-primary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </div>
      </div>

      {/* Mobile Overlay */}
      <div 
        className={`md:hidden fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 left-0 h-full z-[70] bg-[#0e0e11] border-r border-white/[0.03] flex flex-col transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${isCollapsed ? "w-[80px]" : "w-[260px]"}
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Header / Brand */}
        <div className="h-[80px] flex items-center px-6 justify-between overflow-hidden shrink-0">
          <div className={`flex items-center gap-3 transition-all duration-300 ${isCollapsed ? "opacity-0 -translate-x-4" : "opacity-100 translate-x-0"}`}>
            <div className="w-8 h-8 rounded shrink-0 bg-primary-container/20 border border-primary-container/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px] text-[#ff544e]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            </div>
            <div className="flex flex-col">
                <span className="font-headline font-black uppercase tracking-widest text-white text-[12px] leading-tight">HEROIC</span>
                <span className="font-headline font-black uppercase tracking-[0.3em] text-[#ff544e] text-[10px] leading-tight">CORE HUD</span>
            </div>
          </div>

          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-all hidden md:flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-xl">
              {isCollapsed ? "menu" : "menu_open"}
            </span>
          </button>
          
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="p-2 text-white/40 hover:text-white md:hidden"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto no-scrollbar overflow-x-hidden">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className="group relative block"
              >
                {/* Custom Tooltip (Desktop Collapsed only) */}
                {isCollapsed && (
                    <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#1a1a20] text-white text-[10px] font-black uppercase tracking-widest rounded border border-white/5 shadow-2xl opacity-0 scale-90 translate-x-1 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 transition-all pointer-events-none z-[100] whitespace-nowrap">
                        {item.label}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-[#1a1a20]"/>
                    </div>
                )}

                <div 
                  className={`relative flex items-center h-12 rounded-xl transition-all duration-300 
                    ${isActive ? "bg-white/[0.06] shadow-[0_0_20px_rgba(255,84,78,0.1)]" : "hover:bg-white/[0.03]"} 
                  `}
                >
                  {/* Left Indicator bar */}
                  <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full transition-all duration-300
                    ${isActive ? "bg-[#ff544e] opacity-100" : "bg-transparent opacity-0"}
                  `}/>
                  
                  {/* Icon Area */}
                  <div className="w-[56px] h-full flex items-center justify-center shrink-0">
                    <span 
                      className={`material-symbols-outlined text-2xl transition-all duration-300
                        ${isActive ? "text-[#ff544e]" : "text-white/40 group-hover:text-white/70"}
                      `}
                      style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      {item.icon}
                    </span>
                  </div>

                  {/* Label Area */}
                  <div className={`transition-all duration-300 overflow-hidden whitespace-nowrap
                    ${isCollapsed ? "w-0 opacity-0" : "w-[170px] opacity-100"}
                  `}>
                    <span 
                      className={`text-[11px] font-headline uppercase tracking-[0.1em] transition-all duration-300
                        ${isActive ? "text-white font-black" : "text-white/50 font-bold group-hover:text-white/80"}
                      `}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User Mini Profile */}
        <div className="p-4 border-t border-white/[0.03] space-y-4 shrink-0">
            <div className={`flex items-center gap-3 transition-all duration-300 ${isCollapsed ? "justify-center" : "px-2"}`}>
                <div className="relative shrink-0">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0hV8oXr4IK3mcYeV6c4G5ZaXKAr1yyNqhh_sUpRzWFYA-cJoEUQSNncj2v4XL1AMaBUPcXfkg-Kim7J-Gd975n6JL5bZzf1u9B755is5TnPmxfl2EB7OAauOFJV6tOA-Ti-lUqhD1EfrkgY4S-utux0IejBBFf3E0c_5nyCSQm_ga-XEkliIIjtpKVJby3tFAwJaFyNySCxrHAgn8khcMmvslMznqUvwc8CBXp64PBSI68iTuoPfep2p0tSTwf1aZWL_0g_Yr-wM"
                        className="w-9 h-9 rounded-full object-cover border border-[#ff544e]/20"
                        alt="Profile"
                    />
                    <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0e0e11] shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                </div>
                <div className={`flex flex-col transition-all duration-300 overflow-hidden ${isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"}`}>
                    <span className="text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">Hero Cadet</span>
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#ff544e] whitespace-nowrap">Online Status</span>
                </div>
            </div>
        </div>
      </aside>
    </>
  );
}
