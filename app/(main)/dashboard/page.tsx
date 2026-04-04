import Link from 'next/link';
import { getUserProfile } from '../../actions'; // Adjusted import path

export default async function DashboardPage() {
  const user = await getUserProfile();
  
  const xp = user?.xp || 0;
  const rank = user?.rank || "Gold IV";
  const semester = user?.semester || "7TH";
  const name = user?.name || "New Cadet";
  
  const percentage = Math.min(100, Math.floor((xp / 10000) * 100));
  const dashoffset = 552.92 - (552.92 * percentage / 100);

  return (
    <div className="w-full flex-col font-body">
      
      {/* Hero Section */}
      <section className="mb-12 relative overflow-hidden rounded-[2rem] bg-surface-container-low p-6 md:p-12 border border-outline-variant/5 shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <img className="w-full h-full object-cover" data-alt="Futuristic glowing blueprint" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGfFkYN47IBR7WfBZuR4Q_sQSXxvWxajiUmgxjvtX4D1ExIBHs3gQbpqtoeL450Lefd-MQmkyB0SLNzm_qMoEdjel4oXJ6RhrIYGZBxceHRhbYux2saHDyFK9Lg_57FPotoPtU6oqP4DSVYauEoCVu07WJK56HKLpRhWgk5ehRL221diFdWTJerycW35R1ajYad_NjY5s5qL5Vy-QZh1A6yweD1L1GCNy-d-POqFj7TSqnX7eY85zBnpPqGco5t9cuDTXyEHCTDj8" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary/20 text-tertiary rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            <span className="material-symbols-outlined text-[14px]">military_tech</span>
            Hero Status Active
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white mb-4 leading-tight">
            Prepare for <span className="text-[#ff544e]">Excellence</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">Your tactical dashboard for mastering academics. Synchronize your modules and crush the semester.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/materials" className="kinetic-gradient text-white font-headline font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg power-glow-primary active:scale-95 duration-200 block text-center">
              Launch Study Session
            </Link>
            <Link href="/schedule" className="bg-white/5 border border-white/10 text-white font-headline font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-white/10 transition-colors active:scale-95 duration-200 block text-center">
              View Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* Gamified Progress Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Circular Progress HUD */}
        <div className="lg:col-span-2 bg-surface-container-low rounded-[2rem] p-8 relative overflow-hidden border border-outline-variant/5">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* SVG Circular Progress */}
              <svg className="w-full h-full -rotate-90">
                <circle className="text-white/5" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12" />
                <circle className="text-[#ff544e]" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset={dashoffset} strokeWidth="12" style={{ filter: "drop-shadow(0 0 8px rgba(255,84,78,0.5))", transition: "stroke-dashoffset 1s ease-out" }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-headline font-bold text-[#ff544e]">{percentage}%</span>
                <span className="text-[10px] font-label font-bold text-on-surface-variant uppercase tracking-widest">Mastery</span>
              </div>
            </div>
            <div className="flex-1 space-y-6">
              <div>
                <h2 className="text-2xl font-headline font-bold text-white mb-1">Daily Progress Maker</h2>
                <p className="text-white/50 text-sm">You've reached your focus threshold for 4 days straight!</p>
              </div>
              <div className="bg-white/5 p-5 rounded-2xl border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Next Goal</span>
                  <span className="material-symbols-outlined text-blue-400">military_tech</span>
                </div>
                <p className="text-white font-medium mb-1">Finish Mechanics Chapter 4</p>
                <p className="text-blue-200 text-[10px]">Reward: "Quantum Leaper" Badge + 500 XP</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reward Badge Card */}
        <div className="bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/5 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-[#ffb3ad]/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(255,179,173,0.1)]">
            <span className="material-symbols-outlined text-6xl text-[#ffb3ad]">stars</span>
          </div>
          <h3 className="text-xl font-headline font-bold text-white mb-2">Latest Achievement</h3>
          <p className="text-white/50 text-sm mb-6">"Mechanics Master" earned for completing 10 consecutive modules.</p>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full kinetic-gradient" style={{ width: `${percentage}%` }}></div>
          </div>
          <p className="mt-2 text-[10px] text-[#ffb3ad] font-bold uppercase tracking-widest">
            Level {Math.floor(xp / 1000) || 1} • {xp} / {(Math.floor(xp / 1000) + 1) * 1000} XP
          </p>
        </div>
      </div>

      {/* Bento Grid Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/materials" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
          <span className="material-symbols-outlined text-[#ff544e] mb-4 text-3xl">inventory_2</span>
          <h4 className="font-headline font-bold text-white mb-2">Materials Required</h4>
          <p className="text-xs text-white/50 leading-relaxed">Check 12 pending resources for upcoming labs.</p>
        </Link>
        <Link href="/schedule" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
          <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">event_upcoming</span>
          <h4 className="font-headline font-bold text-white mb-2">Exams Schedule</h4>
          <p className="text-xs text-white/50 leading-relaxed">Mid-semester assessments begin in 8 days.</p>
        </Link>
        <Link href="/placement" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
          <span className="material-symbols-outlined text-blue-400 mb-4 text-3xl">work_history</span>
          <h4 className="font-headline font-bold text-white mb-2">Placement Prep</h4>
          <p className="text-xs text-white/50 leading-relaxed">Top tech firms recruiting in your department.</p>
        </Link>
        <Link href="/higher-study" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
          <span className="material-symbols-outlined text-emerald-400 mb-4 text-3xl">school</span>
          <h4 className="font-headline font-bold text-white mb-2">Entrance Prep</h4>
          <p className="text-xs text-white/50 leading-relaxed">GRE/GATE strategy sessions now open.</p>
        </Link>
      </div>
    </div>
  );
}
