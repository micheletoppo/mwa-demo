import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Dumbbell,
  Layout,
  Clapperboard,
  Share2,
  Code2,
  Zap,
  CheckCircle2,
  Download,
  Sparkles,
  Terminal,
  Search,
  FileText,
  Play
} from 'lucide-react';
import type { FeatureCard } from '../data/platformData';

interface FeatureInspectModalProps {
  feature: FeatureCard;
  onClose: () => void;
}

export const FeatureInspectModal: React.FC<FeatureInspectModalProps> = ({
  feature,
  onClose,
}) => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const firstControl = useRef<HTMLButtonElement>(null);
  const lastControl = useRef<HTMLButtonElement>(null);

  // Sub-tab states for interactive demos
  const [ptDay, setPtDay] = useState<'dayA' | 'dayB' | 'dayC'>('dayA');
  const [pdfGenerated, setPdfGenerated] = useState<boolean>(false);
  const [memoryTab, setMemoryTab] = useState<'prefs' | 'context' | 'cache'>('prefs');
  const [memorySearch, setMemorySearch] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '4:5' | '16:9'>('9:16');
  const [stylePreset, setStylePreset] = useState<'bold' | 'minimal' | 'dark'>('dark');
  const [socialQuestion, setSocialQuestion] = useState<number>(0);
  const [devStep, setDevStep] = useState<number>(0);
  const devRunning = devStep === 1 || devStep === 2;
  const [searchFilter, setSearchFilter] = useState<string>('all');

  useEffect(() => {
    const dialog = modalRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const closeDialog = () => {
    modalRef.current?.close();
    onClose();
  };

  // Icons matching feature
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dumbbell': return <Dumbbell className="w-6 h-6 text-emerald-400" />;
      case 'Layout': return <Layout className="w-6 h-6 text-cyan-400" />;
      case 'Clapperboard': return <Clapperboard className="w-6 h-6 text-purple-400" />;
      case 'Share2': return <Share2 className="w-6 h-6 text-pink-400" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-amber-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-yellow-400" />;
      default: return <Sparkles className="w-6 h-6 text-emerald-400" />;
    }
  };

  // Synthetic questions for Social Comms
  const socialInquiries = [
    {
      q: "Which training day includes rows?",
      a: "Day B pairs chest-supported rows with pulldowns. Open the coaching demo and select Day B to see the sample sheet.",
      time: "08:14 AM"
    },
    {
      q: "Which format should I use for the story draft?",
      a: "The sample brief calls for a vertical 9:16 layout. The media studio has a preview in that format.",
      time: "11:22 AM"
    },
    {
      q: "Where did we leave the project brief?",
      a: "The sample workspace keeps project notes under Active Project Context. Select that view to review the current training block.",
      time: "02:45 PM"
    }
  ];

  // Synthetic memory items
  const memoryItems = [
    { key: "athlete_focus", val: "Hypertrophy & Joint Longevity (Knee flexion priority)", cat: "prefs" },
    { key: "preferred_split", val: "4-Day Upper/Lower with posterior chain bias", cat: "prefs" },
    { key: "output_format", val: "A4 training sheet and mobile view", cat: "prefs" },
    { key: "active_mesocycle", val: "Mesocycle 2: Week 3 of 6 (Accumulation Phase)", cat: "context" },
    { key: "last_review", val: "Squat moment arm & lumbar fatigue balance checked", cat: "context" },
    { key: "cloud_sync", val: "Sample folder index, 14 documents", cat: "cache" },
    { key: "ram_footprint", val: "48 MB active local cache memory", cat: "cache" }
  ];

  const filteredMemory = memoryItems.filter(item => {
    const matchesCat = item.cat === memoryTab;
    const matchesSearch = memorySearch === '' || item.key.toLowerCase().includes(memorySearch.toLowerCase()) || item.val.toLowerCase().includes(memorySearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  useEffect(() => {
    if (!devRunning) return;
    const timer = window.setTimeout(() => setDevStep(devStep + 1), 700);
    return () => window.clearTimeout(timer);
  }, [devStep, devRunning]);

  return (
    <dialog
      ref={modalRef}
      aria-labelledby="modal-feature-title"
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const from = event.shiftKey ? firstControl.current : lastControl.current;
        const to = event.shiftKey ? lastControl.current : firstControl.current;
        if (event.target === from) {
          event.preventDefault();
          to?.focus();
        }
      }}
      onCancel={(event) => { event.preventDefault(); closeDialog(); }}
      onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
      className="m-auto bg-transparent text-slate-100 w-full max-w-[58rem] max-h-none p-2 sm:p-4 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[92dvh] flex flex-col rounded-3xl bg-[#0d1424] border border-white/20 shadow-2xl overflow-hidden">
        {/* Modal Header Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 bg-[#090e1a] flex items-center justify-between shrink-0">
          <div className="flex items-center min-w-0 gap-2 sm:gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              {getIcon(feature.iconName)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {feature.tag}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Synthetic demo
                </span>
              </div>
              <h2 id="modal-feature-title" className="text-base sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                {feature.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] font-mono text-slate-400 px-2 py-1 rounded bg-white/5 border border-white/10">
              ESC to close
            </span>
            <button
              ref={firstControl}
              autoFocus
              onClick={closeDialog}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white border border-white/10 transition-colors"
              aria-label="Close inspection modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-7 overflow-y-auto space-y-6 text-sm text-slate-300">

          {/* INTERACTIVE VISUAL PREVIEW & MINI-DEMO */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Try the workflow</span>
              </h3>
            </div>

            {/* DEMO 1: PERSONAL TRAINING & COACHING */}
            {feature.id === 'coaching' && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#080d1a] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">Sample plan</span>
                    <span className="text-xs font-mono text-cyan-300">Three-day training split</span>
                  </div>
                  {/* Workout Day Tabs */}
                  <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                    <button
                      aria-pressed={ptDay === 'dayA'}
                      onClick={() => setPtDay('dayA')}
                      className={`px-3 py-1 rounded-lg transition-all ${ptDay === 'dayA' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      Day A: Push / Chest Focus
                    </button>
                    <button
                      aria-pressed={ptDay === 'dayB'}
                      onClick={() => setPtDay('dayB')}
                      className={`px-3 py-1 rounded-lg transition-all ${ptDay === 'dayB' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      Day B: Pull / Back & Delts
                    </button>
                    <button
                      aria-pressed={ptDay === 'dayC'}
                      onClick={() => setPtDay('dayC')}
                      className={`px-3 py-1 rounded-lg transition-all ${ptDay === 'dayC' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      Day C: Lower / Quad Focus
                    </button>
                  </div>
                </div>

                {/* Exercise Table Preview */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400 font-mono text-[11px]">
                        <th className="pb-2">Exercise</th>
                        <th className="pb-2">Sets × Reps</th>
                        <th className="pb-2">Target RPE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-200">
                      {ptDay === 'dayA' && (
                        <>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Incline Dumbbell Press (30°)</td>
                            <td className="py-2.5 font-mono text-emerald-400">3 × 8-10</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 8.5</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Converging Chest Press</td>
                            <td className="py-2.5 font-mono text-emerald-400">3 × 10-12</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 9.0</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Cable Lateral Raise (Cuff)</td>
                            <td className="py-2.5 font-mono text-emerald-400">4 × 12-15</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 9.5</td>
                          </tr>
                        </>
                      )}
                      {ptDay === 'dayB' && (
                        <>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Chest-Supported Row</td>
                            <td className="py-2.5 font-mono text-emerald-400">3 × 8-10</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 8.5</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Neutral-Grip Lat Pulldown</td>
                            <td className="py-2.5 font-mono text-emerald-400">3 × 10-12</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 8.5</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Incline Dumbbell Curl</td>
                            <td className="py-2.5 font-mono text-emerald-400">3 × 10-12</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 9.0</td>
                          </tr>
                        </>
                      )}
                      {ptDay === 'dayC' && (
                        <>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Safety Bar Squat</td>
                            <td className="py-2.5 font-mono text-emerald-400">3 × 6-8</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 8.0</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">45° Leg Press (Low Stance)</td>
                            <td className="py-2.5 font-mono text-emerald-400">3 × 10-12</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 8.5</td>
                          </tr>
                          <tr>
                            <td className="py-2.5 font-semibold text-white">Seated Hamstring Curl</td>
                            <td className="py-2.5 font-mono text-emerald-400">4 × 10-12</td>
                            <td className="py-2.5 font-mono text-cyan-300">RPE 9.0</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* PDF Generation Simulation Button */}
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div role="status" className="text-xs text-slate-400">
                    {pdfGenerated ? "Sample export summary: three workout days, nine exercises." : "Preview the contents of a training sheet."}
                  </div>
                  <button
                    onClick={() => setPdfGenerated(!pdfGenerated)}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-emerald-500/20"
                  >
                    {pdfGenerated ? <CheckCircle2 className="w-4 h-4 text-slate-950" /> : <Download className="w-4 h-4" />}
                    <span>{pdfGenerated ? "Reset export preview" : "Simulate PDF Export"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* DEMO 2: INTELLIGENT WORKSPACE */}
            {feature.id === 'workspace' && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#080d1a] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                    <button
                      aria-pressed={memoryTab === 'prefs'}
                      onClick={() => setMemoryTab('prefs')}
                      className={`px-3 py-1 rounded-lg transition-all ${memoryTab === 'prefs' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      User Preferences
                    </button>
                    <button
                      aria-pressed={memoryTab === 'context'}
                      onClick={() => setMemoryTab('context')}
                      className={`px-3 py-1 rounded-lg transition-all ${memoryTab === 'context' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      Active Project Context
                    </button>
                    <button
                      aria-pressed={memoryTab === 'cache'}
                      onClick={() => setMemoryTab('cache')}
                      className={`px-3 py-1 rounded-lg transition-all ${memoryTab === 'cache' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      Cache
                    </button>
                  </div>

                  <div className="flex items-center gap-2 p-1.5 px-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      aria-label="Filter memory entries"
                      placeholder="Filter memory entries"
                      value={memorySearch}
                      onChange={(e) => setMemorySearch(e.target.value)}
                      className="bg-transparent text-white outline-none placeholder:text-slate-400 text-xs w-36"
                    />
                  </div>
                </div>

                {/* Stored Context Key-Values */}
                <div className="space-y-2">
                  {filteredMemory.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#0f172a] border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-cyan-300 font-semibold">{item.key}:</span>
                      <span className="text-slate-300 font-sans">{item.val}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">PERSISTED</span>
                    </div>
                  ))}
                  {filteredMemory.length === 0 && (
                    <div className="p-4 text-center text-xs text-slate-400 font-mono">
                      No memory entries matched filter "{memorySearch}".
                    </div>
                  )}
                </div>

                <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Sample memory records</span>
                  <span className="font-mono text-emerald-400">{filteredMemory.length} shown</span>
                </div>
              </div>
            )}

            {/* DEMO 3: CREATIVE & MEDIA STUDIO */}
            {feature.id === 'media' && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#080d1a] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  {/* Aspect Ratio Toggles */}
                  <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                    <button
                      aria-pressed={aspectRatio === '9:16'}
                      onClick={() => setAspectRatio('9:16')}
                      className={`px-3 py-1 rounded-lg transition-all ${aspectRatio === '9:16' ? 'bg-purple-700 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      9:16 Story / Reel
                    </button>
                    <button
                      aria-pressed={aspectRatio === '4:5'}
                      onClick={() => setAspectRatio('4:5')}
                      className={`px-3 py-1 rounded-lg transition-all ${aspectRatio === '4:5' ? 'bg-purple-700 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      4:5 Instagram Post
                    </button>
                    <button
                      aria-pressed={aspectRatio === '16:9'}
                      onClick={() => setAspectRatio('16:9')}
                      className={`px-3 py-1 rounded-lg transition-all ${aspectRatio === '16:9' ? 'bg-purple-700 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                    >
                      16:9 Landscape Banner
                    </button>
                  </div>

                  {/* Style Presets */}
                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-slate-400 mr-1 text-[11px]">Style:</span>
                    {(['dark', 'bold', 'minimal'] as const).map(s => (
                      <button
                        key={s}
                        aria-pressed={stylePreset === s}
                        onClick={() => setStylePreset(s)}
                        className={`px-2 py-0.5 rounded text-[11px] capitalize border ${
                          stylePreset === s ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' : 'text-slate-400 border-transparent hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Adaptive Frame Canvas */}
                <div className="flex justify-center p-4 rounded-xl bg-[#0b101e] border border-white/5">
                  <div className={`transition-all duration-300 rounded-2xl p-2 sm:p-4 flex flex-col justify-between shadow-xl ${
                    aspectRatio === '9:16'
                      ? 'w-44 max-w-full aspect-[9/16] bg-gradient-to-br from-slate-900 to-purple-950/40 border border-purple-500/30'
                      : aspectRatio === '4:5'
                        ? 'w-64 max-w-full aspect-[4/5] bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-indigo-500/30'
                        : 'w-full max-w-md aspect-video bg-gradient-to-br from-slate-900 to-cyan-950/40 border border-cyan-500/30'
                  }`}>
                    <div className="flex items-center justify-between text-[10px] font-mono text-purple-300">
                      <span>MWA STUDIO</span>
                      <span>{aspectRatio} CANVAS</span>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold">
                        Studio series
                      </div>
                      <h4 className={`font-extrabold text-white leading-tight ${
                        stylePreset === 'bold' ? 'text-lg uppercase tracking-tight' : stylePreset === 'minimal' ? 'text-base font-light tracking-wide' : 'text-base'
                      }`}>
                        Training journal
                      </h4>
                      <p className="text-[11px] text-slate-300 line-clamp-2">
                        Week three in the studio.
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400 font-mono">
                      <span>Layout preview</span>
                      <span className="text-purple-300">Draft</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* DEMO 4: SOCIAL & UNIFIED COMMUNICATIONS */}
            {feature.id === 'social-comms' && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#080d1a] border border-white/10 space-y-4">
                <div className="pb-3 border-b border-white/10">
                  <div className="text-xs text-slate-400 mb-2">
                    Choose a sample message to read its prepared reply.
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {socialInquiries.map((item, idx) => (
                      <button
                        key={idx}
                        aria-pressed={socialQuestion === idx}
                        onClick={() => setSocialQuestion(idx)}
                        className={`min-w-0 p-2.5 rounded-xl text-left border transition-all ${
                          socialQuestion === idx
                            ? 'bg-pink-500/20 text-pink-200 border-pink-500/40 shadow-sm'
                            : 'bg-white/5 text-slate-400 border-white/5 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span className="font-semibold block text-[11px] text-white">Scenario {idx + 1}</span>
                        <span className="truncate block text-[10px] text-slate-400">{item.q}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated Chat Bubble Feed */}
                <div className="p-4 rounded-xl bg-[#070b14] border border-white/5 space-y-3 min-h-[160px]">
                  {/* Client Message */}
                  <div className="flex justify-end">
                    <div className="max-w-md p-3 rounded-2xl rounded-tr-sm bg-slate-800 text-xs text-white">
                      <div className="text-[10px] text-slate-400 font-mono mb-1">Sample inbox • {socialInquiries[socialQuestion].time}</div>
                      "{socialInquiries[socialQuestion].q}"
                    </div>
                  </div>

                  {/* Assistant Reply */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-pink-500/20 border border-pink-500/40 flex items-center justify-center p-1 shrink-0">
                      <img src="/icon-192.png" alt="MWA" className="w-full h-full object-contain" />
                    </div>
                    <div className="min-w-0 max-w-lg p-3.5 rounded-2xl rounded-tl-sm bg-[#131d32] border border-pink-500/30 text-xs text-slate-200 space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-pink-300 font-mono">
                        <span className="font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>Win Assistant (@win dispatch)</span>
                        </span>
                        <span>Draft</span>
                      </div>
                      <p className="text-slate-200 leading-relaxed text-xs">
                        {socialInquiries[socialQuestion].a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* DEMO 5: PROJECTS & SOFTWARE FACTORY */}
            {feature.id === 'projects-dev' && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#080d1a] border border-white/10 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-amber-400" />
                    <span className="text-white font-mono font-semibold">Sample verification run</span>
                  </div>
                  <button
                    onClick={() => setDevStep(1)}
                    disabled={devRunning}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20 disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{devRunning ? 'Executing Pipeline...' : 'Simulate checks'}</span>
                  </button>
                </div>

                {/* Simulated CLI Terminal */}
                <div className="p-4 rounded-xl bg-[#060912] border border-white/10 font-mono text-xs space-y-2.5">
                  <div className="text-slate-400">
                    <span className="text-emerald-400">$</span> mwa-orchestrator verify --target=engine --sandbox=strict
                  </div>

                  <div className="flex items-center justify-between text-slate-300 pt-1">
                    <span>1. TypeScript AST Validation (tsc --noEmit)</span>
                    <span className={devStep >= 1 ? "text-emerald-400 font-bold" : "text-slate-400"}>
                      {devStep >= 1 ? "✓ PASSED (0 errors)" : "PENDING"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-300">
                    <span>2. Isolated Sandbox Unit Tests (54 specs)</span>
                    <span className={devStep >= 2 ? "text-emerald-400 font-bold" : "text-slate-400"}>
                      {devStep >= 2 ? "✓ 54/54 PASSED (180ms)" : "PENDING"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-300">
                    <span>3. Atomic Commit Safety &amp; Rollback Guard</span>
                    <span className={devStep >= 3 ? "text-emerald-400 font-bold" : "text-slate-400"}>
                      {devStep >= 3 ? "✓ VERIFIED (Ready for review)" : "PENDING"}
                    </span>
                  </div>

                  {devStep === 3 && (
                    <div role="status" className="mt-3 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px]">
                      Sample checks complete. The next step is a developer review.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* DEMO 6: EVERYDAY AUTOMATIONS */}
            {feature.id === 'automations' && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#080d1a] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                    {(['all', 'contracts', 'invoices', 'cloud'] as const).map(tab => (
                      <button
                        key={tab}
                        aria-pressed={searchFilter === tab}
                        onClick={() => setSearchFilter(tab)}
                        className={`px-3 py-1 rounded-lg uppercase text-[11px] font-mono transition-all ${
                          searchFilter === tab ? 'bg-yellow-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30">
                    <Zap className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Sample index</span>
                  </span>
                </div>

                {/* Simulated Email / Cloud Search Results */}
                <div className="space-y-2">
                  {(searchFilter === 'all' || searchFilter === 'contracts') && (
                    <div className="p-3 rounded-xl bg-[#0f172a] border border-white/5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Coaching agreement draft</div>
                          <div className="text-[11px] text-slate-400">Sample contract for a training block</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                        EMAIL
                      </span>
                    </div>
                  )}

                  {(searchFilter === 'all' || searchFilter === 'invoices') && (
                    <div className="p-3 rounded-xl bg-[#0f172a] border border-white/5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Sample invoice for a planning session</div>
                          <div className="text-[11px] text-slate-400">Filed with the sample project documents</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        INVOICE
                      </span>
                    </div>
                  )}

                  {(searchFilter === 'all' || searchFilter === 'cloud') && (
                    <div className="p-3 rounded-xl bg-[#0f172a] border border-white/5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-purple-400 shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Training studio folder</div>
                          <div className="text-[11px] text-slate-400">A sample folder for weekly training sheets</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                        FOLDER
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Bar */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-[#090e1a] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-slate-400 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Changes reset when you close this panel.</span>
          </div>

          <button
            ref={lastControl}
            onClick={closeDialog}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/10 transition-colors"
          >
            Close Panel
          </button>
        </div>
      </div>
    </dialog>
  );
};
