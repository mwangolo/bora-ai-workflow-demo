import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Workflow as WorkflowIcon, 
  Play, 
  Plus, 
  CheckCircle, 
  Sparkles, 
  Zap, 
  Layers, 
  ArrowRight, 
  Power,
  Trash2,
  X
} from 'lucide-react';

export const WorkflowBuilderView: React.FC = () => {
  const { workflows, toggleWorkflow, addWorkflow, deleteWorkflow, runWorkflowTest } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New workflow state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [trigger, setTrigger] = useState('New lead submitted');
  const [condition, setCondition] = useState('Budget > $3,000');
  const [action, setAction] = useState('Classify lead via AI & Create task');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    addWorkflow({
      name,
      description,
      trigger,
      condition,
      action,
      isActive: true
    });
    setName('');
    setDescription('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <WorkflowIcon className="w-5 h-5 text-emerald-400" /> Workflow Automation Builder
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Design autonomous triggers, AI conditions, and multi-channel actions.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-xs shadow-lg shadow-emerald-900/40 hover:brightness-110 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Build New Workflow</span>
        </button>
      </div>

      {/* Workflows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workflows.map((wf) => (
          <div key={wf.id} className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/5 blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{wf.name}</h3>
                    <p className="text-[10px] text-emerald-400 font-mono">
                      {wf.runCount} executions • {wf.successRate}% success rate
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleWorkflow(wf.id)}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold border flex items-center gap-1.5 transition-all ${
                      wf.isActive
                        ? 'bg-emerald-950/80 border-emerald-800/60 text-emerald-300 shadow-sm shadow-emerald-900/20'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    <Power className="w-3 h-3" />
                    <span>{wf.isActive ? 'Active' : 'Paused'}</span>
                  </button>
                  <button
                    onClick={() => deleteWorkflow(wf.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 mt-2">{wf.description}</p>

              {/* Steps Flow Display */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center text-[10px] font-bold">1</span>
                  <span className="text-slate-400 font-medium">Trigger:</span>
                  <span className="text-white font-semibold">{wf.trigger}</span>
                </div>
                <div className="w-0.5 h-3 bg-slate-800 ml-2.5" />
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-teal-950 text-teal-400 border border-teal-800 flex items-center justify-center text-[10px] font-bold">2</span>
                  <span className="text-slate-400 font-medium">Condition:</span>
                  <span className="text-white font-semibold">{wf.condition}</span>
                </div>
                <div className="w-0.5 h-3 bg-slate-800 ml-2.5" />
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-purple-950 text-purple-400 border border-purple-800 flex items-center justify-center text-[10px] font-bold">3</span>
                  <span className="text-slate-400 font-medium">Action:</span>
                  <span className="text-white font-semibold">{wf.action}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-mono text-[10px]">Last run: {wf.lastRun || 'Never'}</span>
              <button
                onClick={() => runWorkflowTest(wf.id)}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>Test Run</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Workflow Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <WorkflowIcon className="w-4 h-4 text-emerald-400" /> Create Autonomous Workflow
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 pt-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Workflow Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="e.g. VIP Concierge Auto-Responder"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={2}
                  placeholder="What does this workflow automate?"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Trigger Event</label>
                <select
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="New lead submitted">New lead submitted</option>
                  <option value="Form received">Form received</option>
                  <option value="Task created">Task created</option>
                  <option value="Status changed">Status changed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Condition Rule</label>
                <input
                  type="text"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  required
                  placeholder="e.g. Budget > $5,000 OR Priority = High"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Action Handler</label>
                <select
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Classify lead via AI & Create task">Classify lead via AI & Create task</option>
                  <option value="Prepare email & Update status">Prepare email & Update status</option>
                  <option value="Generate AI summary & Send WhatsApp">Generate AI summary & Send WhatsApp</option>
                  <option value="Save lead & Assign manager">Save lead & Assign manager</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-medium text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-xs font-semibold text-white shadow-lg shadow-emerald-900/40 hover:brightness-110"
                >
                  Save Workflow
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
