export default function DashboardProgressPage() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary-container/30">
      
{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 w-full shadow-[0_4px_20px_rgba(226,54,54,0.1)]">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full border-2 border-primary-container/50 overflow-hidden bg-surface-container-high">
<img alt="Tactical Profile" className="w-full h-full object-cover" data-alt="close-up portrait of a futuristic tactical cadet with glowing cybernetic eye piece and sleek carbon fiber armor plate" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN0ah6FoOIpFa7uWRcN2a53C1LPIF_6wnuA_A3_x0B_YQUBbhzJKN0u_CbjClEF808dcWSX3Cnp4T_I7OL1WDqOONxm37vUSxRLiR9V65qilxTZOWhRNCi8w2388W-fDsxgtfBLq6AHuWwEOkI9QmVRgQd3yNlkMMGY6ih5RFmQofMLHxqlFnmv2Not-UQVuFfLoa2thAfaxK1Nt5YTr4YC2jhXEitrONGoomY5z3js5TiEIc8k57GWr1W2ERmOGzBtqsHdVIvRQE"/>
</div>
<h1 className="font-['Space_Grotesk'] font-bold tracking-tight uppercase text-primary-container text-xl italic tracking-tighter">STRATEGIC HUB</h1>
</div>
<button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-high text-zinc-500 hover:text-red-400 transition-colors duration-300 active:scale-90 transition-transform">
<span className="material-symbols-outlined">notifications</span>
</button>
</header>
<main className="pt-24 pb-32 px-6 kinetic-grid min-h-screen">
{/* Daily Mission Report (Bento) */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
<div className="md:col-span-2 glass-card rounded-xl p-6 relative overflow-hidden group">
<div className="absolute -right-12 -top-12 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl group-hover:bg-primary-container/20 transition-all duration-700"></div>
<div className="relative z-10">
<div className="flex justify-between items-end mb-6">
<div>
<span className="font-headline font-bold text-xs tracking-widest text-primary uppercase opacity-60">Mission Status</span>
<h2 className="font-headline font-extrabold text-4xl mt-1">75% <span className="text-lg font-medium opacity-50">COMPLETED</span></h2>
</div>
<div className="w-24 h-24 relative">
<svg className="w-full h-full transform -rotate-90">
<circle className="text-secondary-container" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
<circle className="text-primary-container" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" stroke-dasharray="251.2" stroke-dashoffset="62.8" strokeWidth="8"></circle>
</svg>
</div>
</div>
<div className="space-y-3">
<div className="flex items-center gap-3 p-3 bg-surface-container-high/50 rounded-lg">
<span className="material-symbols-outlined text-tertiary-fixed-dim" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
<span className="text-sm font-medium">Quantum Entanglement Review</span>
</div>
<div className="flex items-center gap-3 p-3 bg-surface-container-high/50 rounded-lg">
<span className="material-symbols-outlined text-tertiary-fixed-dim" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
<span className="text-sm font-medium">Dark Matter Synthesis Lab</span>
</div>
<div className="flex items-center gap-3 p-3 bg-primary-container/10 border border-primary-container/20 rounded-lg">
<span className="material-symbols-outlined text-primary-container">pending</span>
<span className="text-sm font-bold text-primary-container">UPCOMING: Neural Net Backprop</span>
</div>
</div>
</div>
</div>
{/* Placement Intel */}
<div className="glass-card rounded-xl p-6 flex flex-col justify-between border-b-2 border-tertiary">
<span className="font-headline font-bold text-xs tracking-widest text-tertiary uppercase">Placement Intel</span>
<div className="space-y-6 my-4">
<div className="flex justify-between items-center">
<span className="text-sm opacity-60">Current CGPA</span>
<span className="font-headline font-bold text-2xl text-on-surface">8.9</span>
</div>
<div className="w-full h-1 bg-secondary-container rounded-full">
<div className="h-full bg-tertiary rounded-full shadow-[0_0_10px_#e9c400]" style={{width: "89%"}}></div>
</div>
<div className="flex justify-between items-center">
<span className="text-sm opacity-60">Mock Score</span>
<span className="font-headline font-bold text-2xl text-on-surface">92%</span>
</div>
<div className="w-full h-1 bg-secondary-container rounded-full">
<div className="h-full bg-primary-container rounded-full shadow-[0_0_10px_#ff544e]" style={{width: "92%"}}></div>
</div>
</div>
<button className="w-full py-2 bg-secondary-container hover:bg-surface-container-highest rounded-lg text-xs font-bold tracking-tighter uppercase transition-all">Details Analyze</button>
</div>
</section>
{/* Habit Arsenal */}
<section className="mb-8">
<div className="flex items-center justify-between mb-4">
<h3 className="font-headline font-bold text-xl tracking-tight uppercase">Habit Arsenal</h3>
<span className="px-3 py-1 bg-tertiary/20 text-tertiary font-headline font-bold text-xs rounded-full">Level 42 Cadet</span>
</div>
<div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
<div className="min-w-[160px] bg-surface-container-low p-4 rounded-xl border-l-4 border-primary-container flex flex-col items-center text-center">
<div className="w-12 h-12 mb-3 flex items-center justify-center rounded-full bg-primary-container/10 text-primary-container">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>local_fire_department</span>
</div>
<p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">3 Day Streak</p>
<p className="text-xs font-semibold">2hr/day Focus</p>
</div>
<div className="min-w-[160px] bg-surface-container-low p-4 rounded-xl border-l-4 border-tertiary flex flex-col items-center text-center">
<div className="w-12 h-12 mb-3 flex items-center justify-center rounded-full bg-tertiary/10 text-tertiary">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>vibration</span>
</div>
<p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Focus Field</p>
<p className="text-xs font-semibold">No Phone Week</p>
</div>
<div className="min-w-[160px] bg-surface-container-low p-4 rounded-xl border-l-4 border-secondary flex flex-col items-center text-center">
<div className="w-12 h-12 mb-3 flex items-center justify-center rounded-full bg-secondary/10 text-secondary">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>cleaning_services</span>
</div>
<p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Clean Sweep</p>
<p className="text-xs font-semibold">No Backlogs</p>
</div>
</div>
</section>
{/* Semester Map (The Mission Zone) */}
<section className="mb-8">
<h3 className="font-headline font-bold text-xl tracking-tight uppercase mb-6">Semester Map: The Mission Zone</h3>
<div className="relative py-10 px-4 bg-surface-container-lowest rounded-3xl overflow-hidden">
{/* Kinetic Path SVG */}
<svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none" viewBox="0 0 400 600">
<path d="M50,550 Q200,450 350,350 T50,150" fill="none" stroke="#ff544e" strokeWidth="4"></path>
</svg>
<div className="relative flex flex-col gap-16">
{/* Zone 1 */}
<div className="flex items-center gap-4 group">
<div className="w-12 h-12 rounded-full bg-tertiary flex items-center justify-center shadow-[0_0_20px_#e9c400] z-10">
<span className="material-symbols-outlined text-black">check</span>
</div>
<div className="flex-1 p-4 bg-surface-container-high/40 rounded-xl border border-tertiary/20">
<h4 className="font-headline font-bold text-tertiary">Mid-Term Nebula</h4>
<p className="text-xs opacity-60">100% SECURED</p>
</div>
</div>
{/* Zone 2 (Active) */}
<div className="flex items-center gap-4 self-end flex-row-reverse group">
<div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center shadow-[0_0_30px_#ff544e] z-10 relative">
<div className="absolute inset-0 rounded-full animate-ping bg-primary-container opacity-40"></div>
<span className="material-symbols-outlined text-white" style={{fontVariationSettings: "'FILL' 1"}}>rocket_launch</span>
</div>
<div className="flex-1 p-4 bg-surface-container-high rounded-xl border-2 border-primary-container shadow-xl min-w-[200px]">
<h4 className="font-headline font-bold text-primary-fixed">End-Sem Singularity</h4>
<div className="w-full h-2 bg-secondary-container rounded-full mt-2 overflow-hidden">
<div className="h-full bg-primary-container" style={{width: "45%"}}></div>
</div>
<p className="text-[10px] font-bold mt-1 opacity-80">45% ACTIVE BREACH</p>
</div>
</div>
{/* Zone 3 */}
<div className="flex items-center gap-4 opacity-40 group">
<div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center z-10">
<span className="material-symbols-outlined text-on-secondary">lock</span>
</div>
<div className="flex-1 p-4 bg-surface-container-low rounded-xl">
<h4 className="font-headline font-bold">The Internship Breach</h4>
<p className="text-xs">LOCKED: REACH LVL 50</p>
</div>
</div>
</div>
</div>
</section>
{/* Squad Leaderboard & XP */}
<section className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="glass-card rounded-xl p-6">
<div className="flex justify-between items-start mb-6">
<span className="font-headline font-bold text-xs tracking-widest text-primary uppercase">Tactical Rewards</span>
<div className="text-right">
<h4 className="font-headline font-extrabold text-2xl text-tertiary">4,500 XP</h4>
<p className="text-[10px] opacity-40 uppercase font-bold">Total Power Rating</p>
</div>
</div>
<div className="space-y-4">
<div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-high/30">
<div className="flex items-center gap-3">
<span className="font-headline font-black italic text-primary opacity-50">01</span>
<span className="text-sm font-bold">Cadet Stark</span>
</div>
<span className="text-xs font-bold text-tertiary">12.2k XP</span>
</div>
<div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-high/30">
<div className="flex items-center gap-3">
<span className="font-headline font-black italic text-secondary opacity-50">02</span>
<span className="text-sm font-bold">Cadet Parker</span>
</div>
<span className="text-xs font-bold text-tertiary">10.8k XP</span>
</div>
<div className="flex items-center justify-between p-3 rounded-lg bg-primary-container/20 border border-primary-container/30">
<div className="flex items-center gap-3">
<span className="font-headline font-black italic text-primary">03</span>
<span className="text-sm font-bold">You (Tactical-X)</span>
</div>
<span className="text-xs font-bold text-primary-container">4.5k XP</span>
</div>
</div>
</div>
<div className="relative rounded-xl overflow-hidden min-h-[200px]">
<img alt="Squad Mission" className="w-full h-full object-cover" data-alt="high contrast digital illustration of futuristic soldiers in glowing red and gold exoskeleton suits walking through a high-tech data core hallway" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSF4s4X_iOLoZ6eTHTIVisszLEYgoZKgF39FQhuPI4lGwpA3eVaUjcFTxLhcALTKgH0epFsfEt9GZar7DtXqURTkxiVobRLM5343jNiktOFYB-2XAi2v-OJ_ibPZy2jlWQMIQUdyeoG_DfGGsMo-tYTS2dEmq9hfar2AoOr01Lvee8tTfIhaa4xrVhAWjE_MyxV9D_dZQTOjAcfTVQdHtqwUAKO47EqLQcgzGM5Xzy7SNqNm_lobH5o8sOltQMZcL1wEBMGPKL9Vc"/>
<div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
<div className="absolute bottom-4 left-4">
<p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Next Squad Raid</p>
<h4 className="font-headline font-bold text-lg">Cyber-Defense Mock</h4>
</div>
</div>
</section>
</main>
{/* AI Chatbot FAB */}
<button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-full flex items-center justify-center shadow-[0_8px_25px_rgba(255,84,78,0.4)] z-40 active:scale-90 transition-transform">
<span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>smart_toy</span>
</button>
{/* BottomNavBar */}
<nav className="fixed bottom-0 left-0 w-full z-50 bg-zinc-900/90 backdrop-blur-lg flex justify-around items-center px-4 pb-6 pt-2 rounded-t-2xl border-t border-zinc-800/50 shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
<a className="flex flex-col items-center justify-center text-zinc-500 p-2 hover:bg-zinc-800 transition-all" href="#">
<span className="material-symbols-outlined">dashboard</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold tracking-widest uppercase mt-1">HQ</span>
</a>
<a className="flex flex-col items-center justify-center bg-red-500/10 text-red-500 rounded-xl p-2 shadow-[inset_0_0_10px_rgba(226,54,54,0.2)]" href="#">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>analytics</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold tracking-widest uppercase mt-1">PROGRESS</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-500 p-2 hover:bg-zinc-800 transition-all" href="#">
<span className="material-symbols-outlined">psychology</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold tracking-widest uppercase mt-1">INTEL</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-500 p-2 hover:bg-zinc-800 transition-all" href="#">
<span className="material-symbols-outlined">shield</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold tracking-widest uppercase mt-1">PROFILE</span>
</a>
</nav>

    </div>
  );
}
