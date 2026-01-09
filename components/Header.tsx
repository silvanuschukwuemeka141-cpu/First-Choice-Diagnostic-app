
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';
import { Menu, X, User, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navItems = [
    { label: 'Home', view: AppView.HOME },
    { label: 'About Us', view: AppView.ABOUT },
    { label: 'Services', view: AppView.SERVICES },
    { label: 'Partners', view: AppView.PARTNERS },
    { label: 'Contact', view: AppView.CONTACT },
    { label: 'AI Health', view: AppView.AI_CHAT },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setIsOpen(false);
  };

  return (
    <>
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
      >
        Skip to content
      </a>

      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-md h-16' : 'bg-white h-20'
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            <div 
              className="flex items-center cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1" 
              onClick={() => handleNav(AppView.HOME)}
              role="link"
              aria-label="First Choice Home"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleNav(AppView.HOME)}
            >
              <Logo className={`${scrolled ? 'w-10 h-12' : 'w-12 h-14'} mr-3 group-hover:scale-105 transition-all duration-300`} />
              <div className="flex flex-col">
                <span className={`font-black tracking-tight text-blue-900 leading-none transition-all ${scrolled ? 'text-lg' : 'text-xl'}`}>
                  FIRST CHOICE
                </span>
                {!scrolled && (
                  <span className="text-[9px] font-bold text-blue-600 tracking-widest mt-1 uppercase hidden sm:block">
                    Diagnostic & Imaging Center
                  </span>
                )}
              </div>
            </div>

            <nav className="hidden xl:flex items-center space-x-1" role="navigation" aria-label="Main Navigation">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`text-[11px] font-black uppercase tracking-wider transition-all py-2.5 px-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    activeView === item.view 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => handleNav(AppView.REPORTS)}
                className="flex items-center text-xs font-black text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
                <User className="w-4 h-4 mr-2" />
                Portal
              </button>
            </div>

            <button 
              className="xl:hidden p-2 rounded-xl text-slate-600"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div 
            id="mobile-menu"
            className="fixed inset-0 z-50 bg-white p-6 flex flex-col xl:hidden animate-in slide-in-from-right duration-300"
          >
            <div className="flex justify-between items-center mb-10">
              <Logo className="w-12 h-14" />
              <button onClick={() => setIsOpen(false)}><X className="w-8 h-8 text-slate-400" /></button>
            </div>
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`text-left py-4 px-6 rounded-2xl text-lg font-black uppercase tracking-widest ${
                    activeView === item.view ? 'bg-blue-600 text-white' : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => handleNav(AppView.REPORTS)}
                className="py-4 px-6 rounded-2xl bg-slate-900 text-white font-black uppercase tracking-widest text-lg"
              >
                Sign In
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
