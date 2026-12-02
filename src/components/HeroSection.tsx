import React, { useState } from 'react';
import {
  ArrowRight,
  MessageSquare,
  Dumbbell,
  Clapperboard,
  Share2,
  Code2,
  Search,
  CheckCircle2,
  Download,
  HeartHandshake
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'fitness' | 'creative' | 'social' | 'dev'>('chat');

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#090d16] bg-grid-pattern">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-gradient-to-tr from-emerald-600/15 via-cyan-600/15 to-indigo-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Product Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>An independent software project by Michele Toppo</span>
          </div>
        </div>

        {/* Hero Headline & Punchy Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            One workspace.
            <span className="block mt-1 text-gradient-cyan">
              Endless possibilities.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            MyWorkspaceAI brings coaching plans, creative briefs, conversations and project notes into one personal workspace. Explore six workflows using sample data.
          </p>
        </div>

        {/* Main CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#workspace"
            className="px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
          >
            <span>Explore the Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#support"
            className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/80 hover:bg-slate-800 text-amber-300 border border-amber-500/30 flex items-center gap-2 transition-all shadow-md"
          >
            <HeartHandshake className="w-4 h-4 text-amber-400" />
            <span>Support the Project</span>
          </a>
        </div>

        {/* REAL MWA INTERACTIVE APPLICATION WINDOW */}
        <div className="max-w-6xl mx-auto rounded-2xl bg-[#141b2b] border border-white/15 shadow-2xl overflow-hidden ring-1 ring-white/10">
          {/* Top Window Bar (MWA GX Tab Bar) */}
          <div className="px-4 py-3 bg-[#0d1320] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            {/* Window Controls & Title */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="text-xs font-semibold text-white tracking-wide font-mono flex items-center gap-1.5">
                <span className="text-emerald-400">WIN AI</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-300">My Workspace AI</span>
              </span>
            </div>

            {/* Hub Selector Pills (Real MWA Navigation Tabs) */}
            <div className="flex items-center gap-1 bg-[#060a12] p-1 rounded-xl border border-white/5 text-xs font-medium overflow-x-auto">
              <button
                aria-pressed={activeTab === 'chat'}
                onClick={() => setActiveTab('chat')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'chat' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat &amp; Workspaces</span>
              </button>
              <button
                aria-pressed={activeTab === 'fitness'}
                onClick={() => setActiveTab('fitness')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'fitness' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Dumbbell className="w-3.5 h-3.5" />
                <span>Studio PT</span>
              </button>
              <button
                aria-pressed={activeTab === 'creative'}
                onClick={() => setActiveTab('creative')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'creative' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Clapperboard className="w-3.5 h-3.5" />
                <span>Creative Studio</span>
              </button>
              <button
                aria-pressed={activeTab === 'social'}
                onClick={() => setActiveTab('social')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'social' ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Social Hub</span>
              </button>
              <button
                aria-pressed={activeTab === 'dev'}
                onClick={() => setActiveTab('dev')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'dev' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Software Factory</span>
              </button>
            </div>

            {/* Right System Pills */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[11px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>SYNTHETIC DEMO</span>
              </span>
            </div>
          </div>

          {/* Main App Window Content (Real MWA Layout) */}
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[500px] bg-[#0c1220]">
            {/* Left MWA Dual-Rail Sidebar */}
            <div className="hidden md:flex md:col-span-3 border-r border-white/10 bg-[#090e18] flex-col justify-between p-3 text-xs">
              <div className="space-y-4">
                {/* Search / New Chat */}
                <div className="space-y-2">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center gap-2">
                    <Search className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Search conversations...</span>
                  </div>
                  <a href="#features" className="block text-center py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-semibold">
                    Inspect the studios
                  </a>
                </div>

                {/* Projects Hierarchy */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold px-2">
                    Active Projects
                  </div>
                  <div className="p-2 rounded-lg bg-white/5 text-slate-200 font-medium flex items-center justify-between">
                    <span>📁 Coaching &amp; Fitness</span>
                    <span className="text-[10px] text-emerald-400 font-mono">Active</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center justify-between">
                    <span>📁 Social Media Campaigns</span>
                    <span className="text-[10px] text-slate-400 font-mono">Synced</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center justify-between">
                    <span>📁 Software Engineering</span>
                    <span className="text-[10px] text-slate-400 font-mono">Git OK</span>
                  </div>
                </div>
              </div>

              {/* RAM Guard / Resource Badge */}
              <div className="p-2.5 rounded-xl bg-[#060a12] border border-white/5 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span className="text-emerald-400 font-semibold">RAM GUARD</span>
                  <span>1.4 / 4.0 GB</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[35%]" />
                </div>
              </div>
            </div>

            {/* Center Canvas Area (Interactive by Tab) */}
            <div className="md:col-span-9 p-5 sm:p-7 flex flex-col justify-between bg-[#0e1626]">
              {/* VIEW 1: CHAT WORKSPACE */}
              {activeTab === 'chat' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                    <span className="text-slate-400 font-mono">Session: Daily Operations &amp; Coaching Sync</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      Orchestrator Mode
                    </span>
                  </div>

                  {/* Message Bubble: User */}
                  <div className="flex justify-end">
                    <div className="max-w-lg p-3.5 rounded-2xl rounded-tr-sm bg-slate-800/80 border border-white/10 text-xs text-white leading-relaxed">
                      "Review the 4-day workout progression for our strength client, check that squat volume is balanced, and export the updated PDF."
                    </div>
                  </div>

                  {/* Message Bubble: MWA Assistant */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center p-1 shrink-0">
                      <img src="/icon-192.png" alt="MWA" className="w-full h-full object-contain" />
                    </div>
                    <div className="max-w-xl space-y-3">
                      <div className="p-4 rounded-2xl rounded-tl-sm bg-[#162035] border border-white/10 text-xs text-slate-200 leading-relaxed space-y-2">
                        <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Session review complete</span>
                        </div>
                        <p className="text-slate-300">
                          The sample sheet groups the planned sets by training day.
                          A summary is ready for review.
                        </p>

                        {/* Interactive Action Card inside Chat */}
                        <div className="p-3 rounded-xl bg-[#0c1220] border border-emerald-500/30 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-300">
                              <Dumbbell className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="font-semibold text-white text-[11px] break-all">workout_v3_hypertrophy.pdf</div>
                              <div className="text-[10px] text-slate-400">Sample session summary</div>
                            </div>
                          </div>
                          <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold border border-emerald-500/40 flex items-center gap-1">
                            <Download className="w-3 h-3" />
                            <span>Sample sheet</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW 2: STUDIO PT */}
              {activeTab === 'fitness' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                    <span className="text-white font-bold flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-emerald-400" />
                      <span>Studio PT — Client Periodization Manager</span>
                    </span>
                    <span className="text-emerald-400 font-mono text-[11px]">Active Mesocycle: Hypertrophy 4-Split</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 space-y-1">
                      <span className="text-slate-400 text-[10px] uppercase font-mono">Day A: Push</span>
                      <div className="font-bold text-white">Chest, Delts &amp; Triceps</div>
                      <div className="text-emerald-400 text-[11px]">14 Working Sets</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 space-y-1">
                      <span className="text-slate-400 text-[10px] uppercase font-mono">Day B: Pull</span>
                      <div className="font-bold text-white">Back &amp; Biceps</div>
                      <div className="text-emerald-400 text-[11px]">16 Working Sets</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 space-y-1">
                      <span className="text-slate-400 text-[10px] uppercase font-mono">Day C: Legs</span>
                      <div className="font-bold text-white">Quads, Hamstrings &amp; Calves</div>
                      <div className="text-emerald-400 text-[11px]">15 Working Sets</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0c1220] border border-white/5 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-300 font-semibold">
                      <span>Training notes</span>
                      <span className="text-cyan-400 font-mono text-[11px]">Sample entry</span>
                    </div>
                    <p className="text-slate-400 text-[11px]">
                      The session sheet groups exercises by training day and records the planned sets and repetitions.
                    </p>
                  </div>
                </div>
              )}

              {/* VIEW 3: CREATIVE STUDIO */}
              {activeTab === 'creative' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                    <span className="text-white font-bold flex items-center gap-2">
                      <Clapperboard className="w-4 h-4 text-purple-400" />
                      <span>Creative Studio — Adaptive Visual Generator</span>
                    </span>
                    <span className="text-purple-300 font-mono text-[11px]">9:16 Mobile Story &amp; Reel Mode</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="aspect-[9/14] max-h-56 rounded-xl bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border border-purple-500/30 p-4 flex flex-col justify-between text-white shadow-lg mx-auto w-full">
                      <div className="text-[10px] font-mono tracking-widest text-cyan-300 uppercase">MyWorkspaceAI Studio</div>
                      <div className="space-y-1">
                        <div className="text-sm font-extrabold tracking-tight">ELEVATE YOUR WORKSPACE</div>
                        <div className="text-[10px] text-slate-300">Evidence-based coaching, creative workflows and project notes.</div>
                      </div>
                      <div className="text-[9px] text-emerald-400 font-mono">Story draft</div>
                    </div>

                    <div className="space-y-2.5 text-xs text-slate-300">
                      <div className="p-2.5 rounded-lg bg-[#141d30] border border-white/5">
                        <span className="font-semibold text-purple-300">Non-Template Adaptive Layouts</span>
                        <p className="text-slate-400 text-[11px] mt-0.5">Dynamically balances typography and contrast over personal photography.</p>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#141d30] border border-white/5">
                        <span className="font-semibold text-cyan-300">Multi-Slide Carousel Builder</span>
                        <p className="text-slate-400 text-[11px] mt-0.5">Generates educational slides tailored for social media publishing.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW 4: SOCIAL HUB */}
              {activeTab === 'social' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                    <span className="text-white font-bold flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-pink-400" />
                      <span>Social Hub &amp; Message Drafts</span>
                    </span>
                    <span className="text-pink-300 font-mono text-[11px]">Sample inbox</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-semibold text-white">Coaching inbox</div>
                        <div className="text-[11px] text-slate-400">A sample question about the next training session is ready for review.</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300">Active</span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-semibold text-white">Social content draft</div>
                        <div className="text-[11px] text-slate-400">Review a sample caption alongside a story brief.</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-pink-500/20 text-pink-300">Synced</span>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW 5: DEV FACTORY */}
              {activeTab === 'dev' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                    <span className="text-white font-bold flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-amber-400" />
                      <span>Software Factory &amp; Autonomous Refactoring</span>
                    </span>
                    <span className="text-amber-300 font-mono text-[11px]">Git Branch: feat/refactor-mcp</span>
                  </div>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-[#0c1220] border border-white/5 space-y-1">
                      <div className="text-cyan-400 font-semibold">&gt; Automated AST Refactoring:</div>
                      <div className="text-slate-300">"Refactored tool dispatcher with strict TypeScript types and error bounds."</div>
                      <div className="text-emerald-400">✓ Typecheck: tsc --noEmit (0 errors)</div>
                      <div className="text-emerald-400">✓ Test Suite: 54/54 passed in isolated sandbox</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px]">
                      Target for development support with Claude Code: automated codebase maintenance and verification.
                    </div>
                  </div>
                </div>
              )}

              {/* Floating Omni-Dock (Authentic MWA Chat Input Bar) */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-[#080d18] border border-white/15 flex items-center gap-3 shadow-inner">
                  <MessageSquare aria-hidden="true" className="w-4 h-4 text-emerald-400 shrink-0" />
                  <p className="text-xs text-slate-300">Select a studio above to explore a sample workspace.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Window Subtext */}
          <div className="px-4 py-2 bg-[#090d16] border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>Interactive Product Demonstration • Illustrative Mockup with Synthetic Data</span>
            <span className="text-emerald-400">MyWorkspaceAI studio preview</span>
          </div>
        </div>
      </div>
    </section>
  );
};
