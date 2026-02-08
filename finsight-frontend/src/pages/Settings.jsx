import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  ShieldCheck, 
  Bell, 
  Cpu, 
  Fingerprint, 
  Key, 
  Globe,
  ChevronRight
} from 'lucide-react';

const Settings = () => {
  const sections = [
    {
      title: "Identity & Access",
      items: [
        { icon: <User size={20} />, label: "Profile Sovereignty", desc: "Manage institutional identifiers" },
        { icon: <Fingerprint size={20} />, label: "Biometric Handshake", desc: "Active on Zurich Terminal" },
      ]
    },
    {
      title: "Neural Security",
      items: [
        { icon: <ShieldCheck size={20} />, label: "Zero-Knowledge Encryption", desc: "AES-256 Protocol active" },
        { icon: <Key size={20} />, label: "MPC Key Management", desc: "Multi-party computation enabled" },
      ]
    },
    {
      title: "Global Connectivity",
      items: [
        { icon: <Globe size={20} />, label: "Institutional APIs", desc: "Connect to Goldman, Vanguard, etc." },
        { icon: <Bell size={20} />, label: "Intelligence Alerts", desc: "Real-time tax alpha notifications" },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      {/* 🏛️ Header */}
      <div>
        <h2 className="text-3xl font-black text-[var(--color-blue-primary)] uppercase tracking-tight">
          System Configuration
        </h2>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
          Manage your sovereign wealth ecosystem
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {sections.map((section, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-gold-primary)] px-2">
              {section.title}
            </h3>
            
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
              {section.items.map((item, i) => (
                <button 
                  key={i} 
                  className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-none group text-left"
                >
                  <div className="flex items-center gap-5">
                    <div className="p-3 bg-slate-50 rounded-2xl text-[var(--color-blue-primary)] group-hover:bg-[var(--color-blue-primary)] group-hover:text-[var(--color-gold-primary)] transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[var(--color-blue-primary)] uppercase tracking-tight">
                        {item.label}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-[var(--color-gold-primary)] transition-colors" />
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 🤖 Neural Status Card */}
      <div className="bg-[var(--color-blue-primary)] rounded-[2.5rem] p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
              <Cpu className="text-[var(--color-gold-primary)] animate-pulse" size={32} />
            </div>
            <div>
              <p className="text-white font-bold uppercase tracking-widest text-sm">Neural Engine Active</p>
              <p className="text-blue-100/40 text-[9px] font-black uppercase tracking-[0.2em] mt-1 italic">
                Scanning for Tax Alpha in 45 Jurisdictions...
              </p>
            </div>
          </div>
          <button className="px-8 py-3 bg-[var(--color-gold-primary)] text-[var(--color-blue-primary)] rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform shadow-lg">
            Re-Sync System
          </button>
        </div>
        
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[80px] rounded-full -mr-20 -mt-20" />
      </div>
    </div>
  );
};

export default Settings;