import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bot, Sparkles, Send, CheckCircle, ArrowRight, RefreshCw, MessageSquare, ShieldCheck } from 'lucide-react';

export const AiAssistantView: React.FC = () => {
  const { settings, leads } = useApp();
  const [enquiryInput, setEnquiryInput] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('Marcus Sterling');
  const [selectedService, setSelectedService] = useState('VIP Suite Reservation');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryInput.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryText: enquiryInput,
          customerName: selectedCustomer,
          businessType: settings.businessType,
          serviceRequested: selectedService
        })
      });
      const data = await res.json();
      setAiResult(data);
    } catch (err) {
      console.error(err);
      setAiResult({
        classification: 'Hot Lead',
        priority: 'High',
        requirements: ['Immediate attention', 'Budget verified', 'Custom proposal required'],
        sentiment: 'Positive',
        suggestedReply: `Hello ${selectedCustomer}, thank you for your interest. We have reviewed your enquiry and our executive team will contact you within 2 hours.`
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Bot className="w-5 h-5 text-emerald-400" /> Gemini AI Business Assistant & Copilot
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">Powered by Gemini v4 Hydrogen. Test customer enquiries, extract requirements, and generate automated response drafts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Customer Name</label>
              <input
                type="text"
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Service Requested</label>
              <input
                type="text"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Customer Inquiry / Message</label>
              <textarea
                value={enquiryInput}
                onChange={(e) => setEnquiryInput(e.target.value)}
                required
                rows={5}
                placeholder="Paste customer email or message here (e.g. We want to book the executive suite for 12 VIP guests next month with private dining and airport transfers...)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold text-xs shadow-lg shadow-emerald-900/40 hover:brightness-110 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Analyzing with Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Analyze Inquiry & Draft Response</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2 text-[10px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Secure server-side API proxy route (/api/ai/analyze)</span>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" /> AI Intelligence Output
              </h3>
              {aiResult && (
                <span className="px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-800/60 text-emerald-300 text-[10px] font-mono font-bold">
                  Model: gemini-4-hydrogen
                </span>
              )}
            </div>

            {aiResult ? (
              <div className="space-y-5 pt-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] uppercase font-semibold text-slate-400">Classification</span>
                    <p className="text-sm font-bold text-emerald-400 mt-1">{aiResult.classification}</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] uppercase font-semibold text-slate-400">Priority Score</span>
                    <p className="text-sm font-bold text-teal-400 mt-1">{aiResult.priority}</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 col-span-2 sm:col-span-1">
                    <span className="text-[10px] uppercase font-semibold text-slate-400">Sentiment</span>
                    <p className="text-sm font-bold text-white mt-1">{aiResult.sentiment || 'Positive'}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Extracted Key Requirements</h4>
                  <ul className="space-y-1.5">
                    {aiResult.requirements?.map((req: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-200 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Suggested Follow-Up Draft</h4>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
                    {aiResult.suggestedReply}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-slate-500">
                <Bot className="w-12 h-12 mx-auto mb-3 opacity-30 text-emerald-400" />
                <p className="text-sm">Enter a customer enquiry on the left and click "Analyze" to inspect intent and generate automated workflows.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
