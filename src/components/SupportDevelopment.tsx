import React from 'react';
import {
  HeartHandshake,
  ArrowRight,
  Code2,
  ShieldCheck,
  Zap
} from 'lucide-react';

export const SupportDevelopment: React.FC = () => {
  return (
    <section id="support" className="py-24 relative overflow-hidden bg-[#0a0e1a]">
      {/* Background warm glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-gradient-to-tr from-amber-600/10 via-orange-600/10 to-pink-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl glass-panel border border-amber-500/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden bg-gradient-to-b from-[#161022]/60 to-[#070b14]/70">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 mb-3">
              <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
              <span>Developer Support &amp; Claude Code Application</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              A request from the developer
              <span className="block text-gradient-anthropic">Sponsored access to Claude Code</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              I’m Michele Toppo, the independent developer behind MyWorkspaceAI. I’m requesting sponsored access to Claude Code from Anthropic to help me develop and maintain the workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-[#090d18] border border-white/5 space-y-2">
              <div className="font-semibold text-amber-300 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>Development and maintenance</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                I would use Claude Code to trace a change across studio components, update shared types and review the resulting diff before merging.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#090d18] border border-white/5 space-y-2">
              <div className="font-semibold text-amber-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Debugging</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                When a workflow loses context or a dialog behaves differently on mobile, I would use Claude Code to isolate the failure and compare possible fixes.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#090d18] border border-white/5 space-y-2">
              <div className="font-semibold text-amber-300 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Regression testing</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                I would turn reproducible bugs into focused tests for document layouts, state transitions and keyboard navigation, then run those tests before releasing a change.
              </p>
            </div>
          </div>

          <div className="text-center pt-2">
            <a
              href="mailto:micheletoppo@gmail.com?subject=Developer%20Support%20—%20MyWorkspaceAI"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
            >
              <span>Discuss the support request</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-[11px] text-slate-400 mt-3 font-mono">
              Michele Toppo · Independent developer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
