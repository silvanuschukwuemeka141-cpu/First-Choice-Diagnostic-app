
import React from 'react';
import { ArrowRight, Shield, Activity, FlaskConical, Bell, Calendar, MapPin } from 'lucide-react';
import Logo from './Logo';

interface HeroProps {
  onExplore: () => void;
  onBook: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore, onBook }) => {
  return (
    <div className="relative overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 left-0 translate-y-24 -translate-x-24 w-80 h-80 bg-green-50 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:pt-24 md:pb-40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-2xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-xl shadow-blue-100">
              <Shield className="w-3.5 h-3.5 mr-2" />
              Accurate | Professional | Compassionate
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] mb-8">
              Trusted <span className="text-blue-600">Diagnostics.</span><br />
              Accurate Results.
            </h1>
            
            <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Experience compassionate care at First Choice Diagnostic & Imaging Center. We use modern technology to provide fast, reliable results for all your clinical chemistry, radiology, and wellness needs.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button 
                onClick={onBook}
                className="px-10 py-5 bg-slate-900 text-white font-black rounded-2xl hover:bg-blue-600 shadow-2xl transition-all flex items-center justify-center group"
              >
                Book a Test
                <Calendar className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              <button 
                onClick={onExplore}
                className="px-10 py-5 bg-white text-slate-700 font-black rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center"
              >
                View Services
              </button>
            </div>

            <div className="mt-16 flex flex-wrap justify-center lg:justify-start gap-6">
              <div className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest">
                <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                Ikorodu, Lagos
              </div>
              <div className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-widest">
                <Bell className="w-4 h-4 mr-2 text-green-600" />
                Walk-ins Accepted
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] flex items-center">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white ring-1 ring-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
                alt="Medical Professional with Digital Imaging" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent"></div>
            </div>
            
            {/* Trust Badges */}
            <div className="absolute -top-6 -right-6 bg-white p-6 rounded-[2.5rem] shadow-2xl z-20 border border-slate-50 animate-bounce transition-all duration-[3000ms]">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Shield className="text-green-600 w-6 h-6" />
              </div>
              <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest text-center">Certified<br/>Accuracy</p>
            </div>

            <div className="absolute -bottom-10 -left-6 bg-white p-8 rounded-[3rem] shadow-2xl z-20 border border-slate-50 max-w-[240px]">
              <p className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] mb-3">Modern Lab</p>
              <p className="text-sm font-bold text-slate-900 leading-snug">State-of-the-art radiology and clinical chemistry facilities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
