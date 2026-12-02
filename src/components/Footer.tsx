import React from 'react';
import {
  ArrowUp,
  HeartHandshake
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <footer className="bg-[#050812] border-t border-white/10 py-16 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center p-1">
                <img src="/icon-192.png" alt="MyWorkspaceAI" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-lg text-white">MyWorkspaceAI</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                LIVE
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              An independently developed intelligent personal workspace for coaching, creation, automation and everyday productivity.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-mono uppercase text-white font-semibold tracking-wider mb-3">Navigation</h4>
            <div className="flex flex-col space-y-2 text-xs text-slate-400">
              <a href="#workspace" className="hover:text-emerald-400 transition-colors">The Workspace</a>
              <a href="#features" className="hover:text-emerald-400 transition-colors">What You Can Do</a>
              <a href="#journey" className="hover:text-emerald-400 transition-colors">Project Overview</a>
              <a href="#support" className="hover:text-emerald-400 transition-colors">Support the Project</a>
              <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
            </div>
          </div>

          {/* Developer Support */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-mono uppercase text-white font-semibold tracking-wider mb-3">Project Status</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <a href="#support" className="text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-1.5 font-medium">
                <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
                <span>Developer Support &amp; Claude Code Application</span>
              </a>
              <p className="text-[11px] text-slate-400 leading-normal">
                Independently built software seeking professional developer tooling and collaboration.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div>
            © {new Date().getFullYear()} MyWorkspaceAI. Developed by Michele Toppo.
          </div>

          <div className="flex items-center gap-4">
            <span>Static Distribution: mwa-demo.duckdns.org</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all flex items-center gap-1"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
