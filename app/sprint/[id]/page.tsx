"use client";
import Link from 'next/link';
import { use, useState, useEffect } from 'react';
import { getSprint, advanceSprintDay } from '../../actions';

export default function SprintDashboard({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [sprint, setSprint] = useState<any>(null);

  const fetchSprint = () => {
    getSprint(id).then(setSprint);
  };

  useEffect(() => {
    fetchSprint();
  }, [id]);

  const completeDay = async (dayNum: number) => {
    await advanceSprintDay(id, dayNum);
    fetchSprint();
  };

  if (!sprint) {
    return (
      <div className="bg-background text-on-background min-h-screen flex items-center justify-center">
         <div className="animate-pulse flex flex-col items-center">
            <span className="material-symbols-outlined text-red-500 text-5xl mb-4">memory</span>
            <p className="font-headline font-bold uppercase tracking-widest text-primary text-sm">Compiling Remediation Protocols...</p>
         </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      {/* Navbar Minimal */}
      <nav className="w-full z-50 p-6 flex items-center justify-between pointer-events-none absolute top-0">
         <Link href="/materials" className="pointer-events-auto text-on-surface-variant flex items-center gap-2 hover:text-white transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
         </Link>
         <span className="font-['Space_Grotesk'] tracking-widest uppercase font-black italic text-red-500 text-xs shadow-[0_0_10px_rgba(255,84,78,0.3)]">CRISIS AVERT PROTOCOL ACTIVE</span>
      </nav>

      <main className="flex-1 pt-24 pb-32 px-6 max-w-4xl mx-auto w-full flex flex-col items-center text-center">
         
         <div className="mb-12 space-y-4 max-w-2xl">
            <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-1 rounded text-[10px] font-bold uppercase tracking-widest">3-DAY REMEDIATION SPRINT</span>
            <h1 className="font-headline font-black text-4xl md:text-5xl uppercase tracking-tighter text-white">RECOVER: {sprint.topic}</h1>
            <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-lg mx-auto">Neural sensors detected repeated structural failures during simulations. This protocol is designed to rapidly rebuild concept mastery across 72 hours.</p>
         </div>

         {/* Sprint Sequence UI */}
         <div className="w-full max-w-xl mx-auto relative border-l-2 border-outline-variant/20 ml-4 md:ml-0 md:border-l-0 md:flex md:flex-col md:space-y-0 relative before:hidden md:before:block md:before:absolute md:before:w-0.5 md:before:h-[90%] md:before:bg-outline-variant/20 md:before:left-1/2 md:before:-translate-x-1/2 md:before:top-10">
            {sprint.days.map((dayObj: any, index: number) => {
               const previousDayComplete = index === 0 ? true : sprint.days[index-1].completed;
               const isLocked = !previousDayComplete;
               const isComplete = dayObj.completed;
               const statusColor = isComplete ? 'bg-tertiary shadow-[0_0_15px_#e9c400]' : (isLocked ? 'bg-surface-container-high' : 'bg-primary shadow-[0_0_15px_#ff544e]');
               
               let icon = 'lock';
               if(isComplete) icon = 'check_circle';
               else if(!isLocked && dayObj.type === 'video') icon = 'play_circle';
               else if(!isLocked && dayObj.type === 'problem_set') icon = 'psychology';
               else if(!isLocked && dayObj.type === 'mini_test') icon = 'keyboard_command_key';

               return (
                  <div key={dayObj.day} className={`relative pt-8 pl-8 md:pl-0 md:pt-0 md:flex md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} md:mb-12 group transition-all duration-500`}>
                     
                     {/* Timeline Node Center */}
                     <div className={`absolute left-[-9px] md:left-1/2 top-10 md:top-1/2 transform md:-translate-x-1/2 md:-translate-y-1/2 flex h-4 w-4 rounded-full ${statusColor} z-10 transition-all ${isLocked ? 'opacity-40' : 'scale-125'}`}></div>
                     
                     {/* Content Card */}
                     <div className={`md:w-[45%] w-full bg-surface-container-low border border-outline-variant/10 rounded-xl p-6 text-left relative overflow-hidden transition-all duration-500 ${isLocked ? 'opacity-40 grayscale pointer-events-none' : isComplete ? 'border-tertiary/30 bg-tertiary/5' : 'border-primary/30 bg-primary/5 hover:-translate-y-1'}`}>
                        {isComplete && <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-tertiary/20 to-transparent flex justify-end p-2"><span className="material-symbols-outlined text-tertiary text-sm">done_all</span></div>}
                        
                        <div className="flex items-center gap-3 mb-3">
                           <span className={`material-symbols-outlined ${isComplete ? 'text-tertiary' : isLocked ? 'text-on-surface-variant' : 'text-primary'}`}>{icon}</span>
                           <h4 className="font-headline font-bold uppercase tracking-widest text-xs">Day {dayObj.day} // {dayObj.type.replace('_',' ')}</h4>
                        </div>
                        
                        <h3 className={`font-headline text-2xl font-black tracking-tight mb-2 ${isComplete ? 'text-white' : 'text-white'}`}>{dayObj.title}</h3>
                        <p className="text-on-surface-variant text-sm mb-6 pb-4 border-b border-outline-variant/10">{dayObj.content}</p>
                        
                        {!isComplete && !isLocked && (
                           <button onClick={() => completeDay(dayObj.day)} className="w-full py-3 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 hover:bg-primary-container active:scale-95 transition-all">
                              Initiate Sequence <span className="material-symbols-outlined text-sm">rocket_launch</span>
                           </button>
                        )}
                        {isComplete && (
                           <button disabled className="w-full py-3 bg-tertiary/10 text-tertiary font-bold text-[10px] uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 cursor-default border border-tertiary/20">
                              MASTERY CONFIRMED <span className="material-symbols-outlined text-sm">verified</span>
                           </button>
                        )}
                     </div>
                  </div>
               )
            })}
         </div>

      </main>
    </div>
  );
}
