import React, { useState } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Code2,
  ExternalLink
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState('');

  const founderEmail = "micheletoppo@gmail.com";
  const githubProfile = "https://github.com/micheletoppo";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(founderEmail);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Select the email address above to copy it manually.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#070b14]">
      {/* Background radial accent */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Communication</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Connect with the Founder
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Contact Michele Toppo to discuss the architecture, a studio workflow or the request for sponsored Claude Code access.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Email Card */}
          <div className="p-8 rounded-2xl glass-panel border border-white/10 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Direct Founder Email</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Email Michele with questions about the project or the support request.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#090f1d] border border-white/5 flex items-center justify-between text-xs font-mono text-emerald-300">
                <span className="break-all select-all">{founderEmail}</span>
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors ml-2"
                  title="Copy email address"
                >
                  {copyStatus === "Email address copied." ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <p role="status" className="text-xs text-slate-300">{copyStatus}</p>
              <a
                href={`mailto:${founderEmail}?subject=MyWorkspaceAI%20Inquiry`}
                className="w-full py-3 rounded-xl font-semibold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Compose email</span>
              </a>
            </div>
          </div>

          {/* GitHub & Repository Card */}
          <div className="p-8 rounded-2xl glass-panel border border-white/10 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-6">
                {/* Custom GitHub SVG */}
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Developer profile</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Find Michele on GitHub. For a walkthrough of the private application, contact him by email.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#090f1d] border border-white/5 text-xs font-mono text-slate-400 flex items-center justify-between">
                <span>github.com/micheletoppo</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">GitHub</span>
              </div>

              <a
                href={githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl font-semibold text-xs bg-white/10 hover:bg-white/15 text-white flex items-center justify-center gap-2 transition-all border border-white/10"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>View GitHub Profile</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Live Status Badge */}
        <div className="max-w-xl mx-auto p-4 rounded-xl glass-panel border border-white/10 text-center font-mono text-xs text-slate-400 flex flex-wrap items-center justify-center gap-4">
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Demonstration Node: mwa-demo.duckdns.org</span>
          </span>
          <span className="text-slate-400">•</span>
          <span>Independently Built</span>
          <span className="text-slate-400">•</span>
          <span>Public demo</span>
        </div>
      </div>
    </section>
  );
};
