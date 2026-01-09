
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Services from './components/Services';
import Booking from './components/Booking';
import Dashboard from './components/Dashboard';
import AIChat from './components/AIChat';
import About from './components/About';
import Partners from './components/Partners';
import Contact from './components/Contact';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (Object.values(AppView).includes(hash as AppView)) {
        setCurrentView(hash as AppView);
      } else {
        setCurrentView(AppView.HOME);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view: AppView) => {
    window.location.hash = `#/${view}`;
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.ABOUT:
        return <About onAction={() => navigate(AppView.SERVICES)} />;
      case AppView.SERVICES:
        return <Services onBook={() => navigate(AppView.BOOKING)} />;
      case AppView.BOOKING:
        return <Booking onComplete={() => navigate(AppView.REPORTS)} />;
      case AppView.REPORTS:
        return <Dashboard />;
      case AppView.PARTNERS:
        return <Partners />;
      case AppView.CONTACT:
        return <Contact />;
      case AppView.AI_CHAT:
        return <AIChat />;
      case AppView.HOME:
      default:
        return <Hero onExplore={() => navigate(AppView.SERVICES)} onBook={() => navigate(AppView.BOOKING)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header activeView={currentView} onNavigate={navigate} />
      <main id="main-content" className="flex-grow pt-16 outline-none" tabIndex={-1}>
        {renderContent()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;
