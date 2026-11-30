import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  Users, 
  Workflow, 
  Bot, 
  CheckSquare, 
  FileText, 
  BarChart3, 
  Cpu, 
  Settings, 
  LogOut, 
  Sparkles,
  ExternalLink,
  BookOpen
} from 'lucide-react';

interface SidebarProps {
  onOpenEnquiryModal: () => void;
  onOpenReadme: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenEnquiryModal, onOpenReadme }) => {
  const { activeTab, setActiveTab, logout, user, settings } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'crm', label: 'CRM Leads', icon: Users },
    { id: 'workflows', label: 'Workflow Automation', icon: Workflow },
    { id: 'ai-assistant', label: 'AI Copilot', icon: Bot },
    { id: 'tasks', label: 'Tasks & Follow-ups', icon: CheckSquare },
    { id: 'logs', label: 'Execution Logs', icon: FileText },
    { id: 'analytics', label: 'Business Analytics', icon: BarChart3 },
    { id: 'integrations', label: 'Integrations', icon: Cpu },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-30 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/80 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-900/40">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-white tracking-wide text-lg flex items-center gap-1.5">
            Bora Flow <span className="text-emerald-400 text-xs px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/60 font-mono">AI</span>
          </h1>
          <p className="text-xs text-slate-400 truncate max-w-[140px]">{settings.companyName}</p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1.5 custom-scrollbar">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Platform Workspace
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-600/90 to-teal-600/80 text-white shadow-lg shadow-emerald-900/30 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/80'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Test Portal & Readme Actions */}
      <div className="p-3 border-t border-slate-800/80 space-y-2">
        <button
          onClick={onOpenEnquiryModal}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/50 border border-emerald-800/60 text-emerald-300 text-xs font-medium transition-all shadow-sm"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Test Customer Form</span>
        </button>

        <button
          onClick={onOpenReadme}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-medium transition-all"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Documentation & README</span>
        </button>
      </div>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950 flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden">
          <img
            src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256"}
            alt={user?.name || "User"}
            className="w-9 h-9 rounded-full object-cover border border-emerald-500/30"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-semibold text-white truncate">{user?.name || 'Alexandra Vance'}</h4>
            <p className="text-[10px] text-emerald-400 font-mono capitalize">{user?.role || 'Admin'} • {user?.businessType || 'Hotel'}</p>
          </div>
        </div>
        <button
          onClick={logout}
          title="Sign out"
          className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
