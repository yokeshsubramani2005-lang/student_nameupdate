"use client";
import { useState, useEffect } from 'react';
import { saveStressAssessment } from '../app/actions';

export default function StressAssessmentModal() {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState(1); // 1: Form, 2: Result
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ classification: string, aiSuggestion: string } | null>(null);

  const [formData, setFormData] = useState({
    mood: 5,
    stress_level: 5,
    workload: 5,
    sleep_quality: 5
  });

  const INTERVAL_MS = 30 * 60 * 1000; // 30 minutes

  useEffect(() => {
    const checkAssessment = () => {
      const lastTime = localStorage.getItem('last_stress_assessment');
      const now = Date.now();

      if (!lastTime || now - parseInt(lastTime) >= INTERVAL_MS) {
        setIsVisible(true);
      }
    };

    // Initial check
    checkAssessment();

    // Periodic check every minute
    const interval = setInterval(checkAssessment, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    const res = await saveStressAssessment(formData);
    if (!res.error) {
      setResult({ classification: res.classification!, aiSuggestion: res.aiSuggestion! });
      setStep(2);
      localStorage.setItem('last_stress_assessment', Date.now().toString());
    }
    setLoading(false);
  };

  const close = () => {
    setIsVisible(false);
    setStep(1);
    setResult(null);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-surface-container-low border border-outline-variant/20 rounded-2xl shadow-2xl overflow-hidden relative">
        {/* Header Decor */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-tertiary to-secondary opacity-30"></div>
        
        <div className="p-8">
          {step === 1 ? (
            <div className="space-y-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center text-tertiary mx-auto mb-4">
                  <span className="material-symbols-outlined">psychology</span>
                </div>
                <h2 className="font-headline font-black text-2xl uppercase tracking-widest text-white">Neural Well-being Check</h2>
                <p className="text-on-surface-variant text-sm mt-2">Take 30 seconds to sync your mission status.</p>
              </div>

              <div className="space-y-6">
                {[
                  { label: "Mood", key: "mood", icon: "mood" },
                  { label: "Stress Level", key: "stress_level", icon: "stress_management" },
                  { label: "Workload feeling", key: "workload", icon: "work" },
                  { label: "Sleep Quality", key: "sleep_quality", icon: "bedtime" }
                ].map((item) => (
                  <div key={item.key} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest opacity-50">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">{item.icon}</span>
                        {item.label}
                      </div>
                      <span>{formData[item.key as keyof typeof formData]}/10</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="10" 
                      value={formData[item.key as keyof typeof formData]}
                      onChange={(e) => setFormData({...formData, [item.key]: parseInt(e.target.value)})}
                      className="w-full accent-primary h-1.5 bg-surface-container-highest rounded-full appearance-none cursor-pointer"
                    />
                  </div>
                ))}
              </div>

              <button 
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-4 bg-primary text-on-primary font-headline font-bold text-xs uppercase tracking-[0.2em] rounded-xl hover:shadow-[0_0_20px_rgba(255,84,78,0.3)] active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {loading ? "Processing..." : "Transmit Mission Stats"}
              </button>
            </div>
          ) : (
            <div className="text-center py-4 space-y-6 animate-in fade-in zoom-in duration-300">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-surface-container-high border border-outline-variant/10 mb-2">
                <span className={`w-2 h-2 rounded-full ${result?.classification === 'Low' ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : result?.classification === 'Moderate' ? 'bg-tertiary shadow-[0_0_8px_#e9c400]' : 'bg-primary shadow-[0_0_8px_#ff544e]'}`}></span>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Status: {result?.classification} STRESS</span>
              </div>
              
              <h3 className="font-headline font-black text-3xl uppercase tracking-tighter text-white">AI Suggestion</h3>
              <p className="text-on-surface-variant text-lg font-medium italic leading-relaxed">
                "{result?.aiSuggestion}"
              </p>

              <div className="pt-6 flex flex-col gap-3">
                <button 
                  onClick={close}
                  className="w-full py-3 bg-surface-container-high border border-outline-variant/10 text-white font-headline font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-surface-container-highest transition-colors"
                >
                  Return to Mission
                </button>
                <p className="text-[10px] opacity-40 uppercase font-bold tracking-[0.2em]">Next check in 30 minutes</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
