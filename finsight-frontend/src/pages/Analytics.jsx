import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { BrainCircuit, Info } from 'lucide-react';

const Analytics = () => {
  // Mock data: Solid lines are actual spend, dashed are AI predictions
  const data = [
    { name: 'Week 1', actual: 4000, predicted: 4000 },
    { name: 'Week 2', actual: 3000, predicted: 3200 },
    { name: 'Week 3', actual: 5000, predicted: 4800 },
    { name: 'Week 4', actual: 2780, predicted: 3900 },
    { name: 'Week 5', actual: null, predicted: 4200 }, // Future prediction
    { name: 'Week 6', actual: null, predicted: 3800 }, // Future prediction
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Predictive Analytics</h1>
        <p className="text-slate-500">AI-driven forecasting and category trend analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Card */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="font-bold text-slate-800">Cash Flow Forecast</h3>
              <p className="text-xs text-slate-400">Dashed line represents AI projected spend</p>
            </div>
            <div className="flex gap-4 text-xs font-bold">
              <div className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-600 rounded-full"></span> Actual</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-300 rounded-full"></span> Predicted</div>
            </div>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="actual" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
                <Area type="monotone" dataKey="predicted" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Sidebar */}
        <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
          <BrainCircuit className="absolute -right-4 -top-4 w-32 h-32 opacity-10 rotate-12" />
          
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Info size={20} /> AI Summary
          </h3>
          
          <div className="space-y-6 relative z-10">
            <div>
              <p className="text-blue-100 text-sm">Monthly Burn Rate</p>
              <p className="text-3xl font-bold">$12,450</p>
            </div>
            
            <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Recommendation</p>
              <p className="text-sm mt-2 font-medium leading-relaxed">
                "We've detected a 15% increase in SaaS subscriptions this month. AI suggests consolidating 2 redundant project management tools to save $450/mo."
              </p>
            </div>

            <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">
              Apply Optimization
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;