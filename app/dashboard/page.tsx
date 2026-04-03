import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="bg-surface-container-lowest text-on-surface font-body selection:bg-primary-container/30">
      
{/* TopAppBar */}
<header className="bg-slate-950/80 backdrop-blur-xl text-red-500 font-['Space_Grotesk'] tracking-tight fixed top-0 w-full z-50 border-b border-red-900/15 shadow-[0_0_15px_rgba(226,54,54,0.1)]">
<div className="flex items-center justify-between px-6 py-4 w-full">
<div className="flex items-center gap-4">
<img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" data-alt="Close-up of a high-tech robotic student avatar with glowing red visor and sleek dark metallic finish" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi6D7Vvf0SpPBlD4_0S1r6KdzBQXZWkDTn2n8mOOBfJKM-pW4J2jcoIFm15DDuNTZiCHxZsKYLya4TUWThjfoW8x465Dkzr_Bc8lziN201NyaAFD7a0_yNgR3QELH7OUibvpPCA4czTbi-8dSJ2frPdDBu9WtYpPLkFff3CaKrrrAId6F1RQMujtavVvmnBR48PvixadHKvrF1QTZbbeCAQzVuFGecwiTe45-w6nMM0Zrsjmc-X_KnrG5NNCQYF4UOFM3phxVXOk8"/>
<span className="text-xl font-bold tracking-tighter text-red-500">HERO CORE</span>
</div>
<div className="flex items-center gap-6">
<div className="hidden md:flex flex-col items-end">
<span className="font-headline font-bold text-on-surface text-sm uppercase tracking-wider">Peter Parker</span>
<span className="text-[10px] text-tertiary font-medium uppercase tracking-widest">Biophysics • Rank: Gold IV</span>
</div>
<button className="material-symbols-outlined text-red-500 hover:bg-red-500/10 transition-colors p-2 rounded-full active:scale-95 duration-200" data-icon="bolt">bolt</button>
</div>
</div>
</header>
{/* NavigationDrawer (Left Side) */}
<aside className="bg-slate-900 font-['Plus_Jakarta_Sans'] text-sm font-medium rounded-r-2xl h-full shadow-2xl fixed left-0 top-0 h-screen w-72 z-40 hidden md:flex flex-col pt-24 pb-8 border-r border-outline-variant/10">
<div className="px-6 mb-8">
<div className="flex items-center gap-4 mb-6">
<img className="w-12 h-12 rounded-xl object-cover" data-alt="Portrait of a young determined student in a futuristic lab setting with holographic interfaces in the background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwnZkjstdyzeO3L9GEvZUhv5ahkW-qjEvJkxA1rI8JyrUK4m8TpE6QiStAzj1-3mhheJ9VK1HKo7aFMfw5PYsyUyGSIEP2yjRC7oazR8AxqaujrAVRf7EhZGHLKYJ-lkZ6RNq_pkp9ooiuLIQUfyughtmqZDLjfCgBFJQ6I7zc5DieIQiXIZFAAgnmqOVQL6iT1LYt8asSUi4CG_kwNx6gyoT2_Hc2LKrhvF55Cn6BARjpySVvxMoAk5FQtYL52rgj5xG45HIrVkE"/>
<div>
<h3 className="text-red-500 font-bold leading-tight">Hero Student</h3>
<p className="text-slate-400 opacity-80 text-xs">Engineering Dept</p>
</div>
</div>
</div>
<nav className="flex-1 space-y-2 px-3">
<Link className="flex items-center gap-4 px-4 py-3 bg-red-500/10 text-red-500 border-l-4 border-yellow-500 duration-300 ease-out hover:translate-x-2" href="/dashboard">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span>Home</span>
</Link>
<Link className="flex items-center gap-4 px-4 py-3 text-slate-400 opacity-80 hover:translate-x-2 transition-transform duration-300" href="/materials">
<span className="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span>Materials</span>
</Link>
<Link className="flex items-center gap-4 px-4 py-3 text-slate-400 opacity-80 hover:translate-x-2 transition-transform duration-300" href="/schedule">
<span className="material-symbols-outlined" data-icon="event_upcoming">event_upcoming</span>
<span>Exams</span>
</Link>
<Link className="flex items-center gap-4 px-4 py-3 text-slate-400 opacity-80 hover:translate-x-2 transition-transform duration-300" href="/placement">
<span className="material-symbols-outlined" data-icon="work_history">work_history</span>
<span>Placement</span>
</Link>
<Link className="flex items-center gap-4 px-4 py-3 text-slate-400 opacity-80 hover:translate-x-2 transition-transform duration-300" href="/higher-study">
<span className="material-symbols-outlined" data-icon="school">school</span>
<span>Higher Study</span>
</Link>
<Link className="flex items-center gap-4 px-4 py-3 text-slate-400 opacity-80 hover:translate-x-2 transition-transform duration-300" href="/communities">
<span className="material-symbols-outlined" data-icon="groups">groups</span>
<span>Communities</span>
</Link>
<Link className="flex items-center gap-4 px-4 py-3 text-slate-400 opacity-80 hover:translate-x-2 transition-transform duration-300" href="/dashboard/progress">
<span className="material-symbols-outlined" data-icon="query_stats">query_stats</span>
<span>Progress</span>
</Link>
</nav>
</aside>
{/* Main Content Canvas */}
<main className="md:ml-72 pt-28 pb-32 px-6 md:px-12 min-h-screen">
{/* Hero Section */}
<section className="mb-12 relative overflow-hidden rounded-[2rem] bg-surface-container-low p-8 md:p-12 border border-outline-variant/5 shadow-2xl">
<div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
<img className="w-full h-full object-cover" data-alt="Futuristic glowing blueprint of a molecular structure with neon red and gold lines on a dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGfFkYN47IBR7WfBZuR4Q_sQSXxvWxajiUmgxjvtX4D1ExIBHs3gQbpqtoeL450Lefd-MQmkyB0SLNzm_qMoEdjel4oXJ6RhrIYGZBxceHRhbYux2saHDyFK9Lg_57FPotoPtU6oqP4DSVYauEoCVu07WJK56HKLpRhWgk5ehRL221diFdWTJerycW35R1ajYad_NjY5s5qL5Vy-QZh1A6yweD1L1GCNy-d-POqFj7TSqnX7eY85zBnpPqGco5t9cuDTXyEHCTDj8"/>
</div>
<div className="relative z-10 max-w-2xl">
<div className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary/20 text-tertiary rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
<span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}}>military_tech</span>
                    Hero Status Active
                </div>
<h1 className="text-4xl md:text-6xl font-headline font-bold text-on-surface mb-4 leading-tight">Prepare for <span className="text-primary-container">Excellence</span></h1>
<p className="text-on-surface-variant text-lg leading-relaxed mb-8 max-w-md">Your tactical dashboard for mastering Biophysics. Synchronize your modules and crush the semester.</p>
<div className="flex flex-wrap gap-4">
<Link href="/materials" className="kinetic-gradient text-on-primary-container font-headline font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg power-glow-primary active:scale-95 duration-200 block text-center">
                        Launch Study Session
                    </Link>
<Link href="/schedule" className="bg-surface-container-highest text-on-surface font-headline font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-surface-bright transition-colors active:scale-95 duration-200 block text-center">
                        View Schedule
                    </Link>
</div>
</div>
</section>
{/* Gamified Progress Grid */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
{/* Circular Progress HUD */}
<div className="lg:col-span-2 bg-surface-container-low rounded-[2rem] p-8 relative overflow-hidden group border border-outline-variant/5">
<div className="flex flex-col md:flex-row items-center gap-12">
<div className="relative w-48 h-48 flex items-center justify-center">
{/* SVG Circular Progress */}
<svg className="w-full h-full -rotate-90">
<circle className="text-secondary-container" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
<circle className="text-tertiary" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset="138" strokeWidth="12" style={{filter: "drop-shadow(0 0 8px #e9c400)"}}></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="text-4xl font-headline font-bold text-tertiary">75%</span>
<span className="text-[10px] font-label font-bold text-on-surface-variant uppercase tracking-widest">Mastery</span>
</div>
</div>
<div className="flex-1 space-y-6">
<div>
<h2 className="text-2xl font-headline font-bold text-on-surface mb-1">Daily Progress Maker</h2>
<p className="text-on-surface-variant text-sm">You've reached your focus threshold for 4 days straight!</p>
</div>
<div className="bg-surface-container-high p-5 rounded-2xl border-l-4 border-primary-container">
<div className="flex items-center justify-between mb-2">
<span className="text-xs font-bold text-primary uppercase tracking-widest">Next Goal</span>
<span className="material-symbols-outlined text-tertiary" style={{fontVariationSettings: "'FILL' 1"}}>military_tech</span>
</div>
<p className="text-on-surface font-medium mb-1">Finish Mechanics Chapter 4</p>
<p className="text-on-surface-variant text-[10px]">Reward: "Quantum Leaper" Badge + 500 XP</p>
</div>
</div>
</div>
</div>
{/* Reward Badge Card */}
<div className="bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/5 flex flex-col items-center justify-center text-center">
<div className="w-24 h-24 bg-tertiary/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(233,196,0,0.1)]">
<span className="material-symbols-outlined text-6xl text-tertiary" style={{fontVariationSettings: "'FILL' 1"}}>stars</span>
</div>
<h3 className="text-xl font-headline font-bold text-on-surface mb-2">Latest Achievement</h3>
<p className="text-on-surface-variant text-sm mb-6">"Mechanics Master" earned for completing 10 consecutive modules.</p>
<div className="w-full h-2 bg-secondary-container rounded-full overflow-hidden">
<div className="w-4/5 h-full kinetic-gradient"></div>
</div>
<p className="mt-2 text-[10px] text-tertiary font-bold uppercase tracking-widest">Level 12 • 8,400 / 10,000 XP</p>
</div>
</div>
{/* Bento Grid Sections */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
<Link href="/materials" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
<span className="material-symbols-outlined text-primary-container mb-4 text-3xl">inventory_2</span>
<h4 className="font-headline font-bold text-on-surface mb-2">Materials Required</h4>
<p className="text-xs text-on-surface-variant leading-relaxed">Check 12 pending resources for upcoming labs.</p>
</Link>
<Link href="/schedule" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
<span className="material-symbols-outlined text-tertiary mb-4 text-3xl">event_upcoming</span>
<h4 className="font-headline font-bold text-on-surface mb-2">Exams Schedule</h4>
<p className="text-xs text-on-surface-variant leading-relaxed">Mid-semester assessments begin in 8 days.</p>
</Link>
<Link href="/placement" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
<span className="material-symbols-outlined text-primary-container mb-4 text-3xl">work_history</span>
<h4 className="font-headline font-bold text-on-surface mb-2">Placement Prep</h4>
<p className="text-xs text-on-surface-variant leading-relaxed">Top tech firms recruiting in your department.</p>
</Link>
<Link href="/higher-study" className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5 block">
<span className="material-symbols-outlined text-tertiary mb-4 text-3xl">school</span>
<h4 className="font-headline font-bold text-on-surface mb-2">Entrance Prep</h4>
<p className="text-xs text-on-surface-variant leading-relaxed">GRE/GATE strategy sessions now open.</p>
</Link>
</div>
</main>
{/* BottomNavBar (Mobile Only) */}
<nav className="md:hidden bg-slate-950/90 backdrop-blur-lg border-t border-red-900/20 fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe">
<Link className="flex flex-col items-center justify-center bg-red-600/20 text-red-400 rounded-xl px-3 py-1 scale-110 duration-150" href="/dashboard">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest mt-1">Home</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-500 hover:text-red-300" href="/materials">
<span className="material-symbols-outlined" data-icon="auto_stories">auto_stories</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest mt-1">Library</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-500 hover:text-red-300" href="/dashboard/progress">
<span className="material-symbols-outlined" data-icon="military_tech">military_tech</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest mt-1">Missions</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-500 hover:text-red-300" href="/communities">
<span className="material-symbols-outlined" data-icon="forum">forum</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest mt-1">Social</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-500 hover:text-red-300" href="/placement">
<span className="material-symbols-outlined" data-icon="smart_toy">smart_toy</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest mt-1">Intel</span>
</Link>
</nav>
{/* Floating AI Chatbot FAB */}
<button className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-16 h-16 kinetic-gradient rounded-2xl shadow-[0_0_30px_rgba(255,84,78,0.4)] flex items-center justify-center text-on-primary-container group active:scale-95 duration-200 z-[60]">
<span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform" data-icon="smart_toy">smart_toy</span>
<div className="absolute -top-12 right-0 bg-surface-container-highest px-4 py-2 rounded-xl text-xs font-bold text-on-surface opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-outline-variant/10">
            AI Assistant Online
        </div>
</button>

    </div>
  );
}
