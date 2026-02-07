import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  Target, 
  Zap,
  ChevronRight,
  BarChart3 // Added this missing import
} from 'lucide-react';

const DashboardHome = () => {
  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* 👑 Executive Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-[var(--color-blue-primary)] uppercase tracking-tight">
            Portfolio <span className="text-[var(--color-gold-primary)]">Intelligence</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium">Market Analysis: <span className="text-emerald-500 font-bold uppercase tracking-widest text-[10px] ml-2">Bullish</span> • Last Neural Sync: 2 mins ago</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all">
            Download Report
          </button>
          <button className="px-5 py-2.5 bg-[var(--color-blue-primary)] text-[var(--color-gold-primary)] rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-all border border-[var(--color-gold-primary)]/20">
            Execute Optimization
          </button>
        </div>
      </div>

      {/* 📊 Wealth Snapshot Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Net Worth', val: '$1,248,500', change: '+12.5%', trend: 'up', icon: <Wallet /> },
          { label: 'Neural Alpha (Savings)', val: '$14,200', change: '+8.2%', trend: 'up', icon: <Zap /> },
          { label: 'Monthly Burn', val: '$8,400', change: '-2.1%', trend: 'down', icon: <TrendingUp /> },
          { label: 'Investment Goal', val: '84%', change: 'On Track', trend: 'neutral', icon: <Target /> },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            variants={item}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-50 rounded-2xl text-[var(--color-blue-primary)] group-hover:bg-[var(--color-gold-primary)] group-hover:text-white transition-colors">
                {stat.icon}
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${
                stat.trend === 'up' ? 'text-emerald-500' : stat.trend === 'down' ? 'text-rose-500' : 'text-slate-400'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
                {stat.change}
              </div>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-[var(--color-blue-primary)] tracking-tighter">{stat.val}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 🤖 Neural Optimization Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
              <h3 className="font-black text-[var(--color-blue-primary)] uppercase text-xs tracking-[0.2em] flex items-center gap-3">
                <Zap size={18} className="text-[var(--color-gold-primary)]" /> AI Optimization Recommendations
              </h3>
              <span className="bg-blue-50 text-[var(--color-blue-primary)] px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">3 New Insights</span>
            </div>
            <div className="p-4 space-y-2">
              {[
                { title: 'Redundant Subscription Detected', desc: 'Neural analysis found two active streaming services. Potential annual saving: $180.', action: 'Cancel Duplicate' },
                { title: 'Tax Alpha Opportunity', desc: 'Shift $4,500 to your municipal bond sub-account to reduce tax exposure.', action: 'Execute Shift' },
                { title: 'Market Volatility Warning', desc: 'Discretionary spending in "Luxury" is up 14%. Adjusting burn-rate forecast.', action: 'Review Budget' },
              ].map((opt, i) => (
                <div key={i} className="group flex items-center justify-between p-5 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-[var(--color-blue-primary)]">{opt.title}</h4>
                    <p className="text-xs text-slate-500 max-w-md leading-relaxed">{opt.desc}</p>
                  </div>
                  <button className="flex items-center gap-2 text-[var(--color-gold-primary)] font-black text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all whitespace-nowrap">
                    {opt.action} <ChevronRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 💳 Recent Capital Movements */}
        <div className="space-y-6">
          <div className="bg-[var(--color-blue-primary)] rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden h-full">
             <div className="relative z-10">
               <h3 className="font-black uppercase text-xs tracking-[0.3em] text-[var(--color-gold-primary)] mb-8">Recent Ledger</h3>
               <div className="space-y-7">
                 {[
                   { name: 'Apple Store', type: 'Technology', amt: '-$1,299' },
                   { name: 'Stripe Payout', type: 'Revenue', amt: '+$8,400' },
                   { name: 'Zurich Insurance', type: 'Fixed', amt: '-$450' },
                   { name: 'Tesla Motors', type: 'Automotive', amt: '-$850' },
                 ].map((tx, i) => (
                   <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                     <div>
                       <p className="font-bold text-sm tracking-tight">{tx.name}</p>
                       <p className="text-[9px] text-blue-100/40 uppercase font-black tracking-widest mt-1">{tx.type}</p>
                     </div>
                     <p className={`font-black text-sm tracking-tighter ${tx.amt.includes('+') ? 'text-[var(--color-gold-primary)]' : 'text-white'}`}>
                       {tx.amt}
                     </p>
                   </div>
                 ))}
               </div>
               <button className="w-full mt-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                 View Full Ledger
               </button>
             </div>
             {/* 🛠 FIXED: The background decoration now uses the correctly imported BarChart3 */}
             <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
                <BarChart3 size={220} strokeWidth={1} />
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardHome;