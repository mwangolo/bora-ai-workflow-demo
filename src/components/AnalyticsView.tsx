import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, TrendingUp, DollarSign, Users, Sparkles, CheckCircle2 } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { leads, workflows, settings } = useApp();

  const totalBudget = leads.reduce((acc, l) => acc + l.budget, 0);
  const wonLeads = leads.filter(l => l.status === 'Won').length;
  const conversionRate = leads.length > 0 ? ((wonLeads / leads.length) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-emerald-400" /> Business Analytics & Pipeline Reports
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">Real-time revenue forecast, lead conversion metrics, and workflow efficiency reports for {settings.companyName}.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Pipeline Value</span>
            <DollarSign className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="text-3xl font-extrabold text-white">${totalBudget.toLocaleString()}</h3>
          <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5" /> +24% projected growth Q4
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Lead Conversion Rate</span>
            <Users className="w-5 h-5 text-teal-400" />
          </div>
          <h3 className="text-3xl font-extrabold text-white">{conversionRate}%</h3>
          <p className="text-xs text-teal-400 mt-1 flex items-center gap-1 font-medium">
            <Sparkles className="w-3.5 h-3.5" /> AI automated follow-up boost
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Workflows Executed</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="text-3xl font-extrabold text-white">{workflows.reduce((acc, w) => acc + w.runCount, 0)}</h3>
          <p className="text-xs text-slate-400 mt-1">98.6% zero-error execution rate</p>
        </div>
      </div>

      {/* Breakdown by Status */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white">Lead Pipeline Distribution by Stage</h3>
        
        <div className="space-y-3">
          {['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'].map((stage) => {
            const count = leads.filter(l => l.status === stage).length;
            const percentage = leads.length > 0 ? (count / leads.length) * 100 : 0;
            return (
              <div key={stage} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300">{stage}</span>
                  <span className="font-mono text-slate-400">{count} leads ({percentage.toFixed(0)}%)</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500" 
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
