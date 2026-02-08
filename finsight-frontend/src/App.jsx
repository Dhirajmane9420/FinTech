import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Transactions from './pages/Transactions';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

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
      case 'dash': 
        return <DashboardHome />;
      case 'analytics': 
        return <Analytics />;
      case 'tx': 
        // 🏦 Added the Global Ledger / Transactions view
        return <Transactions />;
      case 'settings':
        return <Settings></Settings>
      default: 
        return <DashboardHome />;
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
            {/* The key attribute on the div ensures that when currentPage changes, 
               React treats it as a new element and triggers the Tailwind animation classes.
            */}
            <div 
              key={currentPage} 
              className="animate-in fade-in slide-in-from-bottom-4 duration-700"
            >
              {renderContent()}
            </div>
          </DashboardLayout>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;