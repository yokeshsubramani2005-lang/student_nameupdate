"use client";
import Link from 'next/link';
import { use, useState, useEffect } from 'react';
import { getSprint, advanceSprintDay, getSprintDayHint } from '../../../actions';

export default function SprintDashboard({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [sprint, setSprint] = useState<any>(null);
  const [hints, setHints] = useState<Record<number, string>>({});
  const [hintLoading, setHintLoading] = useState<Record<number, boolean>>({});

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

  const loadHint = async (topic: string, dayNum: number) => {
    if (hintLoading[dayNum] || hints[dayNum]) return;
    setHintLoading(prev => ({ ...prev, [dayNum]: true }));
    const hint = await getSprintDayHint(topic, dayNum);
    setHints(prev => ({ ...prev, [dayNum]: hint }));
    setHintLoading(prev => ({ ...prev, [dayNum]: false }));
  };

  if (!sprint) {
    return (
      <div className="w-full flex-col flex items-center justify-center font-body min-h-[60vh]">
        <div className="animate-pulse flex flex-col items-center">
          <span className="material-symbols-outlined text-red-500 text-5xl mb-4">memory</span>
          <p className="font-headline font-bold uppercase tracking-widest text-primary text-sm">Compiling Remediation Protocols...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex-col font-body">
      {/* Navbar */}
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
          <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-lg mx-auto">Neural sensors detected repeated structural failures. This AI-powered protocol rebuilds concept mastery across 72 hours.</p>
        </div>

        {/* Sprint Sequence UI */}
        <div className="w-full max-w-xl mx-auto relative border-l-2 border-outline-variant/20 ml-4 md:ml-0 md:border-l-0 md:flex md:flex-col md:space-y-0 relative before:hidden md:before:block md:before:absolute md:before:w-0.5 md:before:h-[90%] md:before:bg-outline-variant/20 md:before:left-1/2 md:before:-translate-x-1/2 md:before:top-10">
          {sprint.days.map((dayObj: any, index: number) => {
            const previousDayComplete = index === 0 ? true : sprint.days[index - 1].completed;
            const isLocked = !previousDayComplete;
            const isComplete = dayObj.completed;
            const statusColor = isComplete ? 'bg-tertiary shadow-[0_0_15px_#e9c400]' : (isLocked ? 'bg-surface-container-high' : 'bg-primary shadow-[0_0_15px_#ff544e]');

            let icon = 'lock';
            if (isComplete) icon = 'check_circle';
            else if (!isLocked && dayObj.type === 'video') icon = 'play_circle';
            else if (!isLocked && dayObj.type === 'problem_set') icon = 'psychology';
            else if (!isLocked && dayObj.type === 'mini_test') icon = 'keyboard_command_key';

            return (
              <div key={dayObj.day} className={`relative pt-8 pl-8 md:pl-0 md:pt-0 md:flex md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} md:mb-12 group transition-all duration-500`}>
                <div className={`absolute left-[-9px] md:left-1/2 top-10 md:top-1/2 transform md:-translate-x-1/2 md:-translate-y-1/2 flex h-4 w-4 rounded-full ${statusColor} z-10 transition-all ${isLocked ? 'opacity-40' : 'scale-125'}`}></div>

                <div className={`md:w-[45%] w-full bg-surface-container-low border border-outline-variant/10 rounded-xl p-6 text-left relative overflow-hidden transition-all duration-500 ${isLocked ? 'opacity-40 grayscale pointer-events-none' : isComplete ? 'border-tertiary/30 bg-tertiary/5' : 'border-primary/30 bg-primary/5 hover:-translate-y-1'}`}>
                  {isComplete && (
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-tertiary/20 to-transparent flex justify-end p-2">
                      <span className="material-symbols-outlined text-tertiary text-sm">done_all</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`material-symbols-outlined ${isComplete ? 'text-tertiary' : isLocked ? 'text-on-surface-variant' : 'text-primary'}`}>{icon}</span>
                    <h4 className="font-headline font-bold uppercase tracking-widest text-xs">Day {dayObj.day} // {String(dayObj.type || 'module').replace('_', ' ')}</h4>
                  </div>
                  <h3 className="font-headline text-2xl font-black tracking-tight mb-2 text-white">{dayObj.title}</h3>
                  <p className="text-on-surface-variant text-sm mb-4 pb-4 border-b border-outline-variant/10">{dayObj.content}</p>

                  {/* AI Hint Section */}
                  {!isLocked && (
                    <div className="mb-4">
                      {hints[dayObj.day] ? (
                        <div className="bg-zinc-950/60 border border-tertiary/20 rounded-lg p-3 text-xs text-zinc-300 leading-relaxed text-left">
                          <span className="text-tertiary font-bold uppercase tracking-widest text-[10px] block mb-2">⚡ GEMINI AI HINT — DAY {dayObj.day}</span>
                          {hints[dayObj.day]}
                        </div>
                      ) : (
                        <button
                          onClick={() => loadHint(sprint.topic, dayObj.day)}
                          disabled={hintLoading[dayObj.day]}
                          className="w-full py-2 bg-tertiary/10 border border-tertiary/20 text-tertiary rounded-lg font-headline text-[10px] font-bold uppercase tracking-widest hover:bg-tertiary/20 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          {hintLoading[dayObj.day] ? (
                            <><span className="w-3 h-3 border-2 border-tertiary/30 border-t-tertiary rounded-full animate-spin"></span> Gemini Thinking...</>
                          ) : (
                            <><span className="material-symbols-outlined text-sm">psychology</span> Get AI Hint</>
                          )}
                        </button>
                      )}
                    </div>
                  )}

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
            );
          })}
        </div>
      </main>
    </div>
  );
}
