import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Shield, Lock, Mail, ArrowRight, Building2, Utensils, Hotel, Home, Briefcase, ShoppingBag } from 'lucide-react';
import { BusinessType } from '../types';

export const LoginScreen: React.FC = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('alexandra@borasystems.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedRole, setSelectedRole] = useState<'Admin' | 'Manager' | 'Agent'>('Admin');
  const [selectedBusinessType, setSelectedBusinessType] = useState<BusinessType>('Hotel');
  const [companyName, setCompanyName] = useState('Bora Grand Hotel & Spa');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, selectedRole, selectedBusinessType, companyName);
  };

  const handleDemoSignIn = (type: BusinessType, name: string, userEmail: string, roleName: 'Admin' | 'Manager' | 'Agent') => {
    setEmail(userEmail);
    setSelectedBusinessType(type);
    setCompanyName(name);
    setSelectedRole(roleName);
    login(userEmail, roleName, type, name);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-teal-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md z-10">
        {/* Logo Header */}
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 items-center justify-center shadow-2xl shadow-emerald-900/50 mb-4 border border-emerald-400/30">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Bora Flow <span className="text-emerald-400 font-mono">AI</span></h1>
          <p className="text-xs text-slate-400 mt-1">Autonomous AI Workflow Automation for Global Businesses</p>
        </div>

        {/* Auth Card */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-black/80">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Password (JWT Secured)</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="••••••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white font-semibold text-sm shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2 transition-all"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-800">
            <p className="text-center text-xs text-slate-400 mb-3 font-medium">Or Launch Instant Demo Mode:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleDemoSignIn('Hotel', 'Bora Grand Hotel & Spa', 'alexandra@borasystems.ai', 'Admin')}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-800/60 text-xs text-slate-300 transition-all text-left"
              >
                <Hotel className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="truncate">
                  <p className="font-medium text-white truncate">Hotel & Resort</p>
                  <p className="text-[10px] text-slate-400">Alexandra V.</p>
                </div>
              </button>

              <button
                onClick={() => handleDemoSignIn('Restaurant', 'Le Petit Bistro & Wine Bar', 'julian@lepetitbistro.fr', 'Manager')}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-800/60 text-xs text-slate-300 transition-all text-left"
              >
                <Utensils className="w-4 h-4 text-teal-400 shrink-0" />
                <div className="truncate">
                  <p className="font-medium text-white truncate">Restaurant</p>
                  <p className="text-[10px] text-slate-400">Chef Julian</p>
                </div>
              </button>

              <button
                onClick={() => handleDemoSignIn('Real Estate', 'Sterling Luxury Real Estate', 'marcus@sterlingrealty.com', 'Admin')}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-800/60 text-xs text-slate-300 transition-all text-left"
              >
                <Home className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="truncate">
                  <p className="font-medium text-white truncate">Real Estate</p>
                  <p className="text-[10px] text-slate-400">Marcus S.</p>
                </div>
              </button>

              <button
                onClick={() => handleDemoSignIn('Consulting', 'Rostova AI Advisory', 'helena@rostova.ai', 'Manager')}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-800/60 text-xs text-slate-300 transition-all text-left"
              >
                <Briefcase className="w-4 h-4 text-teal-400 shrink-0" />
                <div className="truncate">
                  <p className="font-medium text-white truncate">Consulting</p>
                  <p className="text-[10px] text-slate-400">Dr. Helena</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 text-xs text-slate-400 flex items-center justify-center gap-2">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>Secure JWT Authentication • Powered by Bora Systems AI</span>
        </div>
      </div>
    </div>
  );
};
