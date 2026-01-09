
import React from 'react';
import { Building2, Hospital, Briefcase, Handshake, Mail, Phone, Users } from 'lucide-react';

const Partners: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600 opacity-5 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Partnership for <span className="text-blue-400">Excellence</span></h1>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              We collaborate with hospitals, corporate organizations, and Health Management Organizations (HMOs) to provide reliable diagnostic support and employee wellness programs.
            </p>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-24 -mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 text-center hover:scale-105 transition-all">
              <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 mx-auto mb-8">
                <Hospital className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">Medical Clinics</h3>
              <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">
                Refer patients for specialized imaging and pathology with priority result turnaround.
              </p>
              <button className="text-blue-600 font-black uppercase tracking-widest text-xs hover:underline">Referral Portal</button>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-xl border-2 border-blue-600 text-center scale-105 z-10">
              <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8">
                <Building2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">Corporate Health</h3>
              <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">
                Annual health checks and employee wellness screenings to boost workplace productivity.
              </p>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-colors">Request Proposal</button>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 text-center hover:scale-105 transition-all">
              <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center text-green-600 mx-auto mb-8">
                <Briefcase className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">HMO Networks</h3>
              <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed">
                Join our secondary diagnostic network providing care for your insured enrollees.
              </p>
              <button className="text-green-600 font-black uppercase tracking-widest text-xs hover:underline">HMO Enrollment</button>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form Call */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden">
            <Handshake className="w-24 h-24 text-blue-600/10 absolute top-10 left-10" />
            <h2 className="text-3xl font-black text-slate-900 mb-6 uppercase tracking-tight">Let's Collaborate</h2>
            <p className="text-slate-500 max-w-2xl mx-auto mb-12 font-medium">
              We are open to partnerships that improve healthcare access in Lagos. Speak with our corporate relations manager today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href="mailto:firstchoicediagnostic2025@gmail.com" className="flex items-center justify-center space-x-3 text-blue-600 font-black hover:bg-blue-50 px-8 py-4 rounded-2xl border-2 border-blue-600 transition-all">
                <Mail className="w-5 h-5" />
                <span>Email Us</span>
              </a>
              <a href="tel:09065408595" className="flex items-center justify-center space-x-3 bg-slate-900 text-white font-black px-8 py-4 rounded-2xl transition-all hover:bg-slate-800">
                <Phone className="w-5 h-5" />
                <span>Call Directly</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
