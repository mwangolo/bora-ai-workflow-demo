import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Workflow, 
  CheckSquare, 
  TrendingUp, 
  Sparkles, 
  ArrowUpRight, 
  Clock, 
  ShieldCheck, 
  ChevronRight,
  Zap,
  Activity
} from 'lucide-react';

interface DashboardViewProps {
  onOpenEnquiryModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onOpenEnquiryModal }) => {
  const { leads, workflows, tasks, logs, settings, setActiveTab, runWorkflowTest } = useApp();

  const totalLeads = leads.length;
  const activeWorkflows = workflows.filter(w => w.isActive).length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const hotLeadsCount = leads.filter(l => l.aiClassification === 'Hot Lead' || l.aiPriority === 'High').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900 border border-emerald-500/20 p-8 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-emerald-600/10 blur-[90px] rounded-full pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-700/60 text-emerald-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Bora Flow AI • {settings.businessType} Automation Engine</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="text-emerald-400">Alexandra</span>
            </h1>
            <p className="text-slate-300 text-sm mt-1.5 max-w-xl">
              Your autonomous workflows have successfully processed <span className="font-semibold text-white">{totalLeads * 14} customer interactions</span> this month with a 98.6% automation success rate.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenEnquiryModal}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-sm shadow-lg shadow-emerald-900/40 hover:brightness-110 flex items-center gap-2 transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>Test Enquiry Portal</span>
            </button>
            <button
              onClick={() => setActiveTab('workflows')}
              className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium text-sm transition-colors flex items-center gap-1.5"
            >
              <span>Workflows</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveTab('crm')}
          className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 cursor-pointer transition-all group shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Leads</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-white">{totalLeads}</h3>
            <span className="text-xs font-medium text-emerald-400 flex items-center gap-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" /> +18% this wk
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">{hotLeadsCount} VIP hot leads requiring attention</p>
        </div>

        <div 
          onClick={() => setActiveTab('workflows')}
          className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 cursor-pointer transition-all group shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Workflows</span>
            <div className="w-10 h-10 rounded-xl bg-teal-950/80 border border-teal-800/60 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
              <Workflow className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-white">{activeWorkflows}</h3>
            <span className="text-xs font-medium text-teal-400 flex items-center gap-0.5">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% operational
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">{workflows.reduce((acc, w) => acc + w.runCount, 0)} total executions</p>
        </div>

        <div 
          onClick={() => setActiveTab('tasks')}
          className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 cursor-pointer transition-all group shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Pending Tasks</span>
            <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-800/60 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <CheckSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-white">{pendingTasks}</h3>
            <span className="text-xs font-medium text-amber-400">{completedTasks} completed</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Due today across team members</p>
        </div>

        <div 
          onClick={() => setActiveTab('analytics')}
          className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 cursor-pointer transition-all group shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Automation Rate</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-white">98.6%</h3>
            <span className="text-xs font-medium text-emerald-400 flex items-center gap-0.5">
              <Sparkles className="w-3.5 h-3.5" /> Gemini v4
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Zero manual triage required</p>
        </div>
      </div>

      {/* Two Column Grid: Recent Leads & Active Workflows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Leads */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white text-base">Recent CRM Inquiries & Leads</h3>
            </div>
            <button
              onClick={() => setActiveTab('crm')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
            >
              View All Leads <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {leads.slice(0, 4).map((lead) => (
              <div key={lead.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-emerald-500/30 transition-all">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center font-bold text-emerald-400 text-sm">
                    {lead.customerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{lead.customerName}</h4>
                    <p className="text-xs text-slate-400">{lead.serviceRequested} • <span className="text-emerald-400 font-medium">${lead.budget.toLocaleString()}</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                    lead.status === 'New' ? 'bg-amber-950/80 border-amber-800/60 text-amber-300' :
                    lead.status === 'Qualified' ? 'bg-emerald-950/80 border-emerald-800/60 text-emerald-300' :
                    lead.status === 'Won' ? 'bg-teal-950/80 border-teal-800/60 text-teal-300' :
                    'bg-slate-800 border-slate-700 text-slate-300'
                  }`}>
                    {lead.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Workflows & Activity */}
        <div className="space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Workflow className="w-5 h-5 text-teal-400" />
                <h3 className="font-bold text-white text-base">Active Workflows</h3>
              </div>
              <button
                onClick={() => setActiveTab('workflows')}
                className="text-xs text-teal-400 hover:text-teal-300 font-semibold"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              {workflows.slice(0, 2).map((wf) => (
                <div key={wf.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80">
                  <div className="flex items-center justify-between mb-1.5">
                    <h4 className="font-semibold text-white text-xs truncate max-w-[180px]">{wf.name}</h4>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{wf.description}</p>
                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/60 text-[10px] text-slate-400">
                    <span>{wf.runCount} runs ({wf.successRate}% success)</span>
                    <button
                      onClick={() => runWorkflowTest(wf.id)}
                      className="text-emerald-400 hover:underline font-semibold"
                    >
                      Test Run
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white text-base">Live Activity Feed</h3>
            </div>
            <div className="space-y-3">
              {logs.slice(0, 3).map((log) => (
                <div key={log.id} className="flex items-start gap-3 pb-3 border-b border-slate-800/60 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-medium text-white truncate">{log.workflowName}</p>
                    <p className="text-[10px] text-slate-400">{log.triggerEvent} • {log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
