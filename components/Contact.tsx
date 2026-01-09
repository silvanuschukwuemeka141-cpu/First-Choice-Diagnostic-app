
import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, Globe, Smartphone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-32 pb-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-600 font-black uppercase tracking-[0.3em] mb-4 text-xs">Get In Touch</p>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tight">Support & Contact</h1>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
            Need directions? Have a question about our tests? We are here to help. Reach out via any of the channels below.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Direct Channels */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-start space-x-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Call Facility</h4>
                  <p className="text-slate-500 font-bold mb-3 text-sm">Mon-Sat | 8am-5pm</p>
                  <a href="tel:09065408595" className="text-lg font-black text-blue-600 hover:underline">0906 540 8595</a>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-start space-x-6">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">WhatsApp</h4>
                  <p className="text-slate-500 font-bold mb-3 text-sm">Fast response support</p>
                  <a href="https://wa.me/2349065408595" className="text-lg font-black text-green-600 hover:underline">Chat with Us</a>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-start space-x-6">
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white shrink-0">
                  <Mail className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-tight mb-1">Email Support</h4>
                  <p className="text-slate-500 font-bold mb-3 text-sm">For official documents</p>
                  <a href="mailto:firstchoicediagnostic2025@gmail.com" className="text-xs font-black text-slate-900 hover:underline break-all">firstchoicediagnostic2025@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Map & Form Placeholder */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden h-full flex flex-col">
                <div className="p-10 border-b border-slate-100">
                  <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">Visit Our Facility</h3>
                  <div className="flex items-start space-x-3 mb-6">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                    <p className="font-bold text-slate-600 leading-relaxed">
                      69, Lagos Road, Haruno Bus Stop, Ikorodu, Lagos State, Nigeria
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Open: Mon - Sat (8am - 5pm)</p>
                  </div>
                </div>
                <div className="flex-grow bg-slate-100 relative min-h-[300px]">
                  {/* Map Placeholder with Image */}
                  <img 
                    src="https://images.unsplash.com/photo-1524666041070-9d87656c25bb?auto=format&fit=crop&q=80&w=1200" 
                    alt="Map Location Placeholder" 
                    className="w-full h-full object-cover grayscale opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all flex items-center"
                    >
                      <Globe className="w-5 h-5 mr-3" />
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-20 bg-slate-900 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-blue-400 font-black uppercase tracking-[0.4em] mb-6 text-xs">Excellence in Care</p>
          <h2 className="text-white text-3xl font-black italic">"Accuracy you can trust, professionalism you can feel."</h2>
        </div>
      </section>
    </div>
  );
};

export default Contact;
