import React, { useState } from 'react';
import {
  Dumbbell,
  Layout,
  Clapperboard,
  Share2,
  Code2,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { FEATURES_DATA, type FeatureCard } from '../data/platformData';
import { FeatureInspectModal } from './FeatureInspectModal';

export const WhatYouCanDo: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<FeatureCard | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dumbbell': return <Dumbbell className="w-5 h-5 text-emerald-400" />;
      case 'Layout': return <Layout className="w-5 h-5 text-cyan-400" />;
      case 'Clapperboard': return <Clapperboard className="w-5 h-5 text-purple-400" />;
      case 'Share2': return <Share2 className="w-5 h-5 text-pink-400" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-amber-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-yellow-400" />;
      default: return <Sparkles className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-[#0a0e1a]">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            What You Can Do with
            <span className="block text-gradient-cyan">MyWorkspaceAI</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Open a studio to try a sample workflow. Each example runs in your browser using synthetic data.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {FEATURES_DATA.map((feat) => (
            <article key={feat.id} className="relative p-6 rounded-2xl glass-panel flex flex-col justify-between border border-white/10 hover:border-cyan-500/50 focus-within:border-cyan-400">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getIcon(feat.iconName)}
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
                    {feat.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{feat.title}</h3>
                  <div className="text-xs font-mono text-cyan-400 mt-0.5">{feat.subtitle}</div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {feat.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  {feat.bullets.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Click to Inspect ${feat.title}`}
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  setSelectedFeature(feat);
                }}
                className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-cyan-300 after:absolute after:inset-0 after:rounded-2xl"
              >
                Click to Inspect
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
      {selectedFeature && (
        <FeatureInspectModal feature={selectedFeature} onClose={() => setSelectedFeature(null)} />
      )}
    </section>
  );
};
