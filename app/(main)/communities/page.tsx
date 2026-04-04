"use client";
import Link from 'next/link';
import { initiateSquad, getSquads, generateSquadMission } from '../../actions'; // Adjusted import path
import { useState, useEffect } from 'react';
export default function CommunitiesPage() {
  const [squads, setSquads] = useState<any[]>([]);
  const [missionResults, setMissionResults] = useState<Record<string, string>>({});
  const [missionLoading, setMissionLoading] = useState<Record<string, boolean>>({});

  useEffect(() => {
    getSquads().then(setSquads);
  }, []);

  const handleInitiate = async () => {
    await initiateSquad();
    getSquads().then(setSquads);
  };

  const handleGenerateMission = async (squad: any) => {
    if (missionLoading[squad.id] || missionResults[squad.id]) return;
    setMissionLoading(prev => ({ ...prev, [squad.id]: true }));
    const result = await generateSquadMission(squad.name);
    setMissionResults(prev => ({ ...prev, [squad.id]: result }));
    setMissionLoading(prev => ({ ...prev, [squad.id]: false }));
  };

  return (
    <div className="w-full flex-col font-body">

      <main className="w-full space-y-12">

        {/* Squad Discovery */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter uppercase text-on-surface">SQUAD DISCOVERY</h2>
              <p className="font-body text-on-surface-variant max-w-md mt-2 opacity-80">Assemble your tactical team. Each squad gets an AI-generated mission briefing.</p>
            </div>
            <div className="relative w-full md:w-96 group">
              <input className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-tertiary transition-all placeholder:text-on-surface-variant/50" placeholder="Find your tactical team..." type="text" />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-tertiary">search</span>
            </div>
          </div>
        </section>

        {/* Squads + Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Joined Squads */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-tertiary">verified_user</span>
              <h3 className="font-headline text-2xl font-bold uppercase tracking-tight">JOINED SQUADS</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {squads.length === 0 && <p className="text-on-surface-variant col-span-2">No squads initiated yet.</p>}
              {squads.map(s => (
                <div key={s.id} className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/10 hover:border-red-500/50 transition-all">
                  <div className="p-6 space-y-4">
                    <div>
                      <h4 className="font-headline text-xl font-bold">{s.name}</h4>
                      <p className="text-on-surface-variant text-sm mt-1">{s.mission}</p>
                    </div>

                    {/* AI Mission Result */}
                    {missionResults[s.id] && (
                      <div className="bg-zinc-950/60 border border-tertiary/20 rounded-lg p-4 text-xs text-zinc-400 leading-relaxed whitespace-pre-wrap max-h-36 overflow-y-auto">
                        <span className="text-tertiary font-bold uppercase tracking-widest text-[10px] block mb-2">⚡ AI MISSION BRIEF</span>
                        {missionResults[s.id]}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <Link href={`/communities/${s.id}`} className="text-[10px] uppercase font-bold tracking-widest text-primary-container hover:text-red-400 transition-colors">ENTER SQUAD →</Link>
                      <button
                        onClick={() => handleGenerateMission(s)}
                        disabled={missionLoading[s.id]}
                        className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-headline text-xs font-bold tracking-widest uppercase active:scale-95 transition-all hover:opacity-80 disabled:opacity-50"
                      >
                        {missionLoading[s.id] ? (
                          <span className="flex items-center gap-2"><span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block"></span>SCANNING...</span>
                        ) : missionResults[s.id] ? 'MISSION BRIEFED' : 'AI MISSION'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Create New Squad */}
              <div onClick={handleInitiate} className="md:col-span-2 border-2 border-dashed border-outline-variant/30 rounded-xl flex flex-col items-center justify-center p-8 text-center space-y-4 hover:border-red-500/50 hover:bg-red-500/5 transition-all cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl text-red-500">group_add</span>
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold tracking-tight uppercase">INITIATE NEW SQUAD</h4>
                  <p className="text-on-surface-variant text-sm max-w-xs">Establish a new tactical academic unit. AI will generate the mission briefing.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-tertiary">trophy</span>
              <h3 className="font-headline text-2xl font-bold uppercase tracking-tight">LEADERBOARD</h3>
            </div>
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
              <div className="space-y-6">
                {[
                  { name: 'CADET STARK', rank: 'LEGENDARY', xp: '1,200 XP', pos: '1st', borderColor: 'border-tertiary' },
                  { name: 'CADET PARKER', rank: 'ELITE STATUS', xp: '980 XP', pos: '2nd', borderColor: 'border-zinc-700' },
                  { name: 'CADET ROMANOFF', rank: 'ELITE STATUS', xp: '850 XP', pos: '3rd', borderColor: 'border-zinc-700' },
                ].map((r, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className={`w-12 h-12 rounded-full border-2 ${r.borderColor} bg-surface-container-high flex items-center justify-center`}>
                          <span className="font-headline font-black text-xs">{r.name.split(' ')[1][0]}</span>
                        </div>
                        <span className="absolute -bottom-1 -right-1 bg-zinc-700 text-white text-[8px] font-black px-1.5 rounded-full">{r.pos}</span>
                      </div>
                      <div>
                        <p className="font-headline font-bold text-sm tracking-tight">{r.name}</p>
                        <p className="font-body text-[10px] text-tertiary font-bold tracking-widest">{r.rank}</p>
                      </div>
                    </div>
                    <p className="font-headline font-bold text-red-500">{r.xp}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Squad Synergy */}
            <div className="bg-gradient-to-br from-red-600/20 to-surface-container-high rounded-xl p-6 border border-primary/10">
              <h4 className="font-headline font-bold text-sm uppercase tracking-widest text-primary mb-4">SQUAD SYNERGY</h4>
              <p className="text-xs text-on-surface-variant mb-4">Use the Hero Core AI chat to plan squad study strategies, test prep goals, or get department-specific group tasks.</p>
              <div className="h-3 w-full bg-secondary-container rounded-full overflow-hidden">
                <div className="h-full w-[72%] bg-tertiary shadow-[0_0_10px_rgba(233,196,0,0.5)]"></div>
              </div>
              <p className="text-[10px] text-tertiary font-bold mt-2">72% — Squad Mission Active</p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
