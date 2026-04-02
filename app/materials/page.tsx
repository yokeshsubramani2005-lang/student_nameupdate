export default function MaterialsPage() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary selection:text-on-primary-container">
      
{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-red-900/15 shadow-[0_4px_20px_rgba(226,54,54,0.1)] flex items-center justify-between px-6 h-16 w-full">
<div className="flex items-center gap-4">
<button className="text-red-500 active:scale-95 duration-200">
<span className="material-symbols-outlined">menu</span>
</button>
<h1 className="font-headline tracking-widest uppercase font-bold text-red-500 text-xl tracking-tighter">MATERIALS HUB</h1>
</div>
<div className="flex items-center gap-4">
<div className="bg-surface-container-high px-3 py-1 rounded-full flex items-center gap-2 border border-outline-variant/15">
<span className="material-symbols-outlined text-tertiary text-sm" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
<span className="font-headline text-[10px] font-bold text-tertiary tracking-widest">5/10 MODULES</span>
</div>
<div className="w-8 h-8 rounded-full bg-zinc-800 border border-red-500/30 overflow-hidden">
<img alt="User Avatar" className="w-full h-full object-cover" data-alt="Cyberpunk style tactical HUD avatar profile picture with neon red accents and digital overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBww4dp3xlzjHfbm-5gnlaA8HPsC-PTAR2QOTOVYDQc4jT54AZygBv4f_TdxQZ2BGwTXgFV_RZt9Bx5c_mShnY5Qc45Njcg-V_i2oK3yjSxCAra7-oM8uS81Z4rTxoYP02iMOh29AKw22h7f_qLfG9yR0sNOFmJzJTKt0X3j3MtabCFVW7Q7cWzw3DF51tLMr2G0BsxeLgiTUCEDmny78my4VwLdCzjAXcop4nQ03Y5ZQk--V3GyRuzLe4bPkAiWKQyMUAAAn9-3gs"/>
</div>
</div>
</header>
<main className="pt-24 pb-32 px-6 max-w-5xl mx-auto">
{/* Subject Selector */}
<section className="mb-10">
<div className="flex items-center justify-between mb-4">
<h2 className="font-headline text-headline-md font-bold text-on-surface uppercase tracking-wider">Tactical Deployment</h2>
<span className="text-xs font-label uppercase tracking-[0.2em] text-on-surface-variant/60">Select Focus Area</span>
</div>
<div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
<button className="flex-none px-6 py-2 rounded-lg kinetic-gradient text-on-primary-container font-headline font-bold text-sm tracking-widest uppercase shadow-[0_4px_12px_rgba(255,84,78,0.3)]">Biophysics</button>
<button className="flex-none px-6 py-2 rounded-lg bg-surface-container-high text-on-surface-variant font-headline font-bold text-sm tracking-widest uppercase hover:bg-surface-variant transition-colors border border-outline-variant/10">Calculus IV</button>
<button className="flex-none px-6 py-2 rounded-lg bg-surface-container-high text-on-surface-variant font-headline font-bold text-sm tracking-widest uppercase hover:bg-surface-variant transition-colors border border-outline-variant/10">Medical Ethics</button>
<button className="flex-none px-6 py-2 rounded-lg bg-surface-container-high text-on-surface-variant font-headline font-bold text-sm tracking-widest uppercase hover:bg-surface-variant transition-colors border border-outline-variant/10">Neuroanatomy</button>
<button className="flex-none px-6 py-2 rounded-lg bg-surface-container-high text-on-surface-variant font-headline font-bold text-sm tracking-widest uppercase hover:bg-surface-variant transition-colors border border-outline-variant/10">Genetics</button>
</div>
</section>
{/* Bento Grid for Actions */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
{/* Tactical Upload Card */}
<div className="md:col-span-7 bg-surface-container-low rounded-xl p-6 relative overflow-hidden group transition-all hover:bg-surface-container border border-outline-variant/5">
<div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-8xl">upload_file</span>
</div>
<div className="relative z-10">
<div className="flex items-center gap-2 mb-4">
<span className="w-8 h-1 bg-red-500 rounded-full"></span>
<h3 className="font-headline font-bold text-xl uppercase tracking-tighter">Tactical Upload</h3>
</div>
<p className="text-on-surface-variant text-sm mb-6 max-w-xs leading-relaxed font-light">Deploy your mission intelligence. We accept encrypted PDFs, terminal logs, and briefing notes.</p>
<div className="border-2 border-dashed border-outline-variant/30 rounded-xl p-8 flex flex-col items-center justify-center bg-surface-container-lowest/50 hover:border-primary/50 transition-colors cursor-pointer">
<span className="material-symbols-outlined text-primary mb-3 text-4xl">cloud_upload</span>
<span className="font-headline text-sm font-bold tracking-widest uppercase text-on-surface">Drop Assets Here</span>
<span className="text-[10px] text-on-surface-variant/50 mt-1 uppercase tracking-widest">Max Load 50MB</span>
</div>
</div>
</div>
{/* AI Intel Generator Card */}
<div className="md:col-span-5 bg-zinc-950 rounded-xl p-6 relative overflow-hidden border border-tertiary/20 flex flex-col justify-between group">
<div className="absolute inset-0 bg-gradient-to-br from-tertiary/5 to-transparent"></div>
<div className="relative z-10">
<div className="flex items-center gap-2 mb-2">
<span className="material-symbols-outlined text-tertiary text-xl" style={{fontVariationSettings: "'FILL' 1"}}>psychology</span>
<h3 className="font-headline font-bold text-xl uppercase tracking-tighter text-tertiary">AI INTEL GENERATOR</h3>
</div>
<p className="text-on-surface-variant/80 text-xs leading-relaxed font-medium mb-4">Insufficient data? Our neural network can synthesize study materials and external mission links from scratch.</p>
</div>
<button className="relative z-10 w-full py-4 rounded-lg bg-tertiary/10 border border-tertiary/30 text-tertiary font-headline font-black text-xs tracking-[0.2em] uppercase hover:bg-tertiary/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
<span>Initiate Intel Synthesis</span>
<span className="material-symbols-outlined text-sm">bolt</span>
</button>
<div className="absolute -bottom-10 -right-10 w-32 h-32 bg-tertiary/10 blur-3xl rounded-full"></div>
</div>
</div>
{/* Stored Materials List */}
<section>
<div className="flex items-center justify-between mb-6">
<div className="flex items-center gap-4">
<h2 className="font-headline text-xl font-bold uppercase tracking-tight">Secured Assets</h2>
<div className="h-px w-24 bg-gradient-to-r from-red-500/50 to-transparent"></div>
</div>
<div className="flex gap-2">
<button className="p-2 text-on-surface-variant/60 hover:text-on-surface transition-colors">
<span className="material-symbols-outlined text-lg">filter_list</span>
</button>
<button className="p-2 text-on-surface-variant/60 hover:text-on-surface transition-colors">
<span className="material-symbols-outlined text-lg">grid_view</span>
</button>
</div>
</div>
<div className="space-y-3">
{/* Asset Card */}
<div className="bg-surface-container-low hover:bg-surface-container transition-colors p-4 rounded-xl flex items-center gap-4 border border-outline-variant/5 group">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary border border-outline-variant/10 group-hover:scale-105 transition-transform">
<span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>picture_as_pdf</span>
</div>
<div className="flex-1">
<h4 className="font-headline font-bold text-sm tracking-wide text-on-surface uppercase">Biophysics_Final_Review.pdf</h4>
<div className="flex items-center gap-3 mt-1">
<span className="text-[10px] font-label text-on-surface-variant/60 uppercase tracking-widest">Added 2h ago</span>
<span className="w-1 h-1 bg-outline-variant/40 rounded-full"></span>
<span className="text-[10px] font-label text-on-surface-variant/60 uppercase tracking-widest">4.2 MB</span>
</div>
</div>
<button className="p-2 text-on-surface-variant/40 hover:text-red-500 transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</div>
{/* Asset Card */}
<div className="bg-surface-container-low hover:bg-surface-container transition-colors p-4 rounded-xl flex items-center gap-4 border border-outline-variant/5 group">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-tertiary border border-outline-variant/10 group-hover:scale-105 transition-transform">
<span className="material-symbols-outlined text-2xl">link</span>
</div>
<div className="flex-1">
<h4 className="font-headline font-bold text-sm tracking-wide text-on-surface uppercase">Neural_Network_Mapping_Module</h4>
<div className="flex items-center gap-3 mt-1">
<span className="text-[10px] font-label text-on-surface-variant/60 uppercase tracking-widest">Generated by AI</span>
<span className="w-1 h-1 bg-outline-variant/40 rounded-full"></span>
<span className="text-[10px] font-label text-tertiary/70 uppercase tracking-widest">External Link</span>
</div>
</div>
<button className="p-2 text-on-surface-variant/40 hover:text-red-500 transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</div>
{/* Asset Card */}
<div className="bg-surface-container-low hover:bg-surface-container transition-colors p-4 rounded-xl flex items-center gap-4 border border-outline-variant/5 group">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary border border-outline-variant/10 group-hover:scale-105 transition-transform">
<span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>description</span>
</div>
<div className="flex-1">
<h4 className="font-headline font-bold text-sm tracking-wide text-on-surface uppercase">Lecture_Notes_Week_12.docx</h4>
<div className="flex items-center gap-3 mt-1">
<span className="text-[10px] font-label text-on-surface-variant/60 uppercase tracking-widest">Added Yesterday</span>
<span className="w-1 h-1 bg-outline-variant/40 rounded-full"></span>
<span className="text-[10px] font-label text-on-surface-variant/60 uppercase tracking-widest">850 KB</span>
</div>
</div>
<button className="p-2 text-on-surface-variant/40 hover:text-red-500 transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</div>
</div>
</section>
</main>
{/* FAB */}
<button className="fixed bottom-24 right-6 w-14 h-14 rounded-full kinetic-gradient flex items-center justify-center text-on-primary-container shadow-[0_8px_30px_rgba(255,84,78,0.4)] hover:scale-110 active:scale-95 transition-all z-40 group">
<span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>smart_toy</span>
<span className="absolute right-16 bg-zinc-950 text-red-500 px-3 py-1 rounded-lg font-headline font-bold text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity border border-red-500/30 whitespace-nowrap">AI Tactical Support</span>
</button>
{/* BottomNavBar */}
<nav className="fixed bottom-0 left-0 w-full h-20 bg-zinc-950/90 backdrop-blur-2xl flex justify-around items-center px-4 pb-4 z-50 rounded-t-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
<a className="flex flex-col items-center justify-center text-zinc-500 px-4 py-1.5 hover:bg-zinc-800/50 hover:text-zinc-200 transition-colors active:scale-90 duration-200" href="#">
<span className="material-symbols-outlined mb-1">grid_view</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-widest">HQ</span>
</a>
<a className="flex flex-col items-center justify-center bg-red-500/10 text-red-500 rounded-xl px-4 py-1.5 shadow-[0_0_15px_rgba(226,54,54,0.2)] active:scale-90 duration-200" href="#">
<span className="material-symbols-outlined mb-1">auto_stories</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-widest">INTEL</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-500 px-4 py-1.5 hover:bg-zinc-800/50 hover:text-zinc-200 transition-colors active:scale-90 duration-200" href="#">
<span className="material-symbols-outlined mb-1">psychology</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-widest">LABS</span>
</a>
<a className="flex flex-col items-center justify-center text-zinc-500 px-4 py-1.5 hover:bg-zinc-800/50 hover:text-zinc-200 transition-colors active:scale-90 duration-200" href="#">
<span className="material-symbols-outlined mb-1">shield</span>
<span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-widest">PROFILE</span>
</a>
</nav>

    </div>
  );
}
