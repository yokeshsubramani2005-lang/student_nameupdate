"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { updateUserDepartment } from '../actions';
import { UNIVERSITIES } from '@/lib/university-config';

export default function RegisterPage() {
  const router = useRouter();
  const [department, setDepartment] = useState('CSE');
  const [isRegistering, setIsRegistering] = useState(false);

  const departments = Object.keys(UNIVERSITIES.SVCE.departments);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    await updateUserDepartment(department);
    router.push('/dashboard');
  };
  return (
    <div className="bg-background text-on-background font-body min-h-screen hero-gradient selection:bg-primary/30">
      
<main className="relative min-h-screen flex items-center justify-center p-4 md:p-8">
<div className="absolute inset-0 overflow-hidden pointer-events-none">
<div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
<div className="absolute -bottom-24 -right-24 w-96 h-96 bg-tertiary/5 blur-[120px] rounded-full"></div>
</div>
<div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 bg-surface-container-low rounded-[2rem] overflow-hidden shadow-2xl shadow-black/50 border border-outline-variant/10">
<section className="relative hidden lg:flex flex-col justify-end p-12 bg-secondary-container overflow-hidden">
<img alt="Heroic silhouette" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" data-alt="dramatic cinematic silhouette of a heroic figure standing on a skyscraper ledge at night with red and gold ambient city lights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaaaP02gtukFDytSz64qudanYfUlgN-R95dXF_hUTR1FwfPIdJwM6eo3YDxjn8L8LZ4oeZjWbIq9FrCav5lqxdABOZvdzu5SoY6KlQ4BZr-h7h4yQETVcU2OGxxcUo4HPwbMRtChwuaNgM6jDrMbUY-QQt09hcU3O3y2NXMEaEnZSlD3FnV-Y49i60HDNa0UY8aaD1d3BOO_GmFFQadRB8ePjM_hvqEQk6LALdTZLsciLbBNbfaaZiYnDfW4uBfyiSv6tes0SoVCI"/>
<div className="absolute inset-0 bg-gradient-to-t from-secondary-container via-secondary-container/40 to-transparent"></div>
<div className="relative z-10 space-y-6">
<div className="inline-flex items-center gap-2 bg-primary-container px-4 py-1 rounded-full">
<span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>bolt</span>
<span className="font-headline text-xs font-bold tracking-[0.2em] uppercase">Phase One</span>
</div>
<h1 className="font-headline text-5xl xl:text-6xl font-bold leading-tight tracking-tighter">
                        UNLEASH YOUR <br/>
<span className="text-primary italic">ACADEMIC</span> <br/>
                        POTENTIAL.
                    </h1>
<p className="text-on-secondary-container max-w-md text-lg leading-relaxed">
                        Join the elite league of students. Track missions, upgrade your stash, and master the intel.
                    </p>
</div>
</section>
<section className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-surface-container">
<div className="mb-10 lg:hidden flex items-center gap-3">
<div className="w-10 h-10 bg-primary-container flex items-center justify-center rounded-lg rotate-12">
<span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>shield</span>
</div>
<span className="font-headline font-bold text-xl tracking-tighter uppercase">Heroic Editorial</span>
</div>
<header className="mb-10">
<h2 className="font-headline text-3xl font-bold tracking-tight mb-2 uppercase">Create Account</h2>
<p className="text-on-surface-variant font-medium">Equip yourself with the ultimate tactical HUD.</p>
</header>
<form className="space-y-6" onSubmit={handleRegister}>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="space-y-2 group">
<label className="block text-xs font-bold tracking-[0.1em] text-on-surface-variant uppercase ml-1">Full Name</label>
<div className="relative kinetic-border">
<span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl group-focus-within:text-tertiary transition-colors">person</span>
<input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-0 focus:bg-surface-bright transition-all" placeholder="Peter Parker" type="text"/>
</div>
</div>
<div className="space-y-2 group">
<label className="block text-xs font-bold tracking-[0.1em] text-on-surface-variant uppercase ml-1">Email Address</label>
<div className="relative kinetic-border">
<span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl group-focus-within:text-tertiary transition-colors">alternate_email</span>
<input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-0 focus:bg-surface-bright transition-all" placeholder="p.parker@avengers.com" type="email"/>
</div>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="space-y-2 group">
<label className="block text-xs font-bold tracking-[0.1em] text-on-surface-variant uppercase ml-1">University</label>
<div className="relative kinetic-border">
<span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl group-focus-within:text-tertiary transition-colors">school</span>
<input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface focus:ring-0 focus:bg-surface-bright transition-all cursor-not-allowed text-zinc-500" value={UNIVERSITIES.SVCE.name} disabled type="text"/>
</div>
</div>
<div className="space-y-2 group">
<label className="block text-xs font-bold tracking-[0.1em] text-on-surface-variant uppercase ml-1">Department</label>
<div className="relative kinetic-border">
<span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl group-focus-within:text-tertiary transition-colors">domain</span>
<select 
  className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-10 text-on-surface focus:ring-0 focus:bg-surface-bright transition-all appearance-none" 
  value={department}
  onChange={(e) => setDepartment(e.target.value)}
>
  {departments.map(dept => (
    <option key={dept} value={dept}>{dept}</option>
  ))}
</select>
<span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl pointer-events-none">expand_more</span>
</div>
</div>
</div>
<div className="space-y-2 group">
<label className="block text-xs font-bold tracking-[0.1em] text-on-surface-variant uppercase ml-1">Create Password</label>
<div className="relative kinetic-border">
<span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-xl group-focus-within:text-tertiary transition-colors">lock</span>
<input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-0 focus:bg-surface-bright transition-all" placeholder="••••••••••••" type="password"/>
<button className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline hover:text-on-surface transition-colors" type="button">visibility</button>
</div>
</div>
<div className="pt-6">
<button type="submit" disabled={isRegistering} className="w-full group relative overflow-hidden bg-gradient-to-br from-primary to-primary-container p-px rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-[0_8px_20px_rgba(255,84,78,0.3)] block disabled:opacity-50">
<div className="relative bg-transparent py-4 rounded-[11px] flex items-center justify-center gap-3">
<span className="font-headline font-extrabold tracking-[0.2em] text-on-primary-container">
  {isRegistering ? 'CREATING ACCOUNT...' : 'SIGN UP'}
</span>
<span className="material-symbols-outlined text-on-primary-container group-hover:translate-x-1 transition-transform">bolt</span>
</div>
</button>
</div>
</form>
<footer className="mt-10 flex flex-col items-center gap-6">
<div className="flex items-center gap-4 w-full">
<div className="h-px bg-outline-variant/20 flex-1"></div>
<span className="text-xs font-bold tracking-widest text-outline/40 uppercase">Or Initiate with</span>
<div className="h-px bg-outline-variant/20 flex-1"></div>
</div>
<div className="flex gap-4">
<button className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center hover:bg-secondary-container transition-colors group">
<img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPL1T93XWN4Odz9M3_FytSAQEZLMu6IkKGmJRFG9sJAcJcUFbVzbyRO3qAAW1KfPNEsTc8x24WmrboPfZrFOsP4ndx9wmTPQMnkL0deoBOClrNrg_ecY38UTmpDWcbofeouQmNanui_5aHLCgg5XDerD-nXAQfDy-9gDTKujXOPAMTOaxIBNXEvmCs19n8DmFqfhO3D52C9JR1M4qFK4BkC-1So3a6H_QfyiRpmRK9bHU5NDjL-KeNI6mBbElmbv9yA4Ca5dV6TLQ"/>
</button>
<button className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center hover:bg-secondary-container transition-colors group">
<span className="material-symbols-outlined text-2xl text-on-surface" style={{fontVariationSettings: "'FILL' 1"}}>ios</span>
</button>
</div>
<p className="text-on-surface-variant text-sm font-medium">
                        Already have an account? 
                        <Link className="text-tertiary font-bold hover:underline underline-offset-4 ml-1" href="/login">Login</Link>
</p>
</footer>
</section>
</div>
</main>

    </div>
  );
}
