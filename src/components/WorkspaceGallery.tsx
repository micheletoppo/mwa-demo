import React, { useState } from 'react';
import {
  Monitor,
  Smartphone,
  Layers,
  Activity,
  Zap
} from 'lucide-react';

export const WorkspaceGallery: React.FC = () => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <section id="workspace" className="py-24 relative overflow-hidden bg-[#070b14]">
      {/* Background radial accent */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 mb-3">
            <Monitor className="w-3.5 h-3.5" />
            <span>The Workspace in Action</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Designed for Deep Focus.
            <span className="block text-gradient-cyan">Engineered for Any Device.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Experience the unified interface of MyWorkspaceAI across desktop and mobile PWA viewports.
          </p>
        </div>

        {/* Viewport Switcher */}
        <div className="flex justify-center mb-10">
          <div className="p-1 rounded-xl bg-[#0e1626] border border-white/10 flex items-center gap-1">
            <button
              aria-pressed={deviceMode === 'desktop'}
              onClick={() => setDeviceMode('desktop')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all ${
                deviceMode === 'desktop'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Desktop Workspace</span>
            </button>
            <button
              aria-pressed={deviceMode === 'mobile'}
              onClick={() => setDeviceMode('mobile')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all ${
                deviceMode === 'mobile'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Mobile PWA View</span>
            </button>
          </div>
        </div>

        {/* Dynamic Display: Desktop Frame vs Mobile Frame */}
        <div className="max-w-5xl mx-auto">
          {deviceMode === 'desktop' ? (
            <div className="rounded-2xl bg-[#0f172a] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <h3 className="text-xl font-bold text-white">Full-Featured Desktop Command Center</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Dual-rail sidebar, multi-agent workspaces, and floating dock on a 1366x768 screen canvas.</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-semibold">
                  1366×768 Deep Focus
                </span>
              </div>

              {/* Mockup Preview Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#090e18] border border-white/5 space-y-2">
                  <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    <span>GX Dual-Rail Sidebar</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Compact 48px icon rail paired with an expandable project manager for instant workspace switching without visual clutter.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#090e18] border border-white/5 space-y-2">
                  <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <Activity className="w-4 h-4" />
                    <span>Resource RAM Guard</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    A compact indicator places sample memory usage alongside the workspace.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#090e18] border border-white/5 space-y-2">
                  <div className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                    <Zap className="w-4 h-4" />
                    <span>Floating Omni-Dock</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Unobtrusive floating input bar with voice dictation, agent assignment, and file attachment handling.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              {/* Mobile Phone Mockup */}
              <div className="w-full max-w-sm rounded-[36px] bg-[#0c1220] border-4 border-slate-700/80 p-4 shadow-2xl relative overflow-hidden">
                {/* Phone Speaker Notch */}
                <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-4" />

                {/* Mobile App Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/40 p-0.5">
                      <img src="/icon-192.png" alt="MWA" className="w-full h-full object-contain" />
                    </div>
                    <span className="font-bold text-xs text-white font-mono">MyWorkspaceAI</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400">MOBILE DEMO</span>
                </div>

                {/* Mobile Feed */}
                <div className="space-y-3 min-h-[360px] text-xs">
                  <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-400">
                      <span>Coaching Mesocycle</span>
                      <span>Day 3 / 4</span>
                    </div>
                    <p className="text-[11px] text-slate-300">Push/Pull/Legs 4-Split verified and synced.</p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-cyan-400">
                      <span>Sample inbox</span>
                      <span>New message</span>
                    </div>
                    <p className="text-[11px] text-slate-300">A training question is ready for review.</p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141d30] border border-white/5 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-purple-400">
                      <span>Media Studio</span>
                      <span>9:16 Ready</span>
                    </div>
                    <p className="text-[11px] text-slate-300">5 adaptive story variations generated.</p>
                  </div>
                </div>

                {/* Mobile Bottom Nav */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-around text-slate-400 text-[10px]">
                  <span className="text-emerald-400 font-bold">Home</span>
                  <span>Coaching</span>
                  <span>Media</span>
                  <span>Comms</span>
                </div>
              </div>
            </div>
          )}
          <div className="text-center mt-6 text-xs text-slate-400 font-mono">
            Illustrative Product Demonstration • Simulated with Synthetic Data
          </div>
        </div>
      </div>
    </section>
  );
};
