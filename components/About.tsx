
import React from 'react';
import { Target, Heart, Award, Shield, CheckCircle2, FlaskConical, Activity, Microscope } from 'lucide-react';

const coreValues = [
  { icon: <Target className="w-6 h-6" />, title: 'Accuracy', desc: 'Precise and reliable diagnostic results for effective medical intervention.' },
  { icon: <Award className="w-6 h-6" />, title: 'Professionalism', desc: 'Upholding the highest standards of ethics and medical conduct.' },
  { icon: <Heart className="w-6 h-6" />, title: 'Compassion', desc: 'Putting patients first with empathy and a reassuring environment.' },
  { icon: <Shield className="w-6 h-6" />, title: 'Integrity', desc: 'Transparent processes and honest reporting in every test conducted.' },
  { icon: <Activity className="w-6 h-6" />, title: 'Excellence', desc: 'Continuously improving our facilities and expertise.' },
];

const About: React.FC<{onAction: () => void}> = ({ onAction }) => {
  return (
    <div className="bg-white">
      {/* Intro Section */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1581594693702-fbdc51b2ad6c?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Lab Equipment" 
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600 rounded-[3rem] -z-0 opacity-10"></div>
            </div>
            <div>
              <p className="text-blue-600 font-black uppercase tracking-[0.3em] mb-6 text-sm">Who We Are</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
                Your Health, Our <span className="text-blue-600">Priority</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                First Choice Diagnostic & Imaging Center is a premier medical facility located in Ikorodu, Lagos. We are dedicated to providing comprehensive diagnostic services using state-of-the-art technology and a team of highly skilled medical professionals.
              </p>
              <div className="space-y-4 mb-10">
                {[
                  'Advanced Digital Imaging Technology',
                  'ISO-Standard Laboratory Protocols',
                  'Experienced Radiologists & Lab Scientists',
                  'Fast & Secure Digital Result Delivery'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={onAction}
                className="px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all"
              >
                View Our Facilities
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tight">Our Core Values</h2>
            <p className="text-slate-500 font-medium">Built on trust, driven by precision, and focused on your wellbeing.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {coreValues.map((val, i) => (
              <div key={i} className="p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                  {val.icon}
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-3 uppercase tracking-tight">{val.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Stats */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-4xl md:text-6xl font-black mb-2 text-blue-400">100%</p>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Accuracy Rate</p>
            </div>
            <div>
              <p className="text-4xl md:text-6xl font-black mb-2 text-blue-400">24hr</p>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Result TAT</p>
            </div>
            <div>
              <p className="text-4xl md:text-6xl font-black mb-2 text-blue-400">15+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Expert Staff</p>
            </div>
            <div>
              <p className="text-4xl md:text-6xl font-black mb-2 text-blue-400">5k+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Patients Served</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
