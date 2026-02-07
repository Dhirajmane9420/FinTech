import React from 'react';
import { MoreVertical, CheckCircle, AlertTriangle } from 'lucide-react';

const TransactionTable = () => {
  const data = [
    { id: 1, name: 'AWS Cloud Services', cat: 'Software', amount: 840.00, confidence: 0.98, status: 'safe' },
    { id: 2, name: 'Apple Store NYC', cat: 'Equipment', amount: 2499.00, confidence: 0.45, status: 'flagged' },
    { id: 3, name: 'Starbucks Coffee', cat: 'Meals', amount: 12.50, confidence: 0.92, status: 'safe' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="font-bold text-slate-800">Recent Transactions</h3>
        <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50/50 text-slate-400 text-[11px] uppercase tracking-widest">
            <th className="px-6 py-4 font-bold">Transaction</th>
            <th className="px-6 py-4 font-bold">AI Category</th>
            <th className="px-6 py-4 font-bold">Confidence</th>
            <th className="px-6 py-4 font-bold">Amount</th>
            <th className="px-6 py-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50 transition-colors cursor-pointer">
              <td className="px-6 py-4 font-bold text-slate-800 text-sm">{item.name}</td>
              <td className="px-6 py-4 italic text-slate-500 text-sm">{item.cat}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                    <div 
                      className={`h-full rounded-full ${item.confidence > 0.8 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${item.confidence * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{(item.confidence * 100)}%</span>
                </div>
              </td>
              <td className="px-6 py-4 font-bold text-slate-900">${item.amount}</td>
              <td className="px-6 py-4 text-right">
                {item.status === 'flagged' ? <AlertTriangle size={18} className="text-amber-500 inline"/> : <CheckCircle size={18} className="text-emerald-500 inline"/>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;