"use client";
import Link from 'next/link';
import { useState, useRef } from 'react';
import { uploadAsset, getGREFeedback, analyzeSOPDocument } from '../../actions'; // Adjusted import path

export default function HigherStudyPage() {
  const [targets, setTargets] = useState(['MIT', 'Stanford']);
  const [newTarget, setNewTarget] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showGREModal, setShowGREModal] = useState(false);
  const [greStatus, setGreStatus] = useState<"idle" | "loading" | "results">("idle");
  const [greResult, setGreResult] = useState('');

  const [showSOPModal, setShowSOPModal] = useState(false);
  const [sopStatus, setSopStatus] = useState<"idle" | "loading" | "results">("idle");
  const [sopResult, setSopResult] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');

  const [tasks, setTasks] = useState([
    { id: 1, text: "Write 3 draft SOPs focusing on core specializations", deadline: "2026-09-15", status: "in_progress", priority: "high" },
    { id: 2, text: "Complete 1 summer research internship in relevant field", deadline: "2026-08-01", status: "pending", priority: "critical" },
    { id: 3, text: "Secure 2 high-level Letters of Recommendation", deadline: "2026-11-01", status: "pending", priority: "medium" }
  ]);

  const handleAddTarget = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTarget.trim()) {
      setTargets([...targets, newTarget.trim()]);
      setNewTarget('');
      setIsAdding(false);
    }
  };

  const startGREAnalysis = async () => {
    setShowGREModal(true);
    setGreStatus("loading");
    const result = await getGREFeedback(330, 'GRE');
    setGreResult(result);
    setGreStatus("results");
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await uploadAsset(formData);
      if (res.success) {
        setShowSOPModal(true);
        setSopStatus("loading");
        const analysis = await analyzeSOPDocument(file.name, targets);
        setSopResult(analysis);
        setSopStatus("results");
      }
    } catch (err) {
      alert('Upload failed. Connection lost.');
    }
  };

  return (
    <div className="w-full flex-col font-body">
      
      <main className="w-full space-y-8">

        {/* Header HUD */}
        <div className="text-center md:text-left md:flex justify-between items-end mb-12">
          <div>
            <span className="text-tertiary font-bold tracking-[0.2em] uppercase text-[10px] mb-2 block">Advanced Studies Command — AI Powered</span>
            <h2 className="text-4xl md:text-5xl font-headline font-black text-white uppercase tracking-tighter">GLOBAL RECON</h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-lg">Targeting higher academic tiers. AI analyzes your profile and generates personalized GRE strategies and SOP feedback.</p>
          </div>
          <div className="mt-6 md:mt-0 bg-surface-container-low px-6 py-4 rounded-xl border border-tertiary/20 flex gap-6 items-center">
            <div className="text-center">
              <span className="block text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-1">Target Score</span>
              <span className="text-xl font-black text-tertiary">330<span className="text-xs text-zinc-500">/340</span></span>
            </div>
            <div className="w-px h-8 bg-zinc-800"></div>
            <div className="text-center">
              <span className="block text-[10px] uppercase font-bold text-zinc-500 tracking-widest mb-1">Targets Locked</span>
              <span className="text-xl font-black text-white">{targets.length}<span className="text-xs text-zinc-500"> UNIS</span></span>
            </div>
          </div>
        </div>

        {/* Target Selection */}
        <section className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/4/41/Simple_world_map.svg')] bg-center bg-no-repeat opacity-[0.03] invert"></div>
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-32 h-32 rounded-full border-4 border-zinc-800 border-dashed flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
              <div className="absolute inset-2 rounded-full border-2 border-primary/20 bg-primary/10 flex items-center justify-center animate-[spin_30s_reverse_linear_infinite]"></div>
              <span className="material-symbols-outlined text-4xl text-primary animate-pulse" style={{ animationDuration: '3s' }}>public</span>
            </div>
            <div className="flex-1 space-y-4 text-center md:text-left">
              <h3 className="font-headline font-bold text-2xl uppercase tracking-wider text-white">Target Selection Matrix</h3>
              <p className="text-sm text-zinc-400">Lock onto your prioritized institutions. AI will calibrate SOP feedback and GRE strategy based on these targets.</p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start items-center">
                {targets.map((target, idx) => (
                  <span key={idx} className={`${idx === 0 ? 'bg-primary/20 text-primary border-primary/30' : 'bg-tertiary/20 text-tertiary border-tertiary/30'} border px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest flex items-center gap-2`}>
                    <span className="material-symbols-outlined text-[14px]">lock</span> {target} Ops
                  </span>
                ))}
                {!isAdding ? (
                  <button onClick={() => setIsAdding(true)} className="bg-zinc-800 text-zinc-400 border border-zinc-700 border-dashed px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-700 transition-colors">
                    <span className="material-symbols-outlined text-[14px]">add</span> Add Target
                  </button>
                ) : (
                  <form onSubmit={handleAddTarget} className="flex items-center gap-2">
                    <input autoFocus type="text" value={newTarget} onChange={(e) => setNewTarget(e.target.value)} placeholder="Enter University..." className="bg-zinc-900 border border-zinc-700 rounded px-3 py-0.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-tertiary" />
                    <button type="submit" className="text-tertiary hover:text-white transition-colors"><span className="material-symbols-outlined text-sm">check_circle</span></button>
                    <button type="button" onClick={() => setIsAdding(false)} className="text-red-500 hover:text-white transition-colors"><span className="material-symbols-outlined text-sm">cancel</span></button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Missing Protocol Requirements */}
        <section className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/5">
            <span className="material-symbols-outlined text-primary">dynamic_form</span>
            <div>
              <h3 className="font-headline font-bold text-xl uppercase tracking-wider text-white">Missing Protocol Requirements</h3>
              <span className="text-xs text-zinc-400 font-medium">AI has identified gaps in your target admittance matrix.</span>
            </div>
          </div>
          <div className="space-y-4">
            {tasks.map(task => (
              <div key={task.id} className="bg-surface-container-highest rounded-xl p-4 flex items-center justify-between border border-transparent hover:border-outline-variant/10 transition-colors">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setTasks(tasks.map(t => t.id === task.id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t))}
                    className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${task.status === 'completed' ? 'bg-tertiary border-tertiary text-zinc-900' : 'border-zinc-500 hover:border-tertiary'}`}
                  >
                    {task.status === 'completed' && <span className="material-symbols-outlined text-[14px]">check</span>}
                  </button>
                  <div>
                    <span className={`text-sm font-bold block ${task.status === 'completed' ? 'text-zinc-500 line-through' : 'text-white'}`}>{task.text}</span>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] text-primary flex items-center gap-1 font-bold uppercase tracking-widest"><span className="material-symbols-outlined text-[12px]">calendar_clock</span> {task.deadline}</span>
                      {task.status !== 'completed' && (
                        <span className={`text-[9px] px-2 py-0.5 rounded uppercase font-black tracking-widest ${task.priority === 'critical' ? 'bg-red-500/20 text-red-500' : task.priority === 'high' ? 'bg-orange-500/20 text-orange-500' : 'bg-primary/20 text-primary'}`}>
                          {task.priority} INTEL
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Action Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-container-high rounded-xl p-6 border border-zinc-800 hover:border-red-500/50 transition-colors">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-4 text-red-500">
              <span className="material-symbols-outlined">description</span>
            </div>
            <h4 className="font-headline font-bold text-lg mb-2 text-white">GRE Tactical Simulator</h4>
            <p className="text-xs text-zinc-400 mb-6">Gemini AI generates a personalized GRE strategy based on your department, semester, and CGPA.</p>
            <button onClick={startGREAnalysis} className="w-full py-3 bg-red-600/20 text-red-400 hover:bg-red-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-all rounded active:scale-95">Initiate AI Simulation</button>
          </div>

          <div className="bg-surface-container-high rounded-xl p-6 border border-zinc-800 hover:border-tertiary/50 transition-colors flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-tertiary/10 rounded-lg flex items-center justify-center mb-4 text-tertiary">
                <span className="material-symbols-outlined">edit_document</span>
              </div>
              <h4 className="font-headline font-bold text-lg mb-2 text-white">Statement of Protocol — AI Review</h4>
              <p className="text-xs text-zinc-400 mb-6">Upload your SOP PDF. Gemini AI will analyze it against your target universities and profile.</p>
            </div>
            <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileUpload} accept="application/pdf,.doc,.docx" />
            <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 bg-tertiary/20 text-tertiary hover:bg-tertiary text-xs font-bold uppercase tracking-widest hover:text-zinc-900 transition-all rounded active:scale-95 flex items-center justify-center gap-2">
              Upload & Analyze <span className="material-symbols-outlined text-sm">upload</span>
            </button>
          </div>
        </div>
      </main>

      {/* GRE Modal */}
      {showGREModal && (
        <div className="fixed inset-0 z-[100] bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-high border border-outline-variant/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
            <button onClick={() => { setShowGREModal(false); setGreStatus("idle"); }} className="absolute top-4 right-4 text-zinc-500 hover:text-white">
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="p-6 md:p-8">
              <h2 className="font-headline font-black text-2xl uppercase tracking-tighter text-white mb-2 flex items-center gap-3">
                <span className="material-symbols-outlined text-red-500">rocket_launch</span>
                GRE Tactical Cockpit
              </h2>
              {greStatus === 'loading' ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-6">
                  <div className="w-16 h-16 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin"></div>
                  <p className="text-red-500 font-bold uppercase tracking-widest text-xs">Gemini analyzing your profile...</p>
                </div>
              ) : (
                <div className="mt-6 bg-surface-container-low p-6 rounded-xl border border-red-500/20 text-left max-h-96 overflow-y-auto">
                  <h3 className="text-red-500 font-headline font-bold uppercase tracking-widest mb-4 text-sm">⚡ PERSONALIZED STRATEGY</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">{greResult}</p>
                  <button onClick={() => setShowGREModal(false)} className="w-full mt-6 py-3 bg-red-600 text-white rounded font-bold uppercase text-[10px] tracking-widest active:scale-95">
                    Acknowledge & Sync Directives
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SOP Modal */}
      {showSOPModal && (
        <div className="fixed inset-0 z-[100] bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-high border border-outline-variant/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
            <button onClick={() => { setShowSOPModal(false); setSopStatus("idle"); }} className="absolute top-4 right-4 text-zinc-500 hover:text-white">
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="p-6 md:p-8">
              <h2 className="font-headline font-black text-2xl uppercase tracking-tighter text-white mb-2 flex items-center gap-3">
                <span className="material-symbols-outlined text-tertiary">document_scanner</span>
                SOP Analysis Network
              </h2>
              {sopStatus === 'loading' ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-6">
                  <div className="w-16 h-16 border-4 border-tertiary/20 border-t-tertiary rounded-full animate-spin"></div>
                  <p className="text-tertiary font-bold uppercase tracking-widest text-xs">Gemini scanning: {uploadedFileName}</p>
                </div>
              ) : (
                <div className="mt-6 bg-surface-container-low p-6 rounded-xl border border-tertiary/20 text-left max-h-96 overflow-y-auto">
                  <h3 className="text-tertiary font-headline font-bold uppercase tracking-widest mb-4 text-sm">⚡ AI SOP FEEDBACK</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">{sopResult}</p>
                  <button onClick={() => setShowSOPModal(false)} className="w-full mt-6 py-3 bg-tertiary text-zinc-900 rounded font-bold uppercase text-[10px] tracking-widest active:scale-95">
                    Apply Structural Fixes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
