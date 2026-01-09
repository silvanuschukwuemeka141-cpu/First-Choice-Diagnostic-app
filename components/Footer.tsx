
import React from 'react';
import { AppView } from '../types';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Clock } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <div className="flex items-center mb-8">
              <Logo className="w-12 h-14 mr-4" />
              <div>
                <h3 className="text-white font-extrabold text-xl leading-none">FIRST CHOICE</h3>
                <p className="text-[10px] text-blue-400 font-bold tracking-widest mt-1 uppercase">Diagnostic & Imaging</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-8 italic opacity-80">
              "Your trusted partner in health & diagnosis. Accuracy | Professionalism | Compassion"
            </p>
            <div className="flex space-x-5">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Resources</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><button onClick={() => onNavigate(AppView.ABOUT)} className="hover:text-blue-400 transition-colors">About Us</button></li>
              <li><button onClick={() => onNavigate(AppView.SERVICES)} className="hover:text-blue-400 transition-colors">Test Directory</button></li>
              <li><button onClick={() => onNavigate(AppView.PARTNERS)} className="hover:text-blue-400 transition-colors">Partnerships</button></li>
              <li><button onClick={() => onNavigate(AppView.REPORTS)} className="hover:text-blue-400 transition-colors">Patient Portal</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Contact Info</h4>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-4 text-blue-500 shrink-0" />
                <span className="leading-relaxed">69, Lagos Road, Haruno Bus Stop, Ikorodu, Lagos State, Nigeria</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-4 text-blue-500 shrink-0" />
                <span>09065408595</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-4 text-blue-500 shrink-0" />
                <span className="break-all text-xs">firstchoicediagnostic2025@gmail.com</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-yellow-500" />
              Opening Hours
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                <span className="text-xs font-bold text-slate-400 uppercase">Mon - Sat</span>
                <span className="text-sm font-bold text-white">8am - 5pm</span>
              </div>
              <div className="flex justify-between items-center py-2 text-red-400">
                <span className="text-xs font-bold opacity-60 uppercase">Sunday</span>
                <span className="text-sm font-bold">Closed</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} FIRST CHOICE Diagnostic & Imaging Center.
          </p>
          <div className="flex space-x-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-blue-400">Privacy</a>
            <a href="#" className="hover:text-blue-400">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
