"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function PlacementPage() {
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [analyzed, setAnalyzed] = useState<Record<string, boolean>>({});

  const toggleApply = (company: string) => setApplied(prev => ({...prev, [company]: true}));
  const toggleAnalyze = (company: string) => setAnalyzed(prev => ({...prev, [company]: true}));

  return (
    <div className="bg-background text-on-background font-body selection:bg-primary-container selection:text-white">
      
{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-xl bg-gradient-to-b from-[#1c1b1f] to-transparent shadow-[0_4px_20px_rgba(226,54,54,0.15)]">
<div className="flex justify-between items-center px-6 py-4 w-full">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
<img alt="Hero Profile" data-alt="high-tech digital avatar of a young tech operative with neon accents and futuristic headset" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0hV8oXr4IK3mcYeV6c4G5ZaXKAr1yyNqhh_sUpRzWFYA-cJoEUQSNncj2v4XL1AMaBUPcXfkg-Kim7J-Gd975n6JL5bZzf1u9B755is5TnPmxfl2EB7OAauOFJV6tOA-Ti-lUqhD1EfrkgY4S-utux0IejBBFf3E0c_5nyCSQm_ga-XEkliIIjtpKVJby3tFAwJaFyNySCxrHAgn8khcMmvslMznqUvwc8CBXp64PBSI68iTuoPfep2p0tSTwf1aZWL_0g_Yr-wM"/>
</div>
<h1 className="font-['Space_Grotesk'] font-bold tracking-tighter uppercase text-xl font-black tracking-widest text-[#ff544e]">STRATEGY HUB</h1>
</div>
<div className="hidden md:flex gap-8">
<Link className="font-['Space_Grotesk'] font-bold tracking-tighter uppercase text-[#ffb3ad] transition-colors" href="/dashboard">HQ</Link>
<Link className="font-['Space_Grotesk'] font-bold tracking-tighter uppercase text-neutral-400 hover:text-[#ffb3ad] transition-colors" href="/placement">INTEL</Link>
<Link className="font-['Space_Grotesk'] font-bold tracking-tighter uppercase text-neutral-400 hover:text-[#ffb3ad] transition-colors" href="/materials">DANGER ROOM</Link>
<Link className="font-['Space_Grotesk'] font-bold tracking-tighter uppercase text-neutral-400 hover:text-[#ffb3ad] transition-colors" href="/schedule">MISSION</Link>
</div>
<button className="material-symbols-outlined text-[#ffb3ad] scale-95 transition-transform" data-icon="smart_toy">smart_toy</button>
</div>
</header>
<main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
{/* Section 1: Academic Intel (Top) */}
<section className="relative overflow-hidden bg-surface-container-low rounded-xl p-8 ghost-border">
<div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl"></div>
<div className="relative z-10 flex flex-col md:flex-row md:items-end gap-8">
<div className="flex-1 space-y-4">
<h2 className="font-headline text-3xl font-bold tracking-tight text-primary">ACADEMIC INTEL</h2>
<p className="text-on-surface-variant font-label text-sm tracking-wide uppercase">Core Operative Statistics</p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full md:w-auto">
<div className="space-y-2">
<label className="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">Current Semester</label>
<input className="w-full md:w-32 bg-surface-container-highest border-none focus:ring-0 focus:border-b-2 focus:border-tertiary text-on-surface font-headline font-bold text-lg p-3 rounded-lg" type="text" defaultValue="7TH"/>
</div>
<div className="space-y-2">
<label className="font-label text-xs font-bold uppercase tracking-widest text-on-surface-variant">Current CGPA</label>
<input className="w-full md:w-32 bg-surface-container-highest border-none focus:ring-0 focus:border-b-2 focus:border-tertiary text-on-surface font-headline font-bold text-lg p-3 rounded-lg" type="text" defaultValue="8.9"/>
</div>
</div>
</div>
</section>
{/* Section 2: AI Target Scouting (Bento Grid) */}
<section className="space-y-6">
<div className="flex justify-between items-end">
<h2 className="font-headline text-2xl font-bold tracking-tight border-l-4 border-primary-container pl-4">AI TARGET SCOUTING</h2>
<span className="font-label text-xs tracking-widest text-tertiary-fixed-dim uppercase">Live Recon Active</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/* Stark Industries Card */}
<div className="md:col-span-2 group relative overflow-hidden rounded-xl bg-surface-container-low ghost-border p-6 transition-all hover:scale-[1.01]">
<div className="flex justify-between items-start mb-8">
<div className="space-y-1">
<span className="text-primary-container text-[10px] font-black tracking-widest uppercase">High Priority</span>
<h3 className="font-headline text-4xl font-black">STARK INDUSTRIES</h3>
<p className="text-on-surface-variant text-sm">Advanced R&amp;D Operative | Los Angeles</p>
</div>
<div className="flex flex-col items-end">
<span className="text-3xl font-headline font-black text-tertiary">98%</span>
<span className="text-[10px] font-label uppercase tracking-widest opacity-60">Compatibility</span>
</div>
</div>
<div className="w-full h-2 bg-secondary-container rounded-full overflow-hidden mb-6">
<div className="h-full bg-tertiary shadow-[0_0_10px_#e9c400] w-[98%]"></div>
</div>
<div className="flex gap-3">
<button onClick={() => toggleApply('STARK')} className={`hero-gradient px-6 py-2 rounded-lg font-headline font-bold text-xs text-on-primary-container uppercase tracking-wider transition-all ${applied['STARK'] ? 'opacity-50' : 'power-glow-primary active:scale-95'}`}>{applied['STARK'] ? 'MISSION LOCKED' : 'Apply Mission'}</button>
<button onClick={() => toggleAnalyze('STARK')} className="bg-surface-container-high px-6 py-2 rounded-lg font-headline font-bold text-xs text-on-surface uppercase tracking-wider ghost-border">{analyzed['STARK'] ? 'INTEL ACQUIRED' : 'Intel Details'}</button>
</div>
</div>
{/* Pym Tech Card */}
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low ghost-border p-6 transition-all hover:scale-[1.01]">
<div className="aspect-video mb-6 rounded-lg overflow-hidden relative">
<img alt="Laboratory" className="object-cover w-full h-full" data-alt="hyper-futuristic science laboratory with blue holographic interfaces and high-tech machinery in a dark environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfQfqa_rCIrehM-txhJyRWixrKT9fUmrgINNmOWQNQ8Yc8Dlnre8Z5jRULmWY8uyuXsjtij15kUA9PkCa5PBizHokBAwHSUzIKzHjHwSXb3Zm9tPAB4nYfJulofzZ1Gvzt_38qnerUBwpW0F7fgIl_XtTNZWLrYbOI8yRpop9Brd_fzQ0Rw3LM_AgGu9eMYUJ3ibg4OEkBHKeeQ8nREilPME5C2bq2UkRBc_QKREUQVwjrwYYbYA41DcOFLp7kv4BGhda54lzuZXM"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
<span className="absolute bottom-3 left-3 bg-tertiary text-on-tertiary-fixed text-[10px] font-black px-2 py-1 rounded">PYM TECH</span>
</div>
<div className="flex justify-between items-center mb-4">
<h3 className="font-headline text-xl font-bold">Quantum Dev</h3>
<span className="font-headline font-bold text-tertiary">84%</span>
</div>
<button onClick={() => toggleAnalyze('PYM')} className={`w-full py-2 rounded-lg font-headline text-xs font-bold uppercase tracking-widest transition-colors ${analyzed['PYM'] ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container hover:bg-primary-container'}`}>{analyzed['PYM'] ? 'ANALYSIS COMPLETE' : 'Analyze'}</button>
</div>
{/* Oscorp Card */}
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low ghost-border p-6 transition-all hover:scale-[1.01]">
<div className="flex justify-between items-center mb-6">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center">
<span className="material-symbols-outlined text-primary-container" data-icon="biotech">biotech</span>
</div>
<span className="font-headline font-bold text-tertiary">72%</span>
</div>
<h3 className="font-headline text-xl font-bold mb-1">OSCORP CORP</h3>
<p className="text-on-surface-variant text-xs mb-6">Bio-Genetics Internship</p>
<button onClick={() => toggleAnalyze('OSCORP')} className={`w-full py-2 rounded-lg font-headline text-xs font-bold uppercase tracking-widest transition-colors ${analyzed['OSCORP'] ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container hover:bg-primary-container'}`}>{analyzed['OSCORP'] ? 'ANALYSIS COMPLETE' : 'Analyze'}</button>
</div>
{/* Baxter Building Card */}
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low ghost-border p-6 transition-all hover:scale-[1.01]">
<div className="flex justify-between items-center mb-6">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center">
<span className="material-symbols-outlined text-primary-container" data-icon="architecture">architecture</span>
</div>
<span className="font-headline font-bold text-tertiary">91%</span>
</div>
<h3 className="font-headline text-xl font-bold mb-1">BAXTER HUB</h3>
<p className="text-on-surface-variant text-xs mb-6">Structural Defense Lab</p>
<button onClick={() => toggleAnalyze('BAXTER')} className={`w-full py-2 rounded-lg font-headline text-xs font-bold uppercase tracking-widest transition-colors ${analyzed['BAXTER'] ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container hover:bg-primary-container'}`}>{analyzed['BAXTER'] ? 'ANALYSIS COMPLETE' : 'Analyze'}</button>
</div>
{/* Wakanda Card */}
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low ghost-border p-6 transition-all hover:scale-[1.01]">
<div className="flex justify-between items-center mb-6">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center">
<span className="material-symbols-outlined text-primary-container" data-icon="diamond">diamond</span>
</div>
<span className="font-headline font-bold text-tertiary">95%</span>
</div>
<h3 className="font-headline text-xl font-bold mb-1">WAKANDA DESIGN</h3>
<p className="text-on-surface-variant text-xs mb-6">Vibranium Logistics</p>
<button onClick={() => toggleAnalyze('WAKANDA')} className={`w-full py-2 rounded-lg font-headline text-xs font-bold uppercase tracking-widest transition-colors ${analyzed['WAKANDA'] ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container hover:bg-primary-container'}`}>{analyzed['WAKANDA'] ? 'ANALYSIS COMPLETE' : 'Analyze'}</button>
</div>
</div>
</section>
{/* Section 3: Tactical Training */}
<section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
<div className="space-y-6">
<h2 className="font-headline text-2xl font-bold tracking-tight border-l-4 border-primary-container pl-4 uppercase">Danger Room: Mock Drill</h2>
<div className="bg-surface-container-highest rounded-xl p-6 space-y-6">
<div className="flex items-center gap-4">
<div className="p-3 bg-primary-container/20 rounded-lg">
<span className="material-symbols-outlined text-primary-container" data-icon="psychology">psychology</span>
</div>
<div>
<h4 className="font-headline font-bold">System Architecture Design</h4>
<p className="text-xs text-on-surface-variant uppercase tracking-widest">Advanced Technical Round</p>
</div>
</div>
<div className="space-y-4">
<div className="p-4 bg-surface-container-low rounded-lg ghost-border">
<p className="text-sm font-medium mb-3">"Design a global load balancing system for the Iron Legion's deployment network. How do you handle latency?"</p>
<div className="flex justify-between items-center">
<span className="text-[10px] text-tertiary font-bold uppercase tracking-widest">Difficulty: Heroic</span>
<button className="text-primary-container text-xs font-bold uppercase tracking-widest hover:underline">Draft Solution</button>
</div>
</div>
<div className="p-4 bg-surface-container-low rounded-lg ghost-border opacity-60">
<p className="text-sm font-medium mb-3">"Optimize the Jarvis kernel to process 1M+ concurrent sensory inputs..."</p>
<div className="flex justify-between items-center">
<span className="text-[10px] text-tertiary font-bold uppercase tracking-widest">Difficulty: Elite</span>
<button className="text-primary-container text-xs font-bold uppercase tracking-widest hover:underline">Unlock Mission</button>
</div>
</div>
</div>
</div>
</div>
{/* Section 4: Mission Readiness Schedule */}
<div className="space-y-6">
<h2 className="font-headline text-2xl font-bold tracking-tight border-l-4 border-primary-container pl-4 uppercase">Mission Schedule</h2>
<div className="bg-surface-container-low rounded-xl p-1 ghost-border">
<div className="space-y-1">
{/* Task 1 */}
<div className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors group cursor-pointer border-b border-outline-variant/10">
<div className="font-headline font-black text-2xl text-on-surface-variant group-hover:text-primary-container transition-colors">08:00</div>
<div className="flex-1">
<h5 className="font-headline font-bold text-sm">LeetCode Combat Training</h5>
<p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Graphs &amp; Dynamic Programming</p>
</div>
<div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_#e9c400]"></div>
</div>
{/* Task 2 */}
<div className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors group cursor-pointer border-b border-outline-variant/10">
<div className="font-headline font-black text-2xl text-on-surface-variant group-hover:text-primary-container transition-colors">11:30</div>
<div className="flex-1">
<h5 className="font-headline font-bold text-sm">Jarvis Protocol Update</h5>
<p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Mock Resume Review (V2.0)</p>
</div>
<div className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_8px_#ff544e]"></div>
</div>
{/* Task 3 */}
<div className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors group cursor-pointer border-b border-outline-variant/10">
<div className="font-headline font-black text-2xl text-on-surface-variant group-hover:text-primary-container transition-colors">14:00</div>
<div className="flex-1">
<h5 className="font-headline font-bold text-sm">Squad Comms Mock</h5>
<p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Behavioral &amp; Leadership Drills</p>
</div>
<div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#bac8dc]"></div>
</div>
{/* Task 4 */}
<div className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors group cursor-pointer">
<div className="font-headline font-black text-2xl text-on-surface-variant group-hover:text-primary-container transition-colors">19:00</div>
<div className="flex-1">
<h5 className="font-headline font-bold text-sm">Tactical Gear Prep</h5>
<p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Portfolio Optimization</p>
</div>
<div className="w-2 h-2 rounded-full bg-surface-variant"></div>
</div>
</div>
</div>
</div>
</section>
</main>
{/* Persistent Chatbot FAB */}
<button className="fixed bottom-32 right-6 w-14 h-14 hero-gradient rounded-full shadow-[0_8px_30px_rgba(255,84,78,0.4)] flex items-center justify-center z-50 hover:scale-110 active:scale-90 transition-all border-2 border-white/20">
<span className="material-symbols-outlined text-white text-3xl" data-icon="smart_toy">smart_toy</span>
</button>
{/* BottomNavBar */}
<nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-[#0e0e11]/90 backdrop-blur-lg border-t border-[#5b403d]/20 z-50 rounded-t-[1.5rem] shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
<Link href="/dashboard" className="flex flex-col items-center justify-center bg-gradient-to-tr from-[#ff544e] to-[#ffb3ad] text-white rounded-xl px-4 py-1.5 shadow-[0_0_15px_rgba(255,84,78,0.4)] active:scale-90 transition-all duration-200">
<span className="material-symbols-outlined" data-icon="grid_view">grid_view</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold uppercase tracking-widest">HQ</span>
</Link>
<Link href="/placement" className="flex flex-col items-center justify-center text-neutral-500 hover:text-[#ffb3ad] active:scale-90 transition-all duration-200">
<span className="material-symbols-outlined" data-icon="rocket_launch">rocket_launch</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold uppercase tracking-widest">INTEL</span>
</Link>
<Link href="/materials" className="flex flex-col items-center justify-center text-neutral-500 hover:text-[#ffb3ad] active:scale-90 transition-all duration-200">
<span className="material-symbols-outlined" data-icon="psychology">psychology</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold uppercase tracking-widest">DANGER ROOM</span>
</Link>
<Link href="/schedule" className="flex flex-col items-center justify-center text-neutral-500 hover:text-[#ffb3ad] active:scale-90 transition-all duration-200">
<span className="material-symbols-outlined" data-icon="event_upcoming">event_upcoming</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold uppercase tracking-widest">MISSION</span>
</Link>
</nav>

    </div>
  );
}
