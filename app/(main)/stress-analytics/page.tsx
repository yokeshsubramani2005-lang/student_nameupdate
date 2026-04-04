"use client";
import { useState, useEffect } from 'react';
import { getStressHistory } from '../../actions';

export default function StressAnalyticsPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStressHistory().then((data) => {
      setHistory(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center font-body">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-tertiary text-5xl">psychology</span>
          <p className="font-headline font-bold uppercase tracking-widest text-primary text-xs">Compiling Well-being Archives...</p>
        </div>
      </div>
    );
  }

  const latest = history[0];
  const avgStress = history.length > 0 
    ? (history.reduce((acc, h) => acc + h.stress_level, 0) / history.length).toFixed(1)
    : "0";

  return (
    <div className="w-full flex-col font-body animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Section */}
      <div className="mb-12 space-y-4 max-w-2xl">
        <span className="bg-tertiary/10 text-tertiary border border-tertiary/20 px-4 py-1 rounded text-[10px] font-bold uppercase tracking-widest">TACTICAL WELL-BEING INTEL</span>
        <h1 className="font-headline font-black text-4xl md:text-5xl uppercase tracking-tighter text-white">STRATEGIC HUD: STRESS ARCHIVE</h1>
        <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-lg">Neural sensors tracked across multiple sessions to optimize mission performance and mental resilience.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Real-time Status Card */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card rounded-2xl p-8 relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-tertiary/5 rounded-full blur-[80px] group-hover:bg-tertiary/10 transition-all duration-700"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">Current Recovery Status</span>
                  <h2 className="text-3xl font-black font-headline uppercase mt-1 tracking-tight">System Resilience: <span className="text-tertiary">LVL {Math.floor(Number(avgStress) * 8)}</span></h2>
                </div>
                
                <div className="flex gap-4">
                  <div className="px-6 py-3 bg-surface-container-high rounded-xl border border-outline-variant/10">
                    <p className="text-[10px] uppercase font-bold opacity-40">Avg Stress</p>
                    <p className="text-2xl font-black font-headline">{avgStress}/10</p>
                  </div>
                  <div className="px-6 py-3 bg-surface-container-high rounded-xl border border-outline-variant/10 text-center">
                    <p className="text-[10px] uppercase font-bold opacity-40">Sessions</p>
                    <p className="text-2xl font-black font-headline">{history.length}</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 md:max-w-[240px] space-y-4">
                <div className="p-4 bg-tertiary/5 border border-tertiary/20 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-tertiary text-sm">smart_toy</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-tertiary">Mission Suggestion</span>
                  </div>
                  <p className="text-xs italic leading-relaxed text-zinc-300">"{latest?.ai_suggestion || 'No data yet. Complete your first assessment to receive guidance.'}"</p>
                </div>
              </div>
            </div>
          </div>

          {/* History Log */}
          <div className="space-y-4">
            <h3 className="font-headline font-bold text-lg uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">history</span>
              Neural Log Trace
            </h3>
            
            <div className="space-y-3">
              {history.map((h, i) => (
                <div key={h.id} className="p-5 bg-surface-container-low border border-outline-variant/10 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-tertiary/30 transition-all group">
                   <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${h.classification === 'Low' ? 'border-green-500/30 text-green-500 bg-green-500/5' : h.classification === 'Moderate' ? 'border-tertiary/30 text-tertiary bg-tertiary/5' : 'border-primary/30 text-primary bg-primary/5'}`}>
                        <span className="material-symbols-outlined">
                          {h.classification === 'Low' ? 'mood' : h.classification === 'Moderate' ? 'sentiment_neutral' : 'sentiment_very_dissatisfied'}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-wide">{h.classification} STRESS</h4>
                        <p className="text-[10px] opacity-40 uppercase font-bold tracking-widest">{new Date(h.created_at).toLocaleString()}</p>
                      </div>
                   </div>
                   
                   <div className="flex gap-2">
                      <div className="px-3 py-1 bg-surface-container-high rounded text-[10px] font-bold uppercase tracking-widest">MOOD {h.mood}</div>
                      <div className="px-3 py-1 bg-surface-container-high rounded text-[10px] font-bold uppercase tracking-widest">SLEEP {h.sleep_quality}</div>
                      <div className="px-3 py-1 bg-surface-container-high rounded text-[10px] font-bold uppercase tracking-widest">WORK {h.workload}</div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tactical Suggestions Sidebar */}
        <div className="space-y-6">
           <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/10 space-y-6">
              <h3 className="font-headline font-black text-xl uppercase tracking-tighter">Resilience Protocols</h3>
              
              <div className="space-y-4">
                {[
                  { icon: "air", title: "Box Breathing", desc: "4s inhale, 4s hold, 4s exhale, 4s hold. Resets nervous system." },
                  { icon: "schedule", title: "Time Blocking", desc: "Structure study sessions into 50m sprints with 10m breaks." },
                  { icon: "music_note", title: "Lo-fi Focus", desc: "Use 60 BPM instrumentals to induce deep work states." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <span className="material-symbols-outlined text-tertiary group-hover:scale-110 transition-transform">{item.icon}</span>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest mb-1">{item.title}</h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-outline-variant/10">
                <p className="text-[10px] font-bold italic opacity-40 leading-relaxed uppercase">AI Support is active 24/7. Use the dedicated chat module for tactical emotional debriefs.</p>
              </div>
           </div>

           {/* Promotional motivation card */}
           <div className="relative rounded-2xl overflow-hidden min-h-[300px] border border-outline-variant/20">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHo7M9fxckmR0bJ9p5E__1ZWDTkNJ1QRVsbd3PiVdOJVNhQFCril7fBoRxVMIhSZgzyylEo28aGljJ5FfHo5-v6OAunvdoja_s-jxXNS-HjLyAEch8Pb1yQoT4ee2P__xEb_Oj2mZEwpiUPe92EtNC7MbdC4J79CZqq7kuEr2YuWMeuVnUJbvtg0ItEBfRq-xw2Ot4i0JTrSuf8_EXxxC85nf6WJPh52kxttWwu2YkbVCVZIMgrw7-GJNSWBTxuNE6BqZEcYb44TI" 
                alt="Support Vision" 
                className="w-full h-full object-cover opacity-30 grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent p-6 flex flex-col justify-end">
                <span className="text-tertiary text-[10px] font-bold uppercase tracking-[0.3em] mb-2">NEURAL FOCUS ACTIVE</span>
                <p className="font-headline font-black text-2xl uppercase tracking-tighter leading-none mb-2">YOU ARE CAPABLE OF GREATNESS.</p>
                <p className="text-xs text-zinc-400">Tactical debrief complete. Stay focused, Cadet.</p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}
