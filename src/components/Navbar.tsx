import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Search, Sparkles, ShieldCheck, CheckCircle2, RefreshCw } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiryModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiryModal }) => {
  const { activeTab, settings, leads, tasks } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Executive Overview';
      case 'crm': return 'CRM Lead Pipeline';
      case 'workflows': return 'Workflow Automation Builder';
      case 'ai-assistant': return 'Gemini AI Business Assistant';
      case 'tasks': return 'Tasks & Follow-up Management';
      case 'logs': return 'Workflow Execution Logs';
      case 'analytics': return 'Business Analytics & Reports';
      case 'integrations': return 'Integrations & API Settings';
      case 'settings': return 'Platform Settings';
      default: return 'Dashboard';
    }
  };

  const pendingTasksCount = tasks.filter(t => t.status !== 'Completed').length;
  const newLeadsCount = leads.filter(l => l.status === 'New').length;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 700);
  };

  return (
    <header className="h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 fixed top-0 right-0 left-64 z-20 px-8 flex items-center justify-between">
      {/* Title & Context */}
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-bold text-white tracking-tight">{getTabTitle()}</h2>
        <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-[11px] text-emerald-300 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>{settings.companyName} ({settings.businessType})</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Refresh simulation */}
        <button
          onClick={handleRefresh}
          className={`p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`}
          title="Refresh Data"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        {/* Quick Test Enquiry Modal Trigger */}
        <button
          onClick={onOpenEnquiryModal}
          className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-semibold shadow-lg shadow-emerald-900/30 hover:brightness-110 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Simulate Customer Enquiry</span>
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white relative transition-colors"
          >
            <Bell className="w-4 h-4" />
            {(pendingTasksCount > 0 || newLeadsCount > 0) && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-[10px] font-bold text-slate-950 flex items-center justify-center">
                {pendingTasksCount + newLeadsCount}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">System Notifications</h4>
                <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800 font-mono">Live</span>
              </div>
              <div className="py-3 space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
                {newLeadsCount > 0 && (
                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                    <Sparkles className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-white">{newLeadsCount} New Lead{newLeadsCount > 1 ? 's' : ''} Awaiting Review</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">AI enrichment workflow successfully completed.</p>
                    </div>
                  </div>
                )}
                {pendingTasksCount > 0 && (
                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-white">{pendingTasksCount} Pending Follow-up Task{pendingTasksCount > 1 ? 's' : ''}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Assigned to team members.</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-white">Gemini AI Engine Connected</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Server proxy running smoothly (model: gemini-4-hydrogen).</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowNotifications(false)}
                className="w-full mt-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-medium transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
