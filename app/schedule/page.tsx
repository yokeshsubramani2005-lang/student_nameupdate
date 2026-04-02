export default function SchedulePage() {
  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container">
      
{/* Top Navigation */}
<header className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/15 shadow-[0_0_15px_rgba(226,54,54,0.1)] flex justify-between items-center px-6 h-16">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-red-500" data-icon="shield">shield</span>
<h1 className="text-xl font-black text-red-500 italic font-headline tracking-tight uppercase">TACTICAL INTEL</h1>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-zinc-500 hover:text-red-400 transition-colors cursor-pointer" data-icon="notifications">notifications</span>
<div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-[10px] font-bold text-on-primary-container">HP</div>
</div>
</header>
<main className="pt-24 pb-32 px-6 max-w-7xl mx-auto space-y-8">
{/* Tactical HUD Selection */}
<section className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="hud-glass p-6 rounded-xl border-b-2 border-tertiary-fixed-dim/20">
<div className="flex items-center justify-between mb-4">
<span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-primary">Mission Target</span>
<span className="material-symbols-outlined text-tertiary" data-icon="target">target</span>
</div>
<div className="flex items-center gap-4">
<div className="flex-1">
<label className="block text-[10px] text-zinc-500 uppercase mb-1">Subject</label>
<select className="w-full bg-surface-container-highest border-none rounded-lg font-headline font-bold text-lg focus:ring-2 focus:ring-tertiary transition-all cursor-pointer py-3">
<option>ADVANCED THERMODYNAMICS</option>
<option>QUANTUM MECHANICS</option>
<option>FLUID DYNAMICS</option>
</select>
</div>
<div className="flex-1">
<label className="block text-[10px] text-zinc-500 uppercase mb-1">Exam Date</label>
<div className="w-full bg-surface-container-highest rounded-lg font-headline font-bold text-lg py-3 px-4 flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-sm" data-icon="calendar_today">calendar_today</span>
                            MAY 15, 2024
                        </div>
</div>
</div>
</div>
{/* Exam Confidence Radar */}
<div className="bg-surface-container-low p-6 rounded-xl relative overflow-hidden flex items-center">
<div className="absolute -right-12 -top-12 opacity-5">
<span className="material-symbols-outlined text-[12rem]" data-icon="radar">radar</span>
</div>
<div className="flex gap-8 items-center w-full relative z-10">
<div className="relative w-32 h-32 flex-shrink-0">
<svg className="w-full h-full -rotate-90">
<circle className="text-secondary-container" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
<circle className="text-tertiary shadow-[0_0_15px_rgba(233,196,0,0.4)]" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" stroke-dasharray="364.4" stroke-dashoffset="54.6" strokeWidth="8"></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="text-2xl font-headline font-black text-tertiary">85%</span>
<span className="text-[8px] font-bold uppercase tracking-widest text-zinc-500">Ready</span>
</div>
</div>
<div className="flex-1 grid grid-cols-1 gap-3">
<div className="flex justify-between items-center bg-surface-container-high px-3 py-2 rounded-lg">
<span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Revision Cycles</span>
<span className="text-primary font-headline font-bold">4/5</span>
</div>
<div className="flex justify-between items-center bg-surface-container-high px-3 py-2 rounded-lg">
<span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Past Papers</span>
<span className="text-primary font-headline font-bold">12</span>
</div>
<div className="flex justify-between items-center bg-surface-container-high px-3 py-2 rounded-lg">
<span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Task Completion</span>
<span className="text-primary font-headline font-bold">92%</span>
</div>
</div>
</div>
</div>
</section>
{/* Bento Grid Main Content */}
<section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
{/* AI Study Deployment (Vertical Schedule) */}
<div className="lg:col-span-2 space-y-6">
<div className="flex items-center gap-3 px-2">
<span className="material-symbols-outlined text-primary" data-icon="deployed_code">deployed_code</span>
<h2 className="text-xl font-headline font-black uppercase tracking-tight">AI Study Deployment</h2>
</div>
<div className="space-y-4">
{/* Day 1 */}
<div className="bg-surface-container-low rounded-xl p-1 overflow-hidden transition-all hover:bg-surface-container">
<div className="flex">
<div className="w-20 bg-secondary-container flex flex-col items-center justify-center py-4">
<span className="text-xs font-bold text-secondary uppercase">Mon</span>
<span className="text-2xl font-headline font-black">06</span>
</div>
<div className="flex-1 p-4 space-y-3">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-tertiary"></span>
<h3 className="text-sm font-bold uppercase tracking-wide">Phase 1: Foundation Sweep</h3>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<div className="bg-surface-container-highest p-3 rounded-lg flex items-center gap-3">
<span className="material-symbols-outlined text-zinc-500 text-sm" data-icon="menu_book">menu_book</span>
<span className="text-xs">Entropy Laws Deep-Dive</span>
</div>
<div className="bg-surface-container-highest p-3 rounded-lg flex items-center gap-3">
<span className="material-symbols-outlined text-zinc-500 text-sm" data-icon="exercise">exercise</span>
<span className="text-xs">Carnot Cycle Problems (x15)</span>
</div>
</div>
</div>
</div>
</div>
{/* Day 2 */}
<div className="bg-surface-container-low rounded-xl p-1 overflow-hidden transition-all hover:bg-surface-container">
<div className="flex">
<div className="w-20 bg-secondary-container flex flex-col items-center justify-center py-4">
<span className="text-xs font-bold text-secondary uppercase">Tue</span>
<span className="text-2xl font-headline font-black text-zinc-500">07</span>
</div>
<div className="flex-1 p-4 space-y-3">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-zinc-600"></span>
<h3 className="text-sm font-bold uppercase tracking-wide text-zinc-400">Phase 2: Complex Synthesis</h3>
</div>
<div className="bg-surface-container-highest p-3 rounded-lg flex items-center gap-3">
<span className="material-symbols-outlined text-zinc-500 text-sm" data-icon="videocam">videocam</span>
<span className="text-xs text-zinc-400">Watch: Statistical Mechanics Masterclass</span>
</div>
</div>
</div>
</div>
{/* Day 3 */}
<div className="bg-surface-container-low rounded-xl p-1 overflow-hidden opacity-60">
<div className="flex">
<div className="w-20 bg-secondary-container flex flex-col items-center justify-center py-4">
<span className="text-xs font-bold text-secondary uppercase">Wed</span>
<span className="text-2xl font-headline font-black text-zinc-500">08</span>
</div>
<div className="flex-1 p-4 flex items-center justify-center">
<span className="text-[10px] uppercase font-bold tracking-[0.3em] text-zinc-600">Awaiting Deployment</span>
</div>
</div>
</div>
</div>
</div>
{/* Remediation Sprint */}
<div className="space-y-6">
<div className="flex items-center gap-3 px-2">
<span className="material-symbols-outlined text-primary-container" data-icon="bolt">bolt</span>
<h2 className="text-xl font-headline font-black uppercase tracking-tight">Remediation Sprint</h2>
</div>
<div className="bg-surface-container-low rounded-2xl overflow-hidden shadow-2xl relative">
<div className="h-2 hero-gradient w-full"></div>
<div className="p-6 space-y-6">
<div className="space-y-1">
<span className="text-[10px] font-bold text-primary-container uppercase tracking-widest">Weak Topic Detected</span>
<h3 className="text-2xl font-headline font-black italic">FLUID DYNAMICS</h3>
</div>
<div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-zinc-800">
{/* Sprint Day 1 */}
<div className="relative">
<div className="absolute -left-[29px] top-0 w-6 h-6 rounded-full bg-surface-container-low border-4 border-primary-container flex items-center justify-center"></div>
<div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/30">
<div className="flex items-center justify-between mb-2">
<span className="text-[10px] font-bold uppercase text-primary-container">Day 01</span>
<span className="material-symbols-outlined text-sm text-zinc-500" data-icon="smart_display">smart_display</span>
</div>
<p className="text-xs leading-relaxed">Compressible Flow Theory &amp; Navier-Stokes Visualization</p>
</div>
</div>
{/* Sprint Day 2 */}
<div className="relative">
<div className="absolute -left-[29px] top-0 w-6 h-6 rounded-full bg-surface-container-low border-4 border-zinc-700 flex items-center justify-center"></div>
<div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/30">
<div className="flex items-center justify-between mb-2">
<span className="text-[10px] font-bold uppercase text-zinc-500">Day 02</span>
<span className="material-symbols-outlined text-sm text-zinc-500" data-icon="quiz">quiz</span>
</div>
<p className="text-xs leading-relaxed text-zinc-400">Boundary Layer Analysis - Problem Set Level 4</p>
</div>
</div>
{/* Sprint Day 3 */}
<div className="relative">
<div className="absolute -left-[29px] top-0 w-6 h-6 rounded-full bg-surface-container-low border-4 border-zinc-700 flex items-center justify-center"></div>
<div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/30">
<div className="flex items-center justify-between mb-2">
<span className="text-[10px] font-bold uppercase text-zinc-500">Day 03</span>
<span className="material-symbols-outlined text-sm text-zinc-500" data-icon="verified">verified</span>
</div>
<p className="text-xs leading-relaxed text-zinc-400">Final Validation: Fluid Dynamics Mini-Test</p>
</div>
</div>
</div>
<button className="w-full hero-gradient py-4 rounded-xl text-[11px] font-headline font-black uppercase tracking-[0.2em] text-on-primary-container shadow-[0_8px_20px_rgba(255,84,78,0.3)] active:scale-95 transition-all">
                            Initialize Sprint
                        </button>
</div>
</div>
</div>
</section>
</main>
{/* FAB */}
<button className="fixed bottom-24 right-6 w-14 h-14 hero-gradient rounded-2xl flex items-center justify-center shadow-[0_10px_25px_rgba(255,84,78,0.4)] z-50 group active:scale-90 duration-150">
<span className="material-symbols-outlined text-on-primary-container text-3xl" data-icon="smart_toy" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>smart_toy</span>
</button>
{/* Bottom Navigation */}
<nav className="fixed bottom-0 left-0 w-full h-20 bg-zinc-950/90 backdrop-blur-md border-t border-zinc-800/15 flex justify-around items-center px-4 pb-4 z-50 rounded-t-2xl shadow-[0_-8px_20px_rgba(0,0,0,0.5)] md:hidden">
<a className="flex flex-col items-center justify-center text-zinc-500 p-2 hover:bg-zinc-800/50" href="#">
<span className="material-symbols-outlined" data-icon="grid_view">grid_view</span>
<span className="font-headline text-[10px] font-bold tracking-widest uppercase">HQ</span>
</a>
<a className="flex flex-col items-center justify-center bg-red-600/10 text-red-500 rounded-xl px-3 py-1 ring-1 ring-red-500/30" href="#">
<span className="material-symbols-outlined" data-icon="event_upcoming">event_upcoming</span>
<span className="font-headline text-[10px] font-bold tracking-widest uppercase">PLANNER</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-500 p-2 hover:bg-zinc-800/50" href="#">
<span className="material-symbols-outlined" data-icon="radar">radar</span>
<span className="font-headline text-[10px] font-bold tracking-widest uppercase">RADAR</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-500 p-2 hover:bg-zinc-800/50" href="#">
<span className="material-symbols-outlined" data-icon="bolt">bolt</span>
<span className="font-headline text-[10px] font-bold tracking-widest uppercase">SPRINT</span>
</a>
</nav>
{/* Desktop Navigation (Integrated in TopAppBar style for wide screens) */}
<div className="hidden md:flex fixed top-0 left-1/2 -translate-x-1/2 h-16 items-center gap-8 z-50">
<a className="text-zinc-500 hover:text-red-400 font-headline text-[10px] font-bold tracking-[0.2em] uppercase transition-colors" href="#">HQ</a>
<a className="text-red-400 font-headline text-[10px] font-bold tracking-[0.2em] uppercase transition-colors" href="#">Planner</a>
<a className="text-zinc-500 hover:text-red-400 font-headline text-[10px] font-bold tracking-[0.2em] uppercase transition-colors" href="#">Radar</a>
<a className="text-zinc-500 hover:text-red-400 font-headline text-[10px] font-bold tracking-[0.2em] uppercase transition-colors" href="#">Sprint</a>
</div>

    </div>
  );
}
