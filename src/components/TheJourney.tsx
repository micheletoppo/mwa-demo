import React from 'react';
import {
  Milestone,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { JOURNEY_MILESTONES } from '../data/platformData';

export const TheJourney: React.FC = () => {
  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-[#070b14]">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/30 mb-3">
            <Milestone className="w-3.5 h-3.5" />
            <span>Project overview</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Inside MyWorkspaceAI
            <span className="block text-gradient-purple">Architecture and engineering</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            In the private application, a Node.js service routes requests to studio tools and retrieves saved project context from SQLite. The coaching studio uses that context to assemble a session plan and produce a document.
          </p>
        </div>

        {/* 2-Column Clean Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Working Today */}
          <div className="rounded-2xl glass-panel border border-emerald-500/30 p-6 sm:p-8 bg-gradient-to-b from-[#0e1c26]/40 to-[#070d14]/40 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-lg font-bold text-white">What works today</h3>
              </div>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                CURRENT
              </span>
            </div>

            <div className="space-y-4">
              {JOURNEY_MILESTONES.activeToday.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#09111e] border border-white/5 space-y-1">
                  <div className="font-semibold text-sm text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 pl-6 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What We Are Building Next */}
          <div className="rounded-2xl glass-panel border border-purple-500/30 p-6 sm:p-8 bg-gradient-to-b from-[#180f2b]/40 to-[#070d14]/40 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <h3 className="text-lg font-bold text-white">Engineering challenges</h3>
              </div>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30">
                DESIGN
              </span>
            </div>

            <div className="space-y-4">
              {JOURNEY_MILESTONES.engineering.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#0e091c] border border-white/5 space-y-1">
                  <div className="font-semibold text-sm text-purple-300 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 pl-6 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
