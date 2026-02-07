import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  Sparkles, 
  TrendingUp, 
  BrainCircuit,
  Maximize2,
  Minimize2
} from 'lucide-react';

const AIWealthAgent = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: "Welcome, Alex. I've analyzed your Q1 trajectory. You're currently on track to save 12% more than last quarter. How can I optimize your strategy today?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI Intelligence
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `I've cross-referenced your query about "${input}" with your current portfolio. Based on institutional patterns, I recommend shifting 5% of your discretionary spend to your high-yield reserve.`
      }]);
      setIsTyping(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <aside className="fixed right-0 top-0 h-screen w-96 bg-white border-l border-slate-200 shadow-2xl z-[60] flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Header: AI Identity */}
      <div className="p-6 bg-[var(--color-blue-primary)] text-white">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--color-gold-primary)] rounded-lg text-[var(--color-blue-primary)]">
              <BrainCircuit size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">Wealth Intelligence</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-blue-200">Neural Engine Active</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Chat Canvas */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-[var(--color-bg-secondary)]"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-[var(--color-blue-primary)] text-white rounded-br-none' 
                : 'bg-white text-[var(--color-text-primary)] border border-slate-200 rounded-bl-none'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Insights Action Bar */}
      <div className="px-6 py-3 border-t border-slate-100 bg-white grid grid-cols-2 gap-2">
        <button className="text-[10px] font-bold uppercase tracking-wider py-2 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-2">
          <TrendingUp size={12} className="text-emerald-500" /> Forecast Q2
        </button>
        <button className="text-[10px] font-bold uppercase tracking-wider py-2 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-2">
          <Sparkles size={12} className="text-[var(--color-gold-primary)]" /> Optimization
        </button>
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-slate-100">
        <form onSubmit={handleSendMessage} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your wealth agent..."
            className="w-full pl-4 pr-12 py-4 bg-slate-100 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[var(--color-blue-primary)] transition-all"
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[var(--color-blue-primary)] text-white rounded-xl hover:bg-[var(--color-blue-secondary)] transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-[9px] text-center text-slate-400 mt-4 uppercase tracking-[0.2em] font-bold">
          Powered by FinScale Proprietary Neural Network
        </p>
      </div>
    </aside>
  );
};

export default AIWealthAgent;