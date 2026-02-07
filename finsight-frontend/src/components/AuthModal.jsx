import React, { useState } from 'react';
import { X, Lock, Mail, User, ArrowRight, ShieldCheck, BrainCircuit } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialMode = 'login', onAuthSuccess }) => {
  const [mode, setMode] = useState(initialMode); // 'login' or 'signup'

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[var(--color-blue-primary)]/80 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        
        {/* Left Side: Branding/Trust (Visible on Desktop) */}
        <div className="hidden md:flex md:w-5/12 bg-[var(--color-blue-primary)] p-12 flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <BrainCircuit className="absolute -right-10 -bottom-10 w-64 h-64" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-[var(--color-gold-primary)] p-1.5 rounded text-[var(--color-blue-primary)]">
                <ShieldCheck size={24} />
              </div>
              <span className="text-xl font-bold italic">FinScale</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight mb-4">
              {mode === 'login' ? 'Welcome Back to Excellence.' : 'Join the Financial Elite.'}
            </h2>
            <p className="text-blue-100/70 text-sm leading-relaxed">
              {mode === 'login' 
                ? 'Your AI-optimized portfolio is waiting. Securely access your insights.' 
                : 'Start your journey toward automated wealth optimization and institutional-grade analytics.'}
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-xs font-semibold text-[var(--color-gold-primary)] uppercase tracking-widest">
            <Lock size={14} /> 256-Bit Encrypted Session
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="flex-1 p-8 md:p-12 relative">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
          >
            <X size={20} />
          </button>

          <div className="max-w-sm mx-auto">
            <h3 className="text-2xl font-bold text-[var(--color-blue-primary)] mb-2">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </h3>
            <p className="text-slate-500 text-sm mb-8">
              {mode === 'login' ? 'Enter your credentials to access FinScale AI.' : 'Register to start optimizing your budget today.'}
            </p>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onAuthSuccess(); }}>
              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--color-gold-primary)] focus:border-transparent outline-none transition-all text-sm"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--color-gold-primary)] focus:border-transparent outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="text-xs font-bold text-slate-400 uppercase">Password</label>
                  {mode === 'login' && <button className="text-[10px] font-bold text-[var(--color-blue-secondary)] hover:underline uppercase">Forgot?</button>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[var(--color-gold-primary)] focus:border-transparent outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <button className="w-full bg-[var(--color-blue-primary)] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[var(--color-blue-secondary)] transition-all mt-6 shadow-xl shadow-blue-900/10 group">
                {mode === 'login' ? 'Access Account' : 'Initialize Profile'} 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-8 text-center text-sm">
              <span className="text-slate-400">
                {mode === 'login' ? "Don't have an account?" : "Already an elite member?"}
              </span>
              <button 
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="ml-2 font-bold text-[var(--color-blue-primary)] hover:text-[var(--color-gold-primary)] transition-colors"
              >
                {mode === 'login' ? 'Sign Up' : 'Log In'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;