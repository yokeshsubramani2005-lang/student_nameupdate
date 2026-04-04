"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "@/utils/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function UserProfile() {
  const [user, setUser] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    // 1. Initial fetch
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    fetchUser();

    // 2. Auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    // 3. Click-away listener
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      subscription.unsubscribe();
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const metadata = user?.user_metadata || {};
  const displayName = metadata.full_name || user?.email?.split("@")[0] || "Cadet";
  const avatarUrl = metadata.avatar_url || null;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Trigger */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 p-1.5 pr-4 rounded-full bg-white/[0.03] border border-white/5 hover:bg-white/[0.07] hover:border-white/10 transition-all group"
      >
        <div className="relative shrink-0">
          {avatarUrl ? (
            <img 
              src={avatarUrl} 
              alt="Avatar" 
              className="w-8 h-8 rounded-full object-cover border border-[#ff544e]/30"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center border border-primary-container/30">
              <span className="text-[10px] font-black text-[#ff544e] tracking-tighter uppercase">{displayName.slice(0, 2)}</span>
            </div>
          )}
          <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0e0e11] shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
        </div>
        <div className="hidden sm:flex flex-col items-start translate-y-[1px]">
          <span className="text-[10px] font-black uppercase tracking-widest text-white/90 group-hover:text-white transition-colors">{displayName}</span>
          <span className="text-[8px] font-bold text-[#ff544e]/60 tracking-[0.2em] uppercase">Tactical Unit Authorized</span>
        </div>
      </button>
      
      {/* Dropdown Menu */}
      <div 
        className={`absolute top-[calc(100%+12px)] right-0 w-64 bg-[#14141a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 z-[100]
          ${isOpen ? "opacity-100 translate-y-0 scale-100 pointer-events-auto" : "opacity-0 -translate-y-2 scale-95 pointer-events-none"}
        `}
      >
        {/* Header */}
        <div className="p-4 bg-white/[0.02] border-b border-white/5">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ff544e] mb-1">Authenticated Cadet</p>
          <p className="text-white font-bold text-sm truncate">{user?.email || "Guest"}</p>
        </div>

        {/* Links */}
        <div className="p-2 space-y-1">
          <Link 
            href="/profile" 
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.05] transition-all group"
            onClick={() => setIsOpen(false)}
          >
            <span className="material-symbols-outlined text-xl text-white/30 group-hover:text-[#ff544e] transition-colors">person</span>
            <span className="text-xs font-bold uppercase tracking-widest">Profile Intel</span>
          </Link>
          <Link 
            href="/settings" 
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.05] transition-all group"
            onClick={() => setIsOpen(false)}
          >
            <span className="material-symbols-outlined text-xl text-white/30 group-hover:text-[#ff544e] transition-colors">settings</span>
            <span className="text-xs font-bold uppercase tracking-widest">System Params</span>
          </Link>
        </div>

        {/* Action */}
        <div className="p-2 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#ff544e]/70 hover:text-[#ff544e] hover:bg-[#ff544e]/10 transition-all group"
          >
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">logout</span>
            <span className="text-xs font-black uppercase tracking-widest">Terminate Session</span>
          </button>
        </div>
      </div>
    </div>
  );
}
