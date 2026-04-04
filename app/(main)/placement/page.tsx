"use client";
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { 
  analyzeCompany, 
  getGREFeedback, 
  startMockInterview, 
  analyzeMockInterview, 
  getInterviewHistory 
} from '../../actions';
const companies = [
  { key: 'STARK', name: 'STARK INDUSTRIES', role: 'Advanced R&D Operative', score: 98, span: 'md:col-span-2', size: 'text-4xl' },
  { key: 'PYM', name: 'PYM TECH', role: 'Quantum Dev Intern', score: 84, span: '', size: 'text-xl' },
  { key: 'OSCORP', name: 'OSCORP CORP', role: 'Bio-Genetics Internship', score: 72, span: '', size: 'text-xl' },
  { key: 'BAXTER', name: 'BAXTER HUB', role: 'Structural Defense Lab', score: 91, span: '', size: 'text-xl' },
  { key: 'WAKANDA', name: 'WAKANDA DESIGN', role: 'Vibranium Logistics', score: 95, span: '', size: 'text-xl' },
];

const MOCK_ROLES = [
  'Software Developer',
  'Core Engineer',
  'Data Analyst',
  'Management'
]

export default function PlacementPage() {
  // Existing state
  const [applied, setApplied] = useState<Record<string, boolean>>({});
  const [analysisResult, setAnalysisResult] = useState<Record<string, string>>({});
  const [analyzing, setAnalyzing] = useState<Record<string, boolean>>({});

  // GRE State
  const [showGREModal, setShowGREModal] = useState(false);
  const [greStatus, setGreStatus] = useState<"idle" | "loading" | "results">("idle");
  const [greResult, setGreResult] = useState('');

  // ─── MOCK INTERVIEW STATE ──────────────────────────────────────────────
  const [history, setHistory] = useState<any[]>([]);
  const [interviewRole, setInterviewRole] = useState(MOCK_ROLES[0]);
  
  const [intState, setIntState] = useState<'idle' | 'starting' | 'active' | 'analyzing' | 'completed'>('idle');
  const [activeInterviewId, setActiveInterviewId] = useState('');
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [finalResult, setFinalResult] = useState<any>(null);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    const data = await getInterviewHistory()
    setHistory(data)
  }

  // Fallback for TS since webkitSpeechRecognition is non-standard
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setCurrentAnswer(prev => prev + ' ' + finalTranscript.trim());
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start();
        setIsRecording(true);
      } else {
        alert("Speech recognition is not supported in this browser.");
      }
    }
  };

  const handleAnalyze = async (company: typeof companies[0]) => {
    if (analyzing[company.key] || analysisResult[company.key]) return;
    setAnalyzing(prev => ({ ...prev, [company.key]: true }));
    const result = await analyzeCompany(company.name, company.role);
    setAnalysisResult(prev => ({ ...prev, [company.key]: result }));
    setAnalyzing(prev => ({ ...prev, [company.key]: false }));
  };

  const startGREAnalysis = async () => {
    setShowGREModal(true);
    setGreStatus("loading");
    const result = await getGREFeedback(330, 'GRE');
    setGreResult(result);
    setGreStatus("results");
  };

  const startInterview = async () => {
    setIntState('starting')
    const res = await startMockInterview(interviewRole)
    if (res.error) {
      alert(res.error)
      setIntState('idle')
      return
    }
    setActiveInterviewId(res.interview.id)
    setQuestions(res.interview.questions_data)
    setCurrentQIndex(0)
    setCurrentAnswer('')
    setIntState('active')
  }

  const handleNextQuestion = async () => {
    // Save current answer locally
    const newQuestions = [...questions]
    newQuestions[currentQIndex].answer = currentAnswer.trim()
    setQuestions(newQuestions)

    if (isRecording) toggleRecording()

    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1)
      setCurrentAnswer(newQuestions[currentQIndex + 1].answer || '')
    } else {
      // Finish interview
      setIntState('analyzing')
      const res = await analyzeMockInterview(activeInterviewId, newQuestions)
      if (res.error) {
        alert(res.error)
        setIntState('idle')
        return
      }
      setFinalResult(res.interview)
      setIntState('completed')
      loadHistory()
    }
  }

  return (
    <div className="w-full flex-col font-body">

      <main className="w-full space-y-12">

        {/* ─── NEW: MOCK INTERVIEW SIMULATION ────────────────────────────── */}
        <section className="space-y-6 bg-surface-container-low p-6 rounded-2xl border border-blue-500/20">
          <div className="flex justify-between items-end border-l-4 border-blue-500 pl-4 mb-6">
            <div>
              <h2 className="font-headline text-2xl font-bold tracking-tight text-white">MOCK INTERVIEW SIMULATOR</h2>
              <p className="text-sm text-zinc-400 mt-1">Train with Gemini AI. Real-time feedback on Tech, HR & Core skills.</p>
            </div>
            <span className="material-symbols-outlined text-4xl text-blue-500 hidden md:block">headset_mic</span>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 block">Select Target Role</label>
              <div className="grid grid-cols-2 gap-3">
                {MOCK_ROLES.map(role => (
                  <button
                    key={role}
                    onClick={() => setInterviewRole(role)}
                    className={`py-3 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap ${
                      interviewRole === role 
                        ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                        : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
              <button
                onClick={startInterview}
                disabled={intState === 'starting'}
                className="w-full mt-4 py-4 hero-gradient rounded-xl font-bold uppercase tracking-widest active:scale-[0.98] flex items-center justify-center gap-2"
              >
                {intState === 'starting' ? (
                  <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> GENERATING MISSION...</>
                ) : (
                  <><span className="material-symbols-outlined text-lg">play_arrow</span> DEPLOY SIMULATION</>
                )}
              </button>
            </div>

            {/* History Tracker */}
            <div className="flex-1 bg-zinc-950 p-5 rounded-xl border border-zinc-900 max-h-56 overflow-y-auto">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-4 sticky top-0 bg-zinc-950 pb-2">Recent Combat Logs</h3>
              {history.length === 0 ? (
                <p className="text-sm text-zinc-600 italic">No simulations completed.</p>
              ) : (
                <div className="space-y-3">
                  {history.map(item => (
                    <div key={item.id} className="flex justify-between items-center p-3 bg-zinc-900 rounded-lg">
                      <div>
                        <p className="text-sm font-bold text-white">{item.role}</p>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{new Date(item.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className={`px-3 py-1 rounded font-black text-xs ${
                        item.final_score && item.final_score >= 80 ? 'bg-emerald-500/20 text-emerald-400' : 
                        item.final_score && item.final_score >= 60 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {item.final_score || 'N/A'}/100
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>


        {/* AI Target Scouting (Original) */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="font-headline text-2xl font-bold tracking-tight border-l-4 border-primary-container pl-4">AI TARGET SCOUTING</h2>
            <span className="font-label text-xs tracking-widest text-tertiary uppercase">Gemini Analysis Active</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {companies.map(company => (
              <div key={company.key} className={`${company.span} group relative overflow-hidden rounded-xl bg-surface-container-low border border-outline-variant/10 p-6 transition-all hover:scale-[1.01]`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <span className="text-primary-container text-[10px] font-black tracking-widest uppercase">
                      {company.score >= 90 ? 'High Priority' : company.score >= 80 ? 'Recommended' : 'Available'}
                    </span>
                    <h3 className={`font-headline ${company.size} font-black`}>{company.name}</h3>
                    <p className="text-on-surface-variant text-sm">{company.role}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-3xl font-headline font-black text-tertiary">{company.score}%</span>
                    <span className="text-[10px] font-label uppercase tracking-widest opacity-60">Compatibility</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-secondary-container rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-tertiary" style={{ width: `${company.score}%` }}></div>
                </div>

                {/* AI Analysis Result */}
                {analysisResult[company.key] && (
                  <div className="mb-4 bg-zinc-950/60 border border-primary-container/20 rounded-lg p-4 text-xs text-on-surface-variant leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
                    <span className="text-primary-container font-bold uppercase tracking-widest text-[10px] block mb-2">⚡ AI INTEL REPORT</span>
                    {analysisResult[company.key]}
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setApplied(prev => ({ ...prev, [company.key]: true }))}
                    className={`hero-gradient px-6 py-2 rounded-lg font-headline font-bold text-xs text-on-primary-container uppercase tracking-wider transition-all ${applied[company.key] ? 'opacity-50' : 'active:scale-95'}`}
                  >
                    {applied[company.key] ? 'MISSION LOCKED' : 'Apply Mission'}
                  </button>
                  <button
                    onClick={() => handleAnalyze(company)}
                    disabled={analyzing[company.key]}
                    className="bg-surface-container-highest px-6 py-2 rounded-lg font-headline font-bold text-xs text-on-surface uppercase tracking-wider border border-outline-variant/10 hover:bg-primary-container/10 transition-colors disabled:opacity-50"
                  >
                    {analyzing[company.key] ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3 h-3 border-2 border-primary-container border-t-transparent rounded-full animate-spin inline-block"></span>
                        SCANNING...
                      </span>
                    ) : analysisResult[company.key] ? 'INTEL ACQUIRED' : 'AI Analyze'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GRE Tactical Simulator */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-surface-container-high rounded-xl p-6 border border-zinc-800 hover:border-red-500/50 transition-colors">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-4 text-red-500">
              <span className="material-symbols-outlined">description</span>
            </div>
            <h4 className="font-headline font-bold text-lg mb-2 text-white">GRE Tactical Simulator</h4>
            <button onClick={startGREAnalysis} className="w-full py-3 bg-red-600/20 text-red-400 hover:bg-red-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-all rounded active:scale-95 mt-4">
              Initiate AI Analysis
            </button>
          </div>
        </section>
      </main>

      {/* ─── ACTIVE INTERVIEW MODAL ─────────────────────────────────────── */}
      {(intState === 'active' || intState === 'analyzing' || intState === 'completed') && (
        <div className="fixed inset-0 z-[100] bg-zinc-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-surface-container-high border border-outline-variant/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            
            {/* IN PROGRESS */}
            {intState === 'active' && questions.length > 0 && (
              <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-4">
                  <div>
                    <span className="text-blue-500 text-[10px] font-black uppercase tracking-widest bg-blue-500/10 px-2 py-1 rounded">
                      Question {currentQIndex + 1} of {questions.length} / {questions[currentQIndex]?.category}
                    </span>
                    <h2 className="text-white font-headline font-bold text-xl mt-3 flex items-center gap-3">
                      <span className="material-symbols-outlined text-blue-500 animate-pulse">mic</span>
                      Recording Active
                    </h2>
                  </div>
                  <button onClick={() => setIntState('idle')} className="text-zinc-500 hover:text-white px-4 py-2 border border-zinc-700 rounded-lg text-xs font-bold uppercase">ABORT</button>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl mb-6">
                  <p className="text-lg md:text-xl text-white font-medium leading-relaxed">
                    "{questions[currentQIndex]?.question}"
                  </p>
                </div>

                <div className="flex-1 flex flex-col gap-4">
                  <div className="flex justify-between items-end">
                    <label className="text-zinc-500 text-xs font-bold uppercase tracking-widest pl-1">Your Answer:</label>
                    
                    <button 
                      onClick={toggleRecording}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                        isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">mic</span>
                      {isRecording ? 'Listening...' : 'Dictate'}
                    </button>
                  </div>
                  <textarea
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    className="w-full h-48 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white text-sm focus:ring-2 focus:ring-blue-500/50 resize-none font-sans"
                    placeholder="Type your response or use voice dictation..."
                  />
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    onClick={handleNextQuestion}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-sm flex items-center gap-2 active:scale-95 transition-transform"
                  >
                    {currentQIndex === questions.length - 1 ? (
                      <><span className="material-symbols-outlined">send</span> Submit Interview</>
                    ) : (
                      <><span className="material-symbols-outlined">navigate_next</span> Next Question</>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* ANALYZING */}
            {intState === 'analyzing' && (
              <div className="p-16 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-6"></div>
                <h2 className="text-2xl font-black uppercase text-white font-headline">Gemini Evaluation Protocol Active</h2>
                <p className="text-zinc-400 mt-2">Transcribing and analyzing technical accuracy, confidence, and structure...</p>
              </div>
            )}

            {/* COMPLETED REPORT */}
            {intState === 'completed' && finalResult && (
              <div className="p-8">
                <div className="flex justify-between items-start mb-8 border-b border-zinc-800 pb-6">
                  <div>
                    <h2 className="text-3xl font-black uppercase text-blue-400 font-headline">Debrief Report</h2>
                    <p className="text-zinc-400 text-sm mt-1">Role: {finalResult.role}</p>
                  </div>
                  <div className="flex flex-col items-center justify-center bg-zinc-900 border border-zinc-800 rounded-2xl w-24 h-24 shadow-inner">
                    <span className={`text-3xl font-black ${finalResult.final_score >= 80 ? 'text-emerald-400' : 'text-yellow-400'}`}>
                      {finalResult.final_score}
                    </span>
                    <span className="text-[8px] uppercase font-bold text-zinc-500 tracking-widest mt-1">Score</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-zinc-900/50 p-5 rounded-xl border border-blue-500/10 space-y-2">
                    <h3 className="text-xs font-bold uppercase text-blue-400 tracking-widest flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">chat_bubble</span> Communication
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-light">{finalResult.feedback_comm}</p>
                  </div>
                  <div className="bg-zinc-900/50 p-5 rounded-xl border border-tertiary/10 space-y-2">
                    <h3 className="text-xs font-bold uppercase text-tertiary tracking-widest flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">terminal</span> Technical Execution
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-light">{finalResult.feedback_tech}</p>
                  </div>
                </div>

                <div className="bg-red-500/5 p-5 rounded-xl border border-red-500/10 mb-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase text-red-400 tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">trending_up</span> Critical Improvements
                  </h3>
                  <div className="text-sm text-zinc-300 leading-relaxed font-light whitespace-pre-wrap">
                    {finalResult.feedback_improvements}
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-zinc-800">
                  <button
                    onClick={() => setIntState('idle')}
                    className="bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded-xl font-black uppercase tracking-widest text-sm transition-colors"
                  >
                    Acknowledge
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* GRE Modal (Existing) */}
      {showGREModal && (
        <div className="fixed inset-0 z-[100] bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-high border border-outline-variant/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
            <button onClick={() => { setShowGREModal(false); setGreStatus("idle"); }} className="absolute top-4 right-4 text-zinc-500 hover:text-white">
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="p-6 md:p-8">
              <h2 className="font-headline font-black text-2xl uppercase tracking-tighter text-white mb-2 flex items-center gap-3">
                <span className="material-symbols-outlined text-red-500">rocket_launch</span>
                GRE Tactical Cockpit — AI Analysis
              </h2>
              {greStatus === 'loading' ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-6">
                  <div className="w-16 h-16 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin"></div>
                  <p className="text-red-500 font-bold uppercase tracking-widest text-xs">Gemini Analyzing Your Profile...</p>
                </div>
              ) : (
                <div className="mt-6 bg-surface-container-low p-6 rounded-xl border border-red-500/20 text-left max-h-96 overflow-y-auto">
                  <h3 className="text-red-500 font-headline font-bold uppercase tracking-widest mb-4 text-sm">⚡ PERSONALIZED GRE STRATEGY</h3>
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

    </div>
  );
}
