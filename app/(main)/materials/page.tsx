"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import {
  uploadAsset,
  getMaterials,
  generateSprint,
  getUserProfile,
  syncDriveFolder,
  analyzeDocument,
  updateUserDepartment,
} from '../../actions'; // Adjusted import path
import { UNIVERSITIES } from '@/lib/university-config';

const UNI = UNIVERSITIES.SVCE;
const DEPARTMENTS = Object.keys(UNI.departments) as string[];

const FILE_ICON: Record<string, string> = {
  pdf: 'picture_as_pdf',
  docx: 'description',
  doc: 'description',
  ppt: 'slideshow',
  pptx: 'slideshow',
  xlsx: 'table_chart',
  default: 'insert_drive_file',
};

const DIFFICULTY_COLOR: Record<string, string> = {
  Beginner: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  Intermediate: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  Advanced: 'text-red-400 bg-red-500/10 border-red-500/20',
};

export default function MaterialsPage() {
  const router = useRouter();

  // User profile
  const [userInfo, setUserInfo] = useState<any>(null);
  const [activeDept, setActiveDept] = useState('CSE');
  const [activeSubject, setActiveSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Materials
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState('');

  // Analysis modal
  const [analysisModal, setAnalysisModal] = useState<any>(null);
  const [analyzeLoading, setAnalyzeLoading] = useState('');

  const subjects = ['All', ...UNI.departments[activeDept]?.subjects ?? []];
  const deptConfig = UNI.departments[activeDept];

  // Load user + materials
  useEffect(() => {
    getUserProfile().then(u => {
      setUserInfo(u);
      const dept = u?.department || 'CSE';
      setActiveDept(dept);
    });
  }, []);

  const loadMaterials = useCallback(async () => {
    setLoading(true);
    const data = await getMaterials(
      activeDept,
      activeSubject === 'All' ? undefined : activeSubject,
      searchQuery || undefined
    );
    setMaterials(data);
    setLoading(false);
  }, [activeDept, activeSubject, searchQuery]);

  useEffect(() => { loadMaterials(); }, [loadMaterials]);

  // Switch department
  const handleDeptChange = async (dept: string) => {
    setActiveDept(dept);
    setActiveSubject('All');
    await updateUserDepartment(dept);
  };

  // Upload
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      await uploadAsset(formData);
      loadMaterials();
    } catch { /* silent */ }
  };

  // Drive Sync
  const handleSync = async () => {
    setSyncing(true);
    setSyncMsg('');
    const result = await syncDriveFolder(activeDept);
    if (result.success) {
      setSyncMsg(`✅ Synced ${result.synced}/${result.total} files from Drive`);
      loadMaterials();
    } else {
      setSyncMsg(`❌ ${result.error}`);
    }
    setSyncing(false);
  };

  // AI Analyze
  const handleAnalyze = async (material: any) => {
    // If cached analysis already exists on material object
    const cached = material.MaterialAnalysis?.[0];
    if (cached?.summary_short) { setAnalysisModal({ material, analysis: cached }); return; }

    setAnalyzeLoading(material.id);
    const analysis = await analyzeDocument(material.id);
    setAnalyzeLoading('');
    if (analysis?.error) { alert(analysis.error); return; }
    setAnalysisModal({ material, analysis });
  };

  // Sprint
  const runSprint = async (subject: string) => {
    const sprint = await generateSprint(subject);
    router.push(`/sprint/${sprint.id}`);
  };

  return (
    <div className="w-full flex-col font-body">

      <main className="w-full space-y-8">

        {/* Department Tabs */}
        <section className="pt-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3">Select Department</p>
          <div className="flex gap-3">
            {DEPARTMENTS.map(dept => {
              const cfg = UNI.departments[dept];
              return (
                <button
                  key={dept}
                  onClick={() => handleDeptChange(dept)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-headline font-bold text-sm tracking-widest uppercase transition-all border ${
                    activeDept === dept
                      ? `${cfg.color} shadow-lg`
                      : 'bg-surface-container-high text-zinc-500 border-outline-variant/10 hover:bg-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">{cfg.icon}</span>
                  {dept}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-zinc-600 mt-2">{deptConfig?.label}</p>
        </section>

        {/* Subject Chips + Search */}
        <section className="space-y-4">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
            {subjects.map(subj => (
              <button
                key={subj}
                onClick={() => setActiveSubject(subj)}
                className={`flex-none px-4 py-1.5 rounded-lg font-headline font-bold text-xs tracking-widest uppercase transition-colors ${
                  activeSubject === subj
                    ? 'kinetic-gradient text-on-primary-container shadow-[0_4px_12px_rgba(255,84,78,0.3)]'
                    : 'bg-surface-container-high text-on-surface-variant border border-outline-variant/10 hover:bg-surface-variant'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeDept} materials...`}
              className="w-full bg-surface-container-highest border-none rounded-xl py-3 pl-11 pr-4 text-sm text-on-surface placeholder:text-zinc-600 focus:ring-2 focus:ring-red-500/30"
            />
          </div>
        </section>

        {/* Action Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Drive Sync */}
          <div className="bg-zinc-950 rounded-xl p-5 border border-blue-500/20 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-400 text-xl">cloud_sync</span>
              <h3 className="font-headline font-bold uppercase tracking-tight text-sm text-blue-400">Drive Sync</h3>
            </div>
            <p className="text-xs text-zinc-500 flex-1">Auto-fetch files from your {activeDept} Google Drive folder into the dashboard.</p>
            {syncMsg && <p className="text-xs text-zinc-400 bg-zinc-900 rounded-lg px-3 py-2">{syncMsg}</p>}
            <button
              onClick={handleSync}
              disabled={syncing}
              className="w-full py-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-blue-500/20 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {syncing ? (
                <><span className="w-3 h-3 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"></span> Syncing...</>
              ) : (
                <><span className="material-symbols-outlined text-sm">sync</span> Sync {activeDept} Drive</>
              )}
            </button>
          </div>

          {/* Manual Upload */}
          <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-red-500 text-xl">upload_file</span>
              <h3 className="font-headline font-bold uppercase tracking-tight text-sm">Manual Upload</h3>
            </div>
            <p className="text-xs text-zinc-500 flex-1">Upload PDFs, notes, or slides directly to the {activeDept} Intel Hub.</p>
            <label className="w-full py-2.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined text-sm">cloud_upload</span> Upload File
              <input type="file" className="hidden" onChange={handleUpload} accept=".pdf,.doc,.docx,.ppt,.pptx" />
            </label>
          </div>

          {/* AI Sprint Generator */}
          <div className="bg-zinc-950 rounded-xl p-5 border border-tertiary/20 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary text-xl">bolt</span>
              <h3 className="font-headline font-bold uppercase tracking-tight text-sm text-tertiary">AI Sprint</h3>
            </div>
            <p className="text-xs text-zinc-500 flex-1">Generate a 3-day remediation sprint for any {activeDept} subject topic.</p>
            <button
              onClick={() => runSprint(activeSubject === 'All' ? deptConfig?.subjects[0] || 'General' : activeSubject)}
              className="w-full py-2.5 bg-tertiary/10 border border-tertiary/20 text-tertiary rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-tertiary/20 transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">rocket_launch</span>
              Launch {activeSubject === 'All' ? '' : activeSubject} Sprint
            </button>
          </div>
        </div>

        {/* Materials List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h2 className="font-headline text-xl font-bold uppercase tracking-tight">
                {activeDept} Intel Repository
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 bg-zinc-900 px-2 py-1 rounded">
                {materials.length} Files
              </span>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-10 h-10 border-2 border-red-500/20 border-t-red-500 rounded-full animate-spin"></div>
            </div>
          ) : materials.length === 0 ? (
            <div className="text-center py-16 bg-surface-container-low rounded-xl border border-outline-variant/10">
              <span className="material-symbols-outlined text-4xl text-zinc-700 mb-3 block">folder_open</span>
              <p className="text-zinc-500 text-sm font-medium">No materials found.</p>
              <p className="text-zinc-700 text-xs mt-1">Sync your Drive folder or upload files manually.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {materials.map((mat: any) => {
                const ext = mat.file_type?.toLowerCase() || 'pdf';
                const icon = FILE_ICON[ext] || FILE_ICON.default;
                const cached = mat.MaterialAnalysis?.[0];
                const isAnalyzing = analyzeLoading === mat.id;

                return (
                  <div key={mat.id} className="bg-surface-container-low hover:bg-surface-container transition-colors rounded-xl border border-outline-variant/10 hover:border-red-500/20 overflow-hidden group">
                    <div className="p-5 flex flex-col gap-3">
                      {/* Header */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary flex-shrink-0">
                          <span className="material-symbols-outlined text-xl">{icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-headline font-bold text-sm tracking-wide text-on-surface uppercase truncate">{mat.file_name}</h4>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${deptConfig?.color}`}>{mat.department}</span>
                            <span className="text-[9px] text-zinc-500 uppercase tracking-widest">{mat.subject}</span>
                            {mat.source === 'drive' && (
                              <span className="text-[9px] text-blue-400 uppercase tracking-widest flex items-center gap-0.5">
                                <span className="material-symbols-outlined text-[10px]">cloud</span> Drive
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* AI Summary snippet if cached */}
                      {cached?.summary_short && (
                        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 bg-zinc-900/50 px-3 py-2 rounded-lg border border-zinc-800/50">
                          {cached.summary_short}
                        </p>
                      )}

                      {/* Difficulty badge */}
                      {cached?.difficulty && (
                        <span className={`self-start text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${DIFFICULTY_COLOR[cached.difficulty] || ''}`}>
                          {cached.difficulty}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex border-t border-outline-variant/10">
                      <a
                        href={mat.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-3 text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                        View
                      </a>
                      <div className="w-px bg-outline-variant/10"></div>
                      <button
                        onClick={() => handleAnalyze(mat)}
                        disabled={isAnalyzing}
                        className="flex-1 flex items-center justify-center gap-1.5 py-3 text-[10px] font-bold uppercase tracking-widest text-tertiary hover:bg-tertiary/10 transition-colors disabled:opacity-50"
                      >
                        {isAnalyzing ? (
                          <><span className="w-3 h-3 border-2 border-tertiary/30 border-t-tertiary rounded-full animate-spin"></span> Thinking...</>
                        ) : (
                          <><span className="material-symbols-outlined text-sm">psychology</span>{cached?.summary_short ? 'View Analysis' : 'AI Analyze'}</>
                        )}
                      </button>
                      <div className="w-px bg-outline-variant/10"></div>
                      <button
                        onClick={() => runSprint(mat.subject)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-3 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-500/10 transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">bolt</span>
                        Sprint
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* AI Analysis Modal */}
      {analysisModal && (
        <div className="fixed inset-0 z-[100] bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-high border border-outline-variant/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-start justify-between p-6 border-b border-outline-variant/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-tertiary block mb-1">⚡ Gemini AI Analysis — {analysisModal.material.department}</span>
                <h2 className="font-headline font-black text-xl uppercase tracking-tighter text-white">{analysisModal.material.subject}</h2>
                <p className="text-xs text-zinc-500 mt-1">{analysisModal.material.file_name}</p>
              </div>
              <button onClick={() => setAnalysisModal(null)} className="text-zinc-500 hover:text-white ml-4">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              {/* Difficulty */}
              {analysisModal.analysis.difficulty && (
                <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${DIFFICULTY_COLOR[analysisModal.analysis.difficulty] || ''}`}>
                  {analysisModal.analysis.difficulty}
                </span>
              )}

              {/* Summary */}
              {analysisModal.analysis.summary_short && (
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-red-500">Overview</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{analysisModal.analysis.summary_short}</p>
                  {analysisModal.analysis.summary_long && (
                    <p className="text-xs text-zinc-500 leading-relaxed">{analysisModal.analysis.summary_long}</p>
                  )}
                </div>
              )}

              {/* Key Concepts */}
              {analysisModal.analysis.key_concepts && (
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-tertiary">Key Concepts</h3>
                  <div className="bg-zinc-900 rounded-xl p-4">
                    <pre className="text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed font-sans">{analysisModal.analysis.key_concepts}</pre>
                  </div>
                </div>
              )}

              {/* Exam Questions */}
              {analysisModal.analysis.exam_questions && (
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary-container">Exam Questions</h3>
                  <div className="bg-zinc-900 rounded-xl p-4">
                    <pre className="text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed font-sans">{analysisModal.analysis.exam_questions}</pre>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-outline-variant/10 flex gap-3">
              <button
                onClick={() => { runSprint(analysisModal.material.subject); setAnalysisModal(null); }}
                className="flex-1 py-3 bg-tertiary/10 border border-tertiary/20 text-tertiary rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-tertiary/20 transition-colors"
              >
                Launch Sprint on {analysisModal.material.subject}
              </button>
              <button onClick={() => setAnalysisModal(null)} className="px-6 py-3 bg-zinc-900 text-zinc-400 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-zinc-800 transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
