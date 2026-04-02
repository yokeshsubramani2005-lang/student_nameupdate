export default function CommunitiesPage() {
  return (
    <div className="bg-background text-on-background font-body selection:bg-primary-container selection:text-white">
      
{/* Top Navigation */}
<nav className="bg-zinc-950/80 backdrop-blur-xl fixed top-0 w-full z-50 shadow-[0_0_15px_rgba(255,179,173,0.1)] flex justify-between items-center px-6 h-16 w-full">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-red-500 hover:bg-zinc-800/50 hover:scale-105 transition-all active:scale-95 duration-150 cursor-pointer">menu</span>
<span className="font-['Space_Grotesk'] tracking-widest uppercase font-black italic text-xl text-red-500">STARK ACADEMY</span>
</div>
<div className="flex items-center gap-6">
<div className="hidden md:flex gap-8">
<span className="font-['Space_Grotesk'] tracking-tighter uppercase font-bold text-zinc-400 hover:text-red-400 transition-all cursor-pointer">HQ</span>
<span className="font-['Space_Grotesk'] tracking-tighter uppercase font-bold text-yellow-400">SQUADS</span>
<span className="font-['Space_Grotesk'] tracking-tighter uppercase font-bold text-zinc-400 hover:text-red-400 transition-all cursor-pointer">INTEL</span>
</div>
<span className="material-symbols-outlined text-red-500 hover:bg-zinc-800/50 hover:scale-105 transition-all active:scale-95 duration-150 cursor-pointer">search</span>
</div>
</nav>
<main className="pt-24 pb-32 px-6 max-w-7xl mx-auto space-y-12">
{/* SQUAD DISCOVERY SECTION */}
<section className="space-y-6">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div>
<h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter uppercase text-on-surface">SQUAD DISCOVERY</h2>
<p className="font-body text-on-surface-variant max-w-md mt-2 opacity-80">Assemble your tactical team for cross-disciplinary academic missions.</p>
</div>
<div className="relative w-full md:w-96 group">
<input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-tertiary transition-all placeholder:text-on-surface-variant/50" placeholder="Find your tactical team..." type="text"/>
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-tertiary">search</span>
</div>
</div>
<div className="flex flex-wrap gap-3">
<button className="px-5 py-2 rounded-full border border-outline-variant/30 bg-surface-container-high font-headline text-xs font-bold tracking-widest text-on-surface hover:bg-primary-container hover:text-on-primary-container transition-all">AI &amp; NEURAL NETS</button>
<button className="px-5 py-2 rounded-full border border-outline-variant/30 bg-surface-container-high font-headline text-xs font-bold tracking-widest text-on-surface hover:bg-primary-container hover:text-on-primary-container transition-all">PRE-MED TACTICS</button>
<button className="px-5 py-2 rounded-full border border-outline-variant/30 bg-surface-container-high font-headline text-xs font-bold tracking-widest text-on-surface hover:bg-primary-container hover:text-on-primary-container transition-all">AERO-ENGINEERING</button>
<button className="px-5 py-2 rounded-full border border-outline-variant/30 bg-surface-container-high font-headline text-xs font-bold tracking-widest text-on-surface hover:bg-primary-container hover:text-on-primary-container transition-all">QUANTUM PHYSICS</button>
</div>
</section>
{/* JOINED SQUADS GALLERY & LEADERBOARD GRID */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/* JOINED SQUADS (Column 1-8) */}
<div className="lg:col-span-8 space-y-6">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-tertiary" data-weight="fill">verified_user</span>
<h3 className="font-headline text-2xl font-bold uppercase tracking-tight">JOINED SQUADS</h3>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{/* SQUAD CARD 1 */}
<div className="bg-surface-container-low rounded-xl overflow-hidden group kinetic-card-hover transition-all border border-outline-variant/10">
<div className="h-32 relative overflow-hidden">
<img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100" data-alt="Cyberpunk laboratory with glowing blue server racks and digital interfaces for high-tech research atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6RUKEtR-NBPz5ZrNoOtI9TfPUNHoV29qYP4O3_lWEZXda-2HsKHT0f_UXi92MCAWd3uvvoCXKaSIKS3YiS82RisfkuEKKF4PkFcNz0bOYagSojDsymda_JdqB0VHuhPrRwzhEteI3DNArxV585hJmrig8LDLRlzqs32igznvrAyfFc3jE-5GvqQeF5RbbYNE1i_Q2JfOlxFmGAS0UoQJFZSA-rzz_4YcYUnT-ZopUaPGHzkiA1BGdiAEu6cQ1P13k_gnDfl6QiRk"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
<div className="absolute bottom-3 left-4 flex gap-2">
<span className="bg-red-600/90 px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">ACTIVE MISSION</span>
</div>
</div>
<div className="p-6 space-y-4">
<div>
<h4 className="font-headline text-xl font-bold">The Web-Slingers: Calc IV</h4>
<p className="text-on-surface-variant text-sm mt-1">Advanced integration and vector analysis protocols.</p>
</div>
<div className="flex items-center justify-between">
<div className="flex -space-x-3">
<div className="w-8 h-8 rounded-full border-2 border-surface-container-low overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Portrait of a young tech-savvy student with modern glasses and neutral expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPGOb43nEO1De63Sg2l2lWJGY0rf8VGt9hAeLBES33R7mQVDHC0z3LRNB1MCzlilOcqNC8tLi_Efx-RhfaoSz-kbutvHXcYAA7_4HaL9H7G8KMxLjuqq9bRRrfLgTbUTlgixb1omBQt3mq6uwvVSSqjQ7xGWuJF0iObp8OUbiD_13TzfPVCxjYDusBMK9CUX9ZOZ1m51MmheWuDvdm17BYs6U2m1NHmbYTZNEn8vRkIIUU-6CSmLUJ1mPgNPH_tfa8U2Ejf8eS2DU"/>
</div>
<div className="w-8 h-8 rounded-full border-2 border-surface-container-low overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Young female engineer profile with bright warm lighting and soft focus background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzKlHz5LxuCSXesYK_5WkgWasjSFDa0FuXLyjDNvGUbb33JBUnPFccad0IJsnSm0p25UBdAHyr42oRMQbZE2YJf8UrGqWkZjcBnoZjgnNrA5qE8ME94PZloB_zbMg5sV5FRwqmn0AAduFiHxNDeiL2vzEfKiJexlWgN1YuslhXAWQm6AZxCMYI7YU1scjihu6KatI8ZRzdgfDZq6IDOaxAVh4zz3fDKoZa-zdcu0cbUaU-TN7LTj3TZ-pXMaNSJYsYGTUSoOx8C9I"/>
</div>
<div className="w-8 h-8 rounded-full border-2 border-surface-container-low bg-surface-container-highest flex items-center justify-center">
<span className="text-[10px] font-bold">+14</span>
</div>
</div>
<button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-headline text-xs font-bold tracking-widest uppercase active:scale-95 transition-all">SHARE INTEL</button>
</div>
</div>
</div>
{/* SQUAD CARD 2 */}
<div className="bg-surface-container-low rounded-xl overflow-hidden group kinetic-card-hover transition-all border border-outline-variant/10">
<div className="h-32 relative overflow-hidden">
<img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100" data-alt="Digital visualization of Earth with glowing data connections and high-tech global communication nodes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmxev2iKgYau7K7sMh-eKhDjLH--frjxcDuG-MBznwKSapBQUC5ItyUt9bkivjLEeO7hbA44OQAe183IL9dkZrkPdHSJYj234d6c4KkPyv9n4uyU3B8tsWSPKDD_W8087dXbmlQ8Fy9ESpBLIewBghMW95dCt1wcT063T3KHTZ6nfh6aQtEnb_SMr3VGUCoUyjOiVA0tesgfQSkjm8PxZ_gSXGDuLrb4cq9dUd7tYns3qPLb13tGDD5YO_9t9hP_2ES0kzbJzilbM"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
<div className="absolute bottom-3 left-4 flex gap-2">
<span className="bg-tertiary px-2 py-0.5 rounded text-[10px] font-black tracking-widest uppercase text-black">TOP PRIORITY</span>
</div>
</div>
<div className="p-6 space-y-4">
<div>
<h4 className="font-headline text-xl font-bold">Tech Titans: AI Dev</h4>
<p className="text-on-surface-variant text-sm mt-1">Large language model fine-tuning &amp; tactical deployment.</p>
</div>
<div className="flex items-center justify-between">
<div className="flex -space-x-3">
<div className="w-8 h-8 rounded-full border-2 border-surface-container-low overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Confident young man looking at camera with professional lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh51uB-KwMsbOnbX9P5Ee8BQbzPhEbMPIK_SqFdO_rTLG82kzMBobRQlWIlGx6wjvi2UFKsk5V5gfbOMMGZr1_31q071p4CrLWqgrQSpUvP9HX6y7-acRqQU4io0ShDjf8ygAyqQOQvihsvYHAVZoYUDRoPV2b4F7RwvzcW-MHfhTxjy5UWXkay41O92fb4T0xI-tc7SvSsL2Ib2Df4UPhiH4Xay50_xC1yDhYCvjomEU2YRCkTruQHfkPsKVNGfSuFjXVtr2UMmw"/>
</div>
<div className="w-8 h-8 rounded-full border-2 border-surface-container-low overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Profile of a female student researcher in modern workspace" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCRyiGam8hJpKpb9QW_ymO_km0NXDhX1e-0vlYtnZDb4seB7WZKu3-Hj07QodHomx_rQzpXUwviapGzfhyChIgmal80XncooD74nhR8bBjRhjqOVwTmbymRVGga-VkABlB9UwIFrZEdb_ywDJ-NtHWKkgnB5F6FXDPVKy1otXJkqa4O256uziYv9IhQI2uG2fsk9gqHYEtj-6W6AFG2khZKlo0unWaLH4KAlIN6ZXFYVI2LFhYCsEW6NuHyxnxOpfjztLsWEIT1-s"/>
</div>
<div className="w-8 h-8 rounded-full border-2 border-surface-container-low bg-surface-container-highest flex items-center justify-center">
<span className="text-[10px] font-bold">+28</span>
</div>
</div>
<button className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-headline text-xs font-bold tracking-widest uppercase active:scale-95 transition-all">SHARE INTEL</button>
</div>
</div>
</div>
{/* CREATE NEW SQUAD PROMPT */}
<div className="md:col-span-2 border-2 border-dashed border-outline-variant/30 rounded-xl flex flex-col items-center justify-center p-8 text-center space-y-4 hover:border-red-500/50 hover:bg-red-500/5 transition-all cursor-pointer">
<div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:scale-110 transition-transform">
<span className="material-symbols-outlined text-3xl text-red-500">group_add</span>
</div>
<div>
<h4 className="font-headline text-lg font-bold tracking-tight uppercase">INITIATE NEW SQUAD</h4>
<p className="text-on-surface-variant text-sm max-w-xs">Establish a new tactical academic unit and recruit elite members.</p>
</div>
</div>
</div>
</div>
{/* HERO LEADERBOARD (Column 9-12) */}
<aside className="lg:col-span-4 space-y-6">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-tertiary" data-weight="fill">trophy</span>
<h3 className="font-headline text-2xl font-bold uppercase tracking-tight">LEADERBOARD</h3>
</div>
<div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
<div className="space-y-6">
{/* RANK 1 */}
<div className="flex items-center justify-between group">
<div className="flex items-center gap-4">
<div className="relative">
<div className="w-12 h-12 rounded-full border-2 border-tertiary p-0.5">
<img className="w-full h-full object-cover rounded-full" data-alt="Portrait of a young male cadet looking determined and professional" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnSE-Ps-WGflrgwM2m9eltbSeO7CxikQox_Ty-qqE_7VFVkm1FRFff-ezyuf80FbNFTU283b3BT8IjEdfPgKWqFx_ZFFLvbMpw3K_gI7r9sPoSo23aCoRBCb_rFbj-Jm8fA-zzhXU4dlUnLsCR56Daea5ETKqzjesnk4wsmPvBcSORZd6_THAmRdtSm1zJXzgTFGGxshIJ2nZEYUhV8BImKXEzaBIjaHiUp9V-1ySBiLfcOP4-J7wPH7elXTZu9Y0-GkrysGCTPUc"/>
</div>
<span className="absolute -bottom-1 -right-1 bg-tertiary text-black text-[8px] font-black px-1.5 rounded-full">1st</span>
</div>
<div>
<p className="font-headline font-bold text-sm tracking-tight">CADET STARK</p>
<p className="font-body text-[10px] text-tertiary font-bold tracking-widest">LEGENDARY RANK</p>
</div>
</div>
<div className="text-right">
<p className="font-headline font-bold text-red-500">1,200 XP</p>
<div className="flex gap-1 justify-end mt-1">
<span className="material-symbols-outlined text-xs text-tertiary" data-weight="fill">bolt</span>
<span className="material-symbols-outlined text-xs text-tertiary" data-weight="fill">shield</span>
</div>
</div>
</div>
<div className="h-px bg-outline-variant/10"></div>
{/* RANK 2 */}
<div className="flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="relative">
<div className="w-12 h-12 rounded-full border-2 border-zinc-700 p-0.5">
<img className="w-full h-full object-cover rounded-full" data-alt="Focused young student portrait with cinematic studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0e-BnI3m4gbdZx2Uja5ag4pk1aImlW_ccb2be-MdZgdcZp8gn14z7fgPu6wQjyMyKDqMjs4upJ1C_5fjU5lJOq_7LkUZKvN4MTI_X_69gv_Qgczhj8W9V_7ynFtucltRYC9INGnC1X_hFU33oV5i86ZYu-NgKcF2fRReyoJpzeBPX-1aHhrTwwK5DSyk1FtcyoehwPBsgo5xSbz9gR7ZPIaUBLZ-WMCcHVS8t8JF3euMPwUUpAtd8B-s0lETC1f858FtNHUkaxLw"/>
</div>
<span className="absolute -bottom-1 -right-1 bg-zinc-600 text-white text-[8px] font-black px-1.5 rounded-full">2nd</span>
</div>
<div>
<p className="font-headline font-bold text-sm tracking-tight">CADET PARKER</p>
<p className="font-body text-[10px] text-on-surface-variant font-bold tracking-widest">ELITE STATUS</p>
</div>
</div>
<div className="text-right">
<p className="font-headline font-bold text-on-surface">980 XP</p>
<div className="flex gap-1 justify-end mt-1">
<span className="material-symbols-outlined text-xs text-zinc-500" data-weight="fill">token</span>
</div>
</div>
</div>
{/* RANK 3 */}
<div className="flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="relative">
<div className="w-12 h-12 rounded-full border-2 border-zinc-700 p-0.5">
<img className="w-full h-full object-cover rounded-full" data-alt="Intelligent looking female student with thoughtful expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC22Fn5jEiuPhZed6yEtn1I4R1loKn1RwRsmZiKKx-RVedKGd2eW4XC3Rsqqw3rPCITgs4R_CelO8JpeuytHt5YXpJfZO8xDh-zllmdycnH_aavlLf0Q6VCMY-I9pIfYlVh5o0k8pYqgHzjnF_5PTuZm30IzrLBdOmwwG1wzNMeH0js78D2R9en6XUSQMEV36uJODpnyaLVt_jkpN7_uIZZVnKnZY7P1ulEblhMQZEDaaUXuZhbLoEA8iou64OCs24aNsos9n_2ZY"/>
</div>
<span className="absolute -bottom-1 -right-1 bg-zinc-700 text-white text-[8px] font-black px-1.5 rounded-full">3rd</span>
</div>
<div>
<p className="font-headline font-bold text-sm tracking-tight">CADET ROMANOFF</p>
<p className="font-body text-[10px] text-on-surface-variant font-bold tracking-widest">ELITE STATUS</p>
</div>
</div>
<div className="text-right">
<p className="font-headline font-bold text-on-surface">850 XP</p>
</div>
</div>
<button className="w-full py-3 bg-surface-container-highest rounded-lg font-headline text-[10px] font-black tracking-widest uppercase hover:bg-zinc-800 transition-colors">VIEW FULL RANKINGS</button>
</div>
</div>
{/* PROGRESS WIDGET */}
<div className="bg-gradient-to-br from-red-600/20 to-surface-container-high rounded-xl p-6 border border-primary/10">
<h4 className="font-headline font-bold text-sm uppercase tracking-widest text-primary mb-4">SQUAD SYNERGY</h4>
<div className="space-y-4">
<div className="flex justify-between text-xs font-bold tracking-tighter">
<span>MONTHLY MISSION PROGRESS</span>
<span className="text-tertiary">72%</span>
</div>
<div className="h-3 w-full bg-secondary-container rounded-full overflow-hidden">
<div className="h-full w-[72%] bg-tertiary shadow-[0_0_10px_rgba(233,196,0,0.5)]"></div>
</div>
<p className="text-[10px] text-on-surface-variant leading-relaxed">Earn 280 more XP with your squad to unlock the <span className="text-tertiary font-bold">LEGACY BADGE</span>.</p>
</div>
</div>
</aside>
</div>
</main>
{/* FABs */}
<div className="fixed bottom-24 right-6 flex flex-col gap-4 z-40">
{/* CREATE SQUAD FAB */}
<button className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-xl shadow-2xl flex items-center justify-center text-on-primary-container active:scale-90 transition-all group relative">
<span className="material-symbols-outlined text-3xl">add</span>
<span className="absolute right-16 bg-surface-container-highest px-3 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">NEW SQUAD</span>
</button>
{/* AI CHATBOT FAB */}
<button className="w-14 h-14 bg-surface-container-highest border border-outline-variant/30 rounded-xl shadow-2xl flex items-center justify-center text-tertiary active:scale-90 transition-all group relative">
<span className="material-symbols-outlined text-3xl" data-weight="fill">smart_toy</span>
<span className="absolute right-16 bg-surface-container-highest px-3 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">SQUAD AI ASSIST</span>
</button>
</div>
{/* Bottom Navigation Bar */}
<nav className="bg-zinc-950/90 backdrop-blur-lg fixed bottom-0 w-full z-50 rounded-t-[1.5rem] border-t border-zinc-800/50 shadow-[0_-8px_20px_rgba(0,0,0,0.5)] flex justify-around items-center h-20 px-4 pb-safe">
<div className="flex flex-col items-center justify-center text-zinc-500 opacity-70 hover:text-red-400 hover:opacity-100 cursor-pointer">
<span className="material-symbols-outlined">home_max</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold tracking-widest mt-1">HQ</span>
</div>
<div className="flex flex-col items-center justify-center bg-red-600/20 text-red-400 rounded-xl px-4 py-1 border-b-2 border-yellow-400 cursor-pointer">
<span className="material-symbols-outlined">groups</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold tracking-widest mt-1">SQUADS</span>
</div>
<div className="flex flex-col items-center justify-center text-zinc-500 opacity-70 hover:text-red-400 hover:opacity-100 cursor-pointer">
<span className="material-symbols-outlined">bolt</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold tracking-widest mt-1">INTEL</span>
</div>
<div className="flex flex-col items-center justify-center text-zinc-500 opacity-70 hover:text-red-400 hover:opacity-100 cursor-pointer">
<span className="material-symbols-outlined">account_circle</span>
<span className="font-['Plus_Jakarta_Sans'] text-[10px] font-bold tracking-widest mt-1">PROFILE</span>
</div>
</nav>

    </div>
  );
}
