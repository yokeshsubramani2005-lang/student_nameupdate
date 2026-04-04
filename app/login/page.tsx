"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { updateUserDepartment } from '../actions';
import { UNIVERSITIES } from '@/lib/university-config';

export default function LoginPage() {
  const router = useRouter();
  const [department, setDepartment] = useState('CSE');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const departments = Object.keys(UNIVERSITIES.SVCE.departments);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    await updateUserDepartment(department);
    router.push('/dashboard');
  };
  return (
    <div className="bg-surface-container-lowest text-on-surface min-h-screen flex flex-col items-center justify-center relative overflow-hidden hero-gradient">
      
{/* Hero Background Element (Asymmetric Bleed) */}
<div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-container/20 rounded-full blur-[100px] pointer-events-none"></div>
<div className="absolute -bottom-40 -left-20 w-[500px] h-[500px] bg-secondary-container/30 rounded-full blur-[120px] pointer-events-none"></div>
{/* Top Branding */}
<header className="fixed top-0 w-full z-50 flex justify-center items-center px-6 h-20 bg-gradient-to-b from-slate-900 to-transparent">
<div className="flex items-center gap-3">
<div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(255,84,78,0.4)]">
<span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>bolt</span>
</div>
<span className="text-2xl font-bold tracking-tighter text-primary-container font-headline uppercase italic">HEROIC EDITORIAL</span>
</div>
</header>
{/* Main Content Canvas */}
<main className="w-full max-w-md px-6 z-10">
{/* Welcome Section */}
<div className="mb-10 text-center">
<h1 className="text-4xl font-bold tracking-tight text-on-surface mb-2 font-headline">IDENTITY VERIFIED</h1>
<p className="text-on-surface-variant font-body">Access your tactical study HUD and mission objectives.</p>
</div>
{/* Login Card */}
<div className="bg-surface-container-low rounded-xl p-8 shadow-2xl relative overflow-hidden">
{/* Ghost Border Fallback */}
<div className="absolute inset-0 border border-outline-variant opacity-15 rounded-xl pointer-events-none"></div>
<form className="space-y-6" onSubmit={handleLogin}>
{/* User ID Field */}
<div className="space-y-2">
<label className="block text-sm font-label font-medium tracking-wider text-on-surface-variant uppercase ml-1" htmlFor="user-id">
                        User ID
                    </label>
<div className="relative group">
<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline text-lg">person</span>
</div>
<input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 focus:ring-offset-0 transition-all duration-300 peer" id="user-id" placeholder="hero-rank-77" type="text"/>
<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-tertiary transition-all duration-300 peer-focus:w-full shadow-[0_0_8px_rgba(233,196,0,0.6)]"></div>
</div>
</div>
{/* Password Field */}
<div className="space-y-2">
<div className="flex justify-between items-center px-1">
<label className="block text-sm font-label font-medium tracking-wider text-on-surface-variant uppercase" htmlFor="password">
                            Password
                        </label>
<a className="text-xs font-bold text-tertiary hover:text-tertiary-fixed transition-colors tracking-wide font-label uppercase" href="#">Forgot Password?</a>
</div>
<div className="relative group">
<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline text-lg">lock</span>
</div>
<input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 focus:ring-offset-0 transition-all duration-300 peer" id="password" placeholder="••••••••" type="password"/>
<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-tertiary transition-all duration-300 peer-focus:w-full shadow-[0_0_8px_rgba(233,196,0,0.6)]"></div>
</div>
</div>
{/* Department Field */}
<div className="space-y-2">
<label className="block text-sm font-label font-medium tracking-wider text-on-surface-variant uppercase ml-1" htmlFor="department">
    Department
</label>
<div className="relative group">
<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline text-lg">domain</span>
</div>
<select 
  className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface focus:ring-0 focus:ring-offset-0 transition-all duration-300 peer appearance-none" 
  id="department" 
  value={department}
  onChange={(e) => setDepartment(e.target.value)}
>
  {departments.map(dept => (
    <option key={dept} value={dept}>{dept}</option>
  ))}
</select>
<div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline text-lg">expand_more</span>
</div>
<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-tertiary transition-all duration-300 peer-focus:w-full shadow-[0_0_8px_rgba(233,196,0,0.6)]"></div>
</div>
</div>

{/* Login Button */}
<button type="submit" disabled={isLoggingIn} className="w-full group relative flex justify-center items-center py-4 bg-gradient-to-br from-primary to-primary-container rounded-xl shadow-[0_0_20px_rgba(255,179,173,0.2)] hover:shadow-[0_0_30px_rgba(255,84,78,0.4)] active:scale-[0.98] transition-all duration-200 disabled:opacity-50">
<span className="relative z-10 font-headline font-bold text-on-primary-container tracking-widest text-lg uppercase">
  {isLoggingIn ? 'Authenticating...' : 'Login'}
</span>
<div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
</button>
</form>
{/* Biometric / Alternative Logic */}
<div className="mt-8 flex items-center gap-4">
<div className="h-[1px] flex-grow bg-outline-variant opacity-20"></div>
<span className="text-[10px] font-label font-bold tracking-[0.2em] text-outline uppercase">Secure Gateway</span>
<div className="h-[1px] flex-grow bg-outline-variant opacity-20"></div>
</div>
<div className="mt-6 grid grid-cols-2 gap-4">
<button className="flex items-center justify-center gap-2 py-3 bg-secondary-container/50 border border-outline-variant/10 rounded-lg hover:bg-secondary-container transition-colors">
<span className="material-symbols-outlined text-secondary text-xl">fingerprint</span>
<span className="text-xs font-label font-bold tracking-tight text-on-secondary-container uppercase">Biometric</span>
</button>
<button className="flex items-center justify-center gap-2 py-3 bg-secondary-container/50 border border-outline-variant/10 rounded-lg hover:bg-secondary-container transition-colors">
<span className="material-symbols-outlined text-secondary text-xl">qr_code_scanner</span>
<span className="text-xs font-label font-bold tracking-tight text-on-secondary-container uppercase">QR Sync</span>
</button>
</div>
</div>
{/* Footer CTA */}
<div className="mt-10 text-center">
<p className="text-on-surface-variant font-body text-sm">
                Don't have an account? 
                <Link className="ml-1 font-bold text-primary hover:text-primary-container transition-all underline decoration-primary/30 underline-offset-4" href="/register">Sign Up</Link>
</p>
</div>
</main>
{/* Tactical Overlay Elements */}
<div className="fixed bottom-10 left-10 hidden lg:block opacity-30 select-none">
<div className="font-headline text-[10px] tracking-[0.5em] text-outline uppercase flex flex-col gap-2">
<span>Lat: 34.0522 N</span>
<span>Lon: 118.2437 W</span>
<div className="w-16 h-[2px] bg-tertiary"></div>
</div>
</div>
{/* Background Graphic */}
<div className="absolute right-0 bottom-0 w-1/3 h-1/2 opacity-20 pointer-events-none overflow-hidden">
<img alt="Heroic Background" className="w-full h-full object-cover mix-blend-screen grayscale contrast-125" data-alt="dramatic cinematic silhouette of a heroic figure in high-tech suit standing on skyscraper ledge overlooking a glowing futuristic cyberpunk city at night" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHo7M9fxckmR0bJ9p5E__1ZWDTkNJ1QRVsbd3PiVdOJVNhQFCril7fBoRxVMIhSZgzyylEo28aGljJ5FfHo5-v6OAunvdoja_s-jxXNS-HjLyAEch8Pb1yQoT4ee2P__xEb_Oj2mZEwpiUPe92EtNC7MbdC4J79CZqq7kuEr2YuWMeuVnUJbvtg0ItEBfRq-xw2Ot4i0JTrSuf8_EXxxC85nf6WJPh52kxttWwu2YkbVCVZIMgrw7-GJNSWBTxuNE6BqZEcYb44TI"/>
</div>

    </div>
  );
}
