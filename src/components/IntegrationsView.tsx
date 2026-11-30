import React from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, Sparkles, Database, MessageSquare, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const IntegrationsView: React.FC = () => {
  const { integrations, toggleIntegration } = useApp();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return Sparkles;
      case 'Database': return Database;
      case 'MessageSquare': return MessageSquare;
      default: return Mail;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Cpu className="w-5 h-5 text-emerald-400" /> Platform Integrations & API Connectors
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">Manage connected services including Firebase, Gemini AI, WhatsApp Business, and SMTP Email gateways.</p>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrations.map((int) => {
          const Icon = getIcon(int.iconName);
          const isConnected = int.status === 'Connected';
          return (
            <div key={int.id} className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-950 to-teal-950 border border-emerald-800/60 flex items-center justify-center text-emerald-400 shadow-lg">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">{int.name}</h3>
                      <p className="text-[10px] text-emerald-400 font-mono">{int.category}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${
                    isConnected
                      ? 'bg-emerald-950/80 border-emerald-800/60 text-emerald-300'
                      : 'bg-teal-950/80 border-teal-800/60 text-teal-300'
                  }`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{int.status}</span>
                  </span>
                </div>

                <p className="text-xs text-slate-300 mt-3">{int.description}</p>
                <p className="text-[10px] text-slate-500 mt-2 font-mono">{int.lastSynced}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Secure TLS Encryption</span>
                <button
                  onClick={() => toggleIntegration(int.id)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
                >
                  {isConnected ? 'Simulate Disconnect' : 'Connect Integration'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
