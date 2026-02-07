import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import Analytics from './pages/Analytics';

function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // Navigation State
  const [currentPage, setCurrentPage] = useState('dash');

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('dash'); // Reset to home for next login
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dash': return <DashboardHome />;
      case 'analytics': return <Analytics />;
      case 'settings':
        return (
          <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl border border-slate-200 shadow-xl">
            <h2 className="text-2xl font-bold text-[var(--color-blue-primary)] mb-6 uppercase tracking-tight">Security Settings</h2>
            <div className="p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center">
              <p className="text-slate-500 font-medium italic">"Neural encryption is active. No manual settings required."</p>
            </div>
          </div>
        );
      default: return <DashboardHome />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      {!isAuthenticated ? (
        <motion.div 
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <LandingPage onGetStarted={() => setIsAuthenticated(true)} />
        </motion.div>
      ) : (
        <motion.div 
          key="dashboard"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
        >
          <DashboardLayout 
            activePage={currentPage} 
            onNavigate={setCurrentPage}
            onLogout={handleLogout}
          >
            {/* The individual page content also has its own animation */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              {renderContent()}
            </div>
          </DashboardLayout>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;