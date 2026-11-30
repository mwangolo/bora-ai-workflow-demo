import React from 'react';
import { BookOpen, X, Sparkles, Terminal, ShieldCheck } from 'lucide-react';

interface ReadmeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReadmeModal: React.FC<ReadmeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Bora Flow AI • Documentation & README</h3>
              <p className="text-[10px] text-slate-400">Bora Systems Enterprise Workflow Automation Platform</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300 leading-relaxed custom-scrollbar">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" /> Overview
            </h4>
            <p>
              Bora Flow AI is a general-purpose AI business workflow automation platform built for restaurants, hotels, retail shops, real estate agencies, consultants, and service providers worldwide. Developed for Bora Systems using React 19, TypeScript, Vite, Tailwind CSS v4, and Express backend with secure Gemini AI SDK integration.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" /> Installation & Development
            </h4>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-emerald-400 space-y-1">
              <p># Install dependencies</p>
              <p className="text-slate-300">npm install</p>
              <p className="pt-2"># Run development server (Express + Vite)</p>
              <p className="text-slate-300">npm run dev</p>
              <p className="pt-2"># Production Build</p>
              <p className="text-slate-300">npm run build</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Environment Variables
            </h4>
            <p>
              Create a <code className="text-emerald-400 font-mono">.env</code> file in the root directory:
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-slate-300 space-y-1">
              <p>GEMINI_API_KEY="your_gemini_api_key_here"</p>
              <p>PORT=3000</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white">Cloudflare Pages & Workers Deployment</h4>
            <p>
              Bora Flow AI is fully configured for Cloudflare Pages deployment with server-side API proxy routes. Build output is generated in <code className="text-emerald-400 font-mono">dist/</code> via <code className="text-emerald-400 font-mono">npm run build</code>.
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-xs shadow-lg shadow-emerald-900/40"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
