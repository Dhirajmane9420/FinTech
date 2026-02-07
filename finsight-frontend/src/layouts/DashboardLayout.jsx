import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ReceiptText, 
  BarChart3, 
  Settings, 
  Bot, 
  Bell, 
  Search, 
  LogOut,
  Sparkles
} from 'lucide-react';
import AIWealthAgent from '../components/AIWealthAgent';


// 🛠️ ADDED: Added onLogout to the props list
const DashboardLayout = ({ children, activePage, onNavigate, onLogout }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isAiAgentOpen, setIsAiAgentOpen] = useState(false);

  const navItems = [
    { id: 'dash', name: 'Dashboard', icon: <LayoutDashboard size={20}/> },
    { id: 'tx', name: 'Transactions', icon: <ReceiptText size={20}/> },
    { id: 'analytics', name: 'Analytics', icon: <BarChart3 size={20}/> },
    { id: 'settings', name: 'Settings', icon: <Settings size={20}/> },
  ];

  return (
    <div className="flex h-screen bg-[var(--color-bg-secondary)] font-sans">
      {/* --- Sidebar --- */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[var(--color-blue-primary)] text-white transition-all duration-300 flex flex-col shadow-2xl z-20`}>
        
        {/* Logo Section */}
        <div className="p-6 font-bold text-xl flex items-center gap-3">
          <div className="bg-[var(--color-gold-primary)] p-1.5 rounded-lg text-[var(--color-blue-primary)] shadow-lg">
            <BarChart3 size={22} strokeWidth={3}/>
          </div>
          {isSidebarOpen && (
            <span className="tracking-tighter uppercase text-white">
              FinScale<span className="text-[var(--color-gold-primary)]">AI</span>
            </span>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button 
              key={item.id} 
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all group ${
                activePage === item.id 
                  ? 'bg-[var(--color-gold-primary)] text-[var(--color-blue-primary)] font-bold shadow-lg' 
                  : 'text-blue-100/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className={activePage === item.id ? 'text-[var(--color-blue-primary)]' : 'group-hover:text-[var(--color-gold-primary)] transition-colors'}>
                {item.icon}
              </span>
              {isSidebarOpen && <span className="text-sm uppercase tracking-widest">{item.name}</span>}
            </button>
          ))}

          <div className="pt-6">
            <button 
              onClick={() => setIsAiAgentOpen(true)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all border border-[var(--color-gold-primary)]/30 bg-white/5 hover:bg-[var(--color-gold-primary)] hover:text-[var(--color-blue-primary)] group shadow-xl`}
            >
              <Sparkles size={20} className="text-[var(--color-gold-primary)] group-hover:text-[var(--color-blue-primary)]" />
              {isSidebarOpen && <span className="text-sm font-black uppercase tracking-widest">Wealth AI</span>}
            </button>
          </div>
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-white/10">
          {/* 🛠️ FIXED: Added onClick={onLogout} to trigger the handleLogout from App.js */}
          <button 
            onClick={onLogout}
            className="flex items-center gap-4 p-3 text-blue-100/40 hover:text-rose-400 w-full transition-colors group"
          >
            <LogOut size={20} className="group-hover:rotate-180 transition-transform duration-500" />
            {isSidebarOpen && <span className="font-bold text-xs uppercase tracking-widest">Secure Logout</span>}
          </button>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 z-10">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
            <input 
              type="text" 
              placeholder="Ask AI: 'Compare my Q1 software spend to budget'..." 
              className="w-full pl-12 pr-6 py-3 bg-slate-50 rounded-2xl text-sm border-none focus:ring-2 focus:ring-[var(--color-blue-primary)] transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-8">
            <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-full relative transition-colors">
              <Bell size={20}/>
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-4 pl-8 border-l border-slate-100">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black uppercase tracking-tighter text-[var(--color-blue-primary)]">Alex Rivera</p>
                <p className="text-[10px] font-bold text-[var(--color-gold-primary)] uppercase">Premium Member</p>
              </div>
              <div className="w-10 h-10 bg-[var(--color-blue-primary)] rounded-xl flex items-center justify-center text-[var(--color-gold-primary)] font-black text-sm shadow-md border border-white/10">
                AR
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-10 bg-[var(--color-bg-secondary)]">
          {children}
        </main>
      </div>

      {/* THE AI SIDEBAR */}
      <AIWealthAgent 
        isOpen={isAiAgentOpen} 
        onClose={() => setIsAiAgentOpen(false)} 
      />
    </div>
  );
};

export default DashboardLayout;