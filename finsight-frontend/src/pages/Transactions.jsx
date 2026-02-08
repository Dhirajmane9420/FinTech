import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Filter, 
  Download,
  Globe,
  ShieldCheck
} from 'lucide-react';

const Transactions = () => {
  // Mock data for the "1%" aesthetic
  const transactions = [
    { id: 'TX-9901', name: 'Goldman Sachs Custody', type: 'Investment', amount: '+ $125,000.00', date: 'Feb 08, 2026', status: 'Cleared' },
    { id: 'TX-9902', name: 'Zurich Real Estate Tax', type: 'Tax Alpha', amount: '- $12,450.00', date: 'Feb 07, 2026', status: 'Optimized' },
    { id: 'TX-9903', name: 'Art Basel Acquisition', type: 'Collectibles', amount: '- $450,000.00', date: 'Feb 05, 2026', status: 'Verified' },
    { id: 'TX-9904', name: 'Vanguard Treasury Yield', type: 'Dividend', amount: '+ $8,200.50', date: 'Feb 03, 2026', status: 'Cleared' },
    { id: 'TX-9905', name: 'Family Office Payroll', type: 'Operating', amount: '- $22,000.00', date: 'Feb 01, 2026', status: 'Cleared' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* 🏛️ Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-[var(--color-blue-primary)] uppercase tracking-tight">
            Global Ledger
          </h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
            Real-time multi-currency orchestration
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors">
            <Download size={20} />
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-[var(--color-blue-primary)] text-[var(--color-gold-primary)] rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">
            <Globe size={16} /> Add Custodian
          </button>
        </div>
      </div>

      {/* 🔍 Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-4 items-center shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <input 
            type="text" 
            placeholder="Filter by asset class or institution..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-[var(--color-gold-primary)]/20 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-5 py-3 border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50">
          <Filter size={16} /> Filters
        </button>
      </div>

      {/* 📜 Ledger Table */}
      <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Transaction</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Asset Class</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Date</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Amount</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((tx, i) => (
                <motion.tr 
                  key={tx.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group hover:bg-slate-50/80 transition-colors cursor-default"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-xl ${tx.amount.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {tx.amount.startsWith('+') ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                      </div>
                      <div>
                        <p className="font-bold text-[var(--color-blue-primary)] text-sm tracking-tight">{tx.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{tx.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1.5 bg-blue-50 text-[var(--color-blue-primary)] text-[9px] font-black uppercase tracking-widest rounded-lg border border-blue-100">
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-500 font-medium">
                    {tx.date}
                  </td>
                  <td className="px-8 py-6">
                    <p className={`font-black text-sm tracking-tight ${tx.amount.startsWith('+') ? 'text-emerald-600' : 'text-[var(--color-blue-primary)]'}`}>
                      {tx.amount}
                    </p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <ShieldCheck size={14} className={tx.status === 'Optimized' ? 'text-[var(--color-gold-primary)]' : 'text-slate-300'} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{tx.status}</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Table Footer */}
        <div className="p-6 bg-slate-50/50 border-t border-slate-100 text-center">
          <button className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-gold-primary)] hover:underline">
            View All Institutional Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default Transactions;