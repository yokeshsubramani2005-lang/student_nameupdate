"use client";
import Link from 'next/link';
import { useState } from 'react';
import { generateStudyPlan } from '../../actions'; // Adjusted import path

const SUBJECTS = ['ADVANCED THERMODYNAMICS', 'QUANTUM MECHANICS', 'FLUID DYNAMICS', 'BIOPHYSICS', 'CALCULUS IV'];

export default function SchedulePage() {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);
  const [examDate, setExamDate] = useState('MAY 15, 2026');
  const [studyPlan, setStudyPlan] = useState('');
  const [planLoading, setPlanLoading] = useState(false);

  const handleGeneratePlan = async () => {
    setPlanLoading(true);
    const plan = await generateStudyPlan(selectedSubject, examDate);
    setStudyPlan(plan);
    setPlanLoading(false);
  };

  return (
    <div className="w-full flex-col font-body">

      <main className="w-full space-y-8">

        {/* Tactical HUD Selection */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-primary">Mission Target</span>
              <span className="material-symbols-outlined text-tertiary">target</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="block text-[10px] text-zinc-500 uppercase mb-1">Subject</label>
                <select
                  value={selectedSubject}
                  onChange={e => setSelectedSubject(e.target.value)}
                  className="w-full bg-surface-container-highest border-none rounded-lg font-headline font-bold text-lg focus:ring-2 focus:ring-tertiary transition-all cursor-pointer py-3 text-on-surface"
                >
                  {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-[10px] text-zinc-500 uppercase mb-1">Exam Date</label>
                <input
                  type="text"
                  value={examDate}
                  onChange={e => setExamDate(e.target.value)}
                  className="w-full bg-surface-container-highest rounded-lg font-headline font-bold text-lg py-3 px-4 text-on-surface border-none focus:ring-2 focus:ring-tertiary"
                />
              </div>
            </div>
          </div>

          {/* Exam Confidence Radar */}
          <div className="bg-surface-container-low p-6 rounded-xl relative overflow-hidden flex items-center">
            <div className="flex gap-8 items-center w-full">
              <div className="relative w-32 h-32 flex-shrink-0">
                <svg className="w-full h-full -rotate-90">
                  <circle className="text-secondary-container" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-tertiary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="54.6" strokeWidth="8"></circle>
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
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Subject</span>
                  <span className="text-primary font-headline font-bold text-xs truncate ml-2">{selectedSubject.split(' ')[0]}</span>
                </div>
                <div className="flex justify-between items-center bg-surface-container-high px-3 py-2 rounded-lg">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Exam Target</span>
                  <span className="text-tertiary font-headline font-bold">{examDate}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Study Deployment */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3 px-2">
              <span className="material-symbols-outlined text-primary">deployed_code</span>
              <h2 className="text-xl font-headline font-black uppercase tracking-tight">AI Study Deployment</h2>
            </div>

            {/* Generate Plan */}
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
              <p className="text-sm text-on-surface-variant mb-4">Gemini AI will generate a 7-day tactical study plan for <strong className="text-on-surface">{selectedSubject}</strong> tailored to your department and CGPA.</p>
              <button
                onClick={handleGeneratePlan}
                disabled={planLoading}
                className="w-full py-3 kinetic-gradient text-on-primary-container font-bold text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-60"
              >
                {planLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Gemini Generating Plan...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">bolt</span>
                    Generate AI Study Plan
                  </>
                )}
              </button>
            </div>

            {/* AI Generated Plan Result */}
            {studyPlan && (
              <div className="bg-zinc-950/60 rounded-xl p-6 border border-primary-container/20 space-y-3">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-primary-container text-sm">smart_toy</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-primary-container">AI GENERATED PLAN — {selectedSubject}</span>
                </div>
                <pre className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap font-sans">{studyPlan}</pre>
              </div>
            )}

            {/* Default schedule when no AI plan generated */}
            {!studyPlan && (
              <div className="space-y-4">
                {[
                  { day: 'Mon', num: '06', phase: 'Phase 1: Foundation Sweep', tasks: ['Concept Deep-Dive', 'Problem Set (x15)'], active: true },
                  { day: 'Tue', num: '07', phase: 'Phase 2: Complex Synthesis', tasks: ['Masterclass Video', 'Problem Sets'], active: false },
                  { day: 'Wed', num: '08', phase: 'Awaiting AI Deployment', tasks: [], active: false, locked: true }
                ].map((d, i) => (
                  <div key={i} className={`bg-surface-container-low rounded-xl p-1 overflow-hidden transition-all ${!d.locked && 'hover:bg-surface-container'} ${d.locked ? 'opacity-60' : ''}`}>
                    <div className="flex">
                      <div className="w-20 bg-secondary-container flex flex-col items-center justify-center py-4">
                        <span className={`text-xs font-bold uppercase ${d.active ? 'text-secondary' : 'text-zinc-500'}`}>{d.day}</span>
                        <span className={`text-2xl font-headline font-black ${d.active ? '' : 'text-zinc-500'}`}>{d.num}</span>
                      </div>
                      <div className="flex-1 p-4 space-y-3">
                        <h3 className={`text-sm font-bold uppercase tracking-wide ${d.active ? '' : 'text-zinc-400'}`}>{d.phase}</h3>
                        {d.tasks.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {d.tasks.map((task, j) => (
                              <div key={j} className="bg-surface-container-highest p-3 rounded-lg flex items-center gap-3">
                                <span className="material-symbols-outlined text-zinc-500 text-sm">menu_book</span>
                                <span className="text-xs text-zinc-400">{selectedSubject.split(' ')[0]} — {task}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {d.locked && <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-zinc-600">Click Generate Plan to Deploy →</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Remediation Sprint */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 px-2">
              <span className="material-symbols-outlined text-primary-container">bolt</span>
              <h2 className="text-xl font-headline font-black uppercase tracking-tight">Remediation Sprint</h2>
            </div>
            <div className="bg-surface-container-low rounded-2xl overflow-hidden shadow-2xl relative">
              <div className="h-2 hero-gradient w-full"></div>
              <div className="p-6 space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-primary-container uppercase tracking-widest">Weak Topic Detected</span>
                  <h3 className="text-2xl font-headline font-black italic">{selectedSubject}</h3>
                </div>
                <p className="text-xs text-zinc-400">Use the Hero Core AI chatbot (bottom right) to ask for a targeted sprint plan on any sub-topic within {selectedSubject}.</p>
                <div className="p-4 bg-zinc-950/40 rounded-xl border border-zinc-800/30 text-xs text-zinc-400">
                  💡 Try asking: "Give me a 3-day sprint plan for {selectedSubject.split(' ')[0]}"
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
