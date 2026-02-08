import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Zap, BarChart3, PieChart, 
  ArrowRight, Globe, Lock, CheckCircle,
  Cpu, Layers, Fingerprint, Landmark, Activity,
  ChevronDown, HelpCircle, Unlock, Bot, Sparkles, ShieldAlert
} from 'lucide-react';
import AuthModal from '../components/AuthModal';
import securityBg from '../assets/security-bg.png';

const LandingPage = ({ onGetStarted }) => {
  const [isAuthOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [openFaq, setOpenFaq] = useState(null);
  
  // State for the Novel Vault Feature
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const faqs = [
    {
      q: "How does FinScale AI access my banking data?",
      a: "We utilize read-only institutional APIs with 256-bit encryption. We never store your login credentials; we only analyze the transaction metadata to provide wealth insights."
    },
    {
      q: "Is my financial data shared with third parties?",
      a: "No. Your data is encrypted using Zero-Knowledge architecture. Not even FinScale employees can view your personal transactions. Your data is your property."
    },
    {
      q: "What makes the Neural Engine different from standard apps?",
      a: "Standard apps only categorize spending. Our Neural Engine uses predictive modeling to forecast liquidity, identify tax alpha, and suggest capital rebalancing automatically."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-secondary)] overflow-x-hidden scroll-smooth">
      
      {/* 🧭 Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-[var(--color-blue-primary)] text-white px-8 py-5 flex justify-between items-center z-[100] shadow-2xl border-b border-white/5">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 shrink-0"
        >
          <div className="bg-[var(--color-gold-primary)] p-2 rounded-lg text-[var(--color-blue-primary)] shadow-inner">
            <BarChart3 size={24} strokeWidth={2.5} />
          </div>
          <span className="text-2xl font-bold tracking-tighter uppercase">
            FinScale<span className="text-[var(--color-gold-primary)]">AI</span>
          </span>
        </motion.div>
        
        <div className="hidden lg:flex items-center gap-10">
          {[
            { name: 'Solutions', href: '#solutions' },
            { name: 'Wealth Engine', href: '#wealth-engine' },
            { name: 'Security', href: '#security' },
            { name: 'Company', href: '#footer' }
          ].map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-100/60 hover:text-[var(--color-gold-primary)] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex gap-6 items-center shrink-0">
          <button onClick={() => openAuth('login')} className="text-sm font-bold uppercase tracking-widest hover:text-[var(--color-gold-primary)] transition-colors">
            Login
          </button>
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: 'var(--color-gold-light)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openAuth('signup')}
            className="bg-[var(--color-gold-primary)] text-[var(--color-blue-primary)] px-6 py-2.5 rounded font-black text-xs uppercase tracking-widest transition-all shadow-lg"
          >
            Join Elite
          </motion.button>
        </div>
      </nav>

      <div className="pt-20"> 
        
        {/* 🚀 Hero Section */}
        <header className="bg-[var(--color-blue-primary)] text-white py-32 px-8 text-center relative overflow-hidden flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 0.08, scale: 1.1, rotate: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
          >
             <Globe className="absolute -right-20 -top-20 w-[700px] h-[700px]" />
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-5xl mx-auto relative z-10"
          >
            <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-black mb-10 leading-[1.05] tracking-tight">
              Institutional <span className="text-[var(--color-gold-primary)]">Intelligence</span> <br />
              For Personal Finance.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-blue-100/70 mb-14 max-w-3xl mx-auto font-medium leading-relaxed">
              The world's first autonomous budget optimizer. We don't just track your money; 
              we use neural networks to maximize your net worth.
            </motion.p>
            
            <motion.div variants={fadeInUp}>
              <button 
                onClick={() => openAuth('signup')} 
                className="bg-[var(--color-gold-primary)] text-[var(--color-blue-primary)] px-12 py-6 rounded-md font-black text-sm uppercase tracking-widest flex items-center gap-3 mx-auto hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all hover:-translate-y-1"
              >
                Start Free Trial <ArrowRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        </header>

        {/* 📊 Metrics Section */}
        <section id="wealth-engine" className="mt-12 mb-12 px-8 relative z-20 scroll-mt-32">
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8" 
          >
            {[
              { val: '$8.4B', label: 'Capital Analyzed' },
              { val: '18.2%', label: 'Avg. Wealth Increase' },
              { val: 'Neural', label: 'Data Processing' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }} 
                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center transition-all duration-300"
              >
                <div className="text-[var(--color-blue-primary)] text-3xl font-black mb-1 tracking-tight">{item.val}</div>
                <div className="text-[var(--color-text-secondary)] text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>

       {/* 🛠 Solutions Section - Institutional Grade */}
        <section id="solutions" className="py-24 px-8 bg-white border-b border-slate-100 scroll-mt-32">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -40 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-50 border border-blue-100">
                <span className="text-[var(--color-gold-primary)] font-black uppercase tracking-[0.3em] text-[10px]">
                  Institutional Grade
                </span>
              </div>
              
              <h3 className="text-4xl font-bold text-[var(--color-blue-primary)] mb-8 tracking-tight uppercase">
                Wealth management <br /> for the <span className="text-[var(--color-gold-primary)]">1%.</span>
              </h3>
              
              <p className="text-slate-500 leading-relaxed mb-10 text-lg font-medium">
                We provide a unified ecosystem for high-net-worth individuals and family offices. 
                Our proprietary engine automates the complexities of global asset tracking, 
                ensuring your capital is always optimized.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'Multi-Asset Class', desc: 'Real Estate to Crypto' },
                  { title: 'Tax-Loss AI', desc: 'Automated Harvesting' },
                  { title: 'Estate Planning', desc: 'Generational Wealth' },
                  { title: 'Global Custody', desc: 'Consolidated Reporting' }
                ].map((item, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-[var(--color-gold-primary)]/30 transition-all group cursor-default">
                    <div className="flex items-center gap-3 mb-2">
                      <CheckCircle className="text-[var(--color-gold-primary)]" size={18} />
                      <p className="font-black text-[var(--color-blue-primary)] text-[11px] uppercase tracking-widest">{item.title}</p>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight ml-7">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-[var(--color-blue-primary)] aspect-[4/3] rounded-[2.5rem] flex items-center justify-center border border-white/10 shadow-2xl overflow-hidden group">
                <div className="absolute inset-0 opacity-20" 
                     style={{ 
                       backgroundImage: `radial-gradient(var(--color-gold-primary) 1px, transparent 1px)`, 
                       backgroundSize: '30px 30px' 
                     }}>
                </div>

                <motion.div 
                  animate={{ 
                    opacity: [0.1, 0.25, 0.1],
                    scale: [1, 1.2, 1] 
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-72 h-72 bg-[var(--color-gold-primary)] rounded-full blur-[120px] pointer-events-none"
                />

                <div className="relative z-10 w-full px-16 flex items-end gap-3 h-40">
                   {[35, 65, 40, 85, 55, 75, 90, 60].map((height, i) => (
                     <motion.div 
                       key={i}
                       initial={{ height: 0 }}
                       whileInView={{ height: `${height}%` }}
                       transition={{ delay: i * 0.1, duration: 1.2, ease: "circOut" }}
                       className="flex-1 bg-gradient-to-t from-[var(--color-gold-primary)]/20 via-[var(--color-gold-primary)]/60 to-[var(--color-gold-primary)] rounded-t-lg shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                     />
                   ))}
                </div>

                <div className="absolute top-8 right-8 p-5 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20">
                  <div className="flex items-center gap-2 mb-1.5">
                     <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                     <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Syncing Engine v4.0</p>
                  </div>
                  <p className="text-2xl font-black text-[var(--color-blue-primary)] tracking-tighter leading-none">$12.4M ALPHA</p>
                </div>

                <div className="absolute bottom-6 left-10">
                  <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.4em] italic">
                    Asset Orchestration Cluster // Zurich Terminal
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 🛠 Features Section */}
        <section id="features" className="py-24 px-8 bg-white scroll-mt-32">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-sm font-black text-[var(--color-gold-primary)] uppercase tracking-[0.5em] mb-6">Core Technology</h2>
              <h3 className="text-5xl font-bold text-[var(--color-blue-primary)] tracking-tight">Engineered for the Financial Elite</h3>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-20">
              {[
                { title: 'Neural Categorization', icon: <Zap /> },
                { title: 'Predictive Burn Rate', icon: <PieChart /> },
                { title: 'Institutional Security', icon: <Lock /> },
                { title: 'Automated Tax Alpha', icon: <ShieldCheck /> },
                { title: 'Anomaly Detection', icon: <BarChart3 /> },
                { title: 'Global Multi-Currency', icon: <Globe /> },
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col items-start"
                >
                  <div className="text-[var(--color-gold-primary)] p-4 bg-blue-50 rounded-2xl mb-6 shadow-sm">
                    {React.cloneElement(feature.icon, { size: 28 })}
                  </div>
                  <h4 className="font-bold text-xl mb-3 text-[var(--color-blue-primary)] uppercase tracking-tight">{feature.title}</h4>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed opacity-80">
                    Advanced AI processing ensures 99.9% accuracy in asset management.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 🏛️ NOVEL FEATURE 1: Inheritance Vault */}
        <section className="py-24 px-8 bg-slate-50 border-y border-slate-100">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-[var(--color-gold-primary)] font-black uppercase tracking-[0.3em] text-xs mb-4">Continuity</h2>
              <h3 className="text-4xl font-bold text-[var(--color-blue-primary)] mb-6 uppercase tracking-tight">The Generational Bridge</h3>
              <p className="text-slate-600 leading-relaxed mb-8 text-lg font-medium">
                Securely transition assets and knowledge to the next generation. Our platform includes an 
                "Inheritance Vault" that only unlocks under specific, legally-verified conditions.
              </p>
              <ul className="space-y-4">
                {['Smart Trust Execution', 'Beneficiary Education Portal', 'Document Sovereignty'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm font-bold text-[var(--color-blue-primary)] uppercase tracking-wider">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold-primary)]" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Vault Animation */}
            <div className="lg:w-1/2 flex flex-col items-center justify-center p-12 bg-white rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden group">
              <div className="absolute top-8 left-0 w-full px-8 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isVaultUnlocked ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {isVaultUnlocked ? 'Protocol Active' : 'Sovereign Lock'}
                  </span>
                </div>
                <ShieldAlert size={16} className={isVaultUnlocked ? 'text-emerald-500' : 'text-slate-300'} />
              </div>

              <div className="relative w-64 h-80 bg-slate-900 rounded-3xl mt-12 flex flex-col items-center justify-center overflow-hidden border-4 border-slate-800 shadow-inner">
                <motion.div 
                  animate={{ opacity: isVaultUnlocked ? [0.2, 0.5, 0.2] : 0.1, scale: isVaultUnlocked ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute inset-0 bg-[var(--color-gold-primary)] rounded-full blur-[80px]"
                />
                <motion.div 
                  animate={{ y: isVaultUnlocked ? -120 : 0 }}
                  transition={{ type: 'spring', stiffness: 50, damping: 15 }}
                  className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-900 z-20 flex flex-col items-center justify-center border-b border-white/10"
                >
                  <motion.div animate={{ rotateY: isVaultUnlocked ? 180 : 0 }} className="p-4 bg-white/5 rounded-full backdrop-blur-md">
                    {isVaultUnlocked ? <Unlock className="text-[var(--color-gold-primary)]" size={32} /> : <Lock className="text-white/40" size={32} />}
                  </motion.div>
                  {!isVaultUnlocked && <p className="mt-4 text-[9px] font-black text-white/20 uppercase tracking-[0.4em]">Auth Required</p>}
                </motion.div>
                <div className="z-10 text-center px-6">
                  <p className="text-[var(--color-gold-primary)] font-black text-xs uppercase tracking-widest mb-2">Assets Ready</p>
                  <p className="text-white text-3xl font-bold tracking-tighter">$42.8M</p>
                </div>
              </div>

              <button 
                onClick={() => setIsVaultUnlocked(!isVaultUnlocked)}
                className="mt-10 px-8 py-3 bg-[var(--color-blue-primary)] text-[var(--color-gold-primary)] font-black uppercase text-[10px] tracking-[0.3em] rounded-full hover:scale-105 transition-transform shadow-xl border border-[var(--color-gold-primary)]/20"
              >
                {isVaultUnlocked ? 'Re-Seal Vault' : 'Initiate Verification'}
              </button>
            </div>
          </div>
        </section>

      
        {/* 🧠 NOVEL FEATURE 2: Neural Alpha Section - LIGHT MODE */}
        <section className="py-24 px-8 bg-white text-[var(--color-blue-primary)] overflow-hidden relative border-b border-slate-100">
          <div className="max-w-6xl mx-auto relative z-10 text-center">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-50 border border-blue-100">
              <span className="text-[var(--color-gold-primary)] font-black uppercase tracking-[0.3em] text-[10px]">AI Optimization</span>
            </div>
            <h3 className="text-4xl font-bold mb-16 uppercase tracking-tight">Neural Tax Harvesting</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: <Globe />, title: "Cross-Border AI", desc: "Optimizing 45+ jurisdictions in real-time." },
                { icon: <Activity />, title: "Intra-Day Alpha", desc: "Never miss a capital loss harvesting opportunity." },
                { icon: <Bot />, title: "AI Legal Liaison", desc: "Drafting compliance reports automatically." }
              ].map((feature, i) => (
                <motion.div key={i} className="p-10 rounded-3xl bg-slate-50 border border-slate-200 hover:border-[var(--color-gold-primary)]/50 transition-all duration-500 group">
                  <div className="text-[var(--color-gold-primary)] mb-6 flex justify-center group-hover:scale-110 transition-transform">
                    {React.cloneElement(feature.icon, { size: 32 })}
                  </div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-4">
                    {feature.title}
                  </h4>
                  <p className="text-slate-500 text-[10px] leading-relaxed font-bold uppercase tracking-widest italic">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Soft light glow instead of dark */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-50 blur-[120px] rounded-full opacity-50" />
        </section>

        {/* 🔐 Security Section - LIGHT & CLEAN */}
        <section id="security" className="relative py-32 px-8 overflow-hidden scroll-mt-32 bg-slate-50">
          {/* --- Background Layer --- */}
          <div className="absolute inset-0 z-0">
            <img 
              src={securityBg} 
              alt="Institutional Infrastructure"
              className="w-full h-full object-cover opacity-10" 
            />
            {/* Light frosted overlay */}
            <div className="absolute inset-0 bg-white/60 backdrop-blur-md"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              className="inline-flex p-5 bg-white rounded-3xl mb-10 border border-slate-200 shadow-xl"
            >
              <ShieldCheck className="text-[var(--color-gold-primary)]" size={50} />
            </motion.div>

            <h3 className="text-4xl font-bold text-[var(--color-blue-primary)] mb-6 uppercase tracking-tight">
              Institutional Fortress
            </h3>
            
            <p className="text-slate-500 mb-16 text-lg leading-relaxed max-w-2xl mx-auto font-medium">
              Your data is protected by AES-256 and TLS 1.3 standards. We utilize multi-party computation (MPC) to ensure 
              complete sovereignty over your financial metadata.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['ISO 27001', 'SOC2 Type II', 'GDPR Ready', '256-Bit SSL'].map(cert => (
                <div key={cert} className="py-4 border border-slate-200 rounded-2xl font-black text-[10px] text-slate-400 uppercase tracking-widest bg-white shadow-sm hover:shadow-md transition-shadow">
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ❓ FAQ Section - NEW */}
        <section className="py-24 px-8 bg-[var(--color-bg-secondary)] scroll-mt-32">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <HelpCircle className="text-[var(--color-gold-primary)] mx-auto mb-4" size={40} />
              <h3 className="text-4xl font-bold text-[var(--color-blue-primary)] uppercase tracking-tight">Intelligence Briefing</h3>
              <p className="text-slate-500 mt-2 font-bold text-xs uppercase tracking-[0.2em]">Commonly Asked Inquiries</p>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-slate-50"
                  >
                    <span className="font-bold text-[var(--color-blue-primary)] text-sm uppercase tracking-tight">{faq.q}</span>
                    <ChevronDown 
                      size={20} 
                      className={`text-[var(--color-gold-primary)] transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="p-6 pt-0 text-slate-500 text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="footer" className="mt-24 bg-[var(--color-blue-primary)] text-white py-24 px-8 border-t-[4px] border-[var(--color-gold-primary)]/20 scroll-mt-32">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
            <div className="col-span-1 md:col-span-2">
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-[var(--color-gold-primary)] p-1.5 rounded text-[var(--color-blue-primary)]">
                    <BarChart3 size={20} />
                  </div>
                  <span className="text-xl font-bold uppercase tracking-tighter italic">FinScale AI</span>
                </div>
                <p className="text-blue-100/40 text-sm max-w-sm leading-relaxed">
                  Elevating personal finance to institutional standards through proprietary artificial intelligence.
                </p>
              </motion.div>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 text-xs uppercase tracking-widest text-[var(--color-gold-primary)]">Ecosystem</h5>
              <ul className="text-sm space-y-4 text-blue-100/60 font-medium">
                <li><a href="#wealth-engine" className="hover:text-white transition-colors">Wealth Engine</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Neural Analytics</a></li>
                <li><a href="#solutions" className="hover:text-white transition-colors">Global Markets</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 text-xs uppercase tracking-widest text-[var(--color-gold-primary)]">Legal</h5>
              <ul className="text-sm space-y-4 text-blue-100/60 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Charter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security Audit</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.5em] text-blue-100/20 font-bold">
            <p>© 2026 FinScale AI Systems Global Inc.</p>
            <p>Zurich • Singapore • New York • London</p>
          </div>
        </footer>

      </div> {/* End Wrapper */}

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setAuthOpen(false)} 
        initialMode={authMode}
        onAuthSuccess={onGetStarted}
      />
    </div>
  );
};

export default LandingPage;