import React from 'react';
import { useApp } from '../context/AppContext';
import { FileText, CheckCircle2, Clock, ShieldCheck, Terminal } from 'lucide-react';

export const LogsView: React.FC = () => {
  const { logs } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-400" /> Automation History & Execution Logs
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">Real-time trace logs of workflow steps, webhook events, and Gemini AI processing durations.</p>
      </div>

      {/* Logs Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="p-4">Timestamp</th>
                <th className="p-4">Workflow Name</th>
                <th className="p-4">Trigger Event</th>
                <th className="p-4">Steps Executed</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs text-slate-300">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-500">
                    No execution logs recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-950/40 transition-colors">
                    <td className="p-4 font-mono text-slate-400 whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="p-4 font-bold text-white">
                      {log.workflowName}
                    </td>
                    <td className="p-4 text-slate-300">
                      {log.triggerEvent}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {log.stepsExecuted.map((step, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] text-slate-300 font-mono">
                            {step}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 font-mono text-emerald-400 whitespace-nowrap">
                      {log.durationMs}ms
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold border bg-emerald-950/80 border-emerald-800/60 text-emerald-300 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
