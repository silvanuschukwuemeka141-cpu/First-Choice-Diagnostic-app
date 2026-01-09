
import React, { useState, useMemo } from 'react';
import { Calendar, Clock, User, FileText, CheckCircle2, ChevronRight, ChevronLeft, Search, Mail, Phone, CreditCard } from 'lucide-react';

interface BookingProps {
  onComplete: () => void;
}

const steps = [
  { id: 1, title: 'Service', icon: <FileText className="w-5 h-5" /> },
  { id: 2, title: 'Details', icon: <User className="w-5 h-5" /> },
  { id: 3, title: 'DateTime', icon: <Calendar className="w-5 h-5" /> },
  { id: 4, title: 'Confirm', icon: <CheckCircle2 className="w-5 h-5" /> }
];

const allServices = [
  // Imaging
  { name: 'MRI Scan', price: '60,000+' },
  { name: 'Brain CT', price: '60,000' },
  { name: 'Thoracic Inlet X-Ray', price: '15,000' },
  { name: 'Neck X-Ray', price: '25,000' },
  { name: 'Chest X-Ray', price: '15,000' },
  { name: 'Pelvic Scan', price: '4,000' },
  { name: 'Abdominal Pelvic Scan', price: '10,000' },
  { name: 'Breast USS', price: '15,000' },
  { name: 'Follicle Tracking', price: '20,000' },
  { name: 'Prostate USS', price: '10,000' },
  { name: 'Pelvimetry', price: '18,000' },
  
  // Lab / Pathology
  { name: 'PSA (Prostate)', price: '18,000' },
  { name: 'RBS (Blood Sugar)', price: '3,000' },
  { name: 'FBS (Blood Sugar)', price: '3,000' },
  { name: 'Semen M/C/S', price: '12,000' },
  { name: 'Serum Prolactin', price: '10,000' },
  { name: 'Thyroid Function (Complete)', price: '35,000' },
  { name: 'Total Cholesterol', price: '2,000' },
  { name: 'Urinalysis', price: '2,000' },
  { name: 'Urine M/C/S', price: '12,000' },
  { name: 'VDRL', price: '2,500' },
  { name: 'FBC (Full Blood Count)', price: '7,000' },
  { name: 'WBC (White Cell Count)', price: '3,000' },
  { name: 'Genotype', price: '4,000' },
  { name: 'HBsAg (Screening)', price: '3,000' },
  { name: 'HBsAg (Viral Load)', price: '65,000' },
  { name: 'HIV Screening', price: '4,000' },
  { name: 'H-Pylori', price: '6,000' },
  { name: 'HSG', price: '40,000' },
  { name: 'LFT (Liver Function)', price: '12,000' },
  { name: 'Pap Smear', price: '20,000' },
  
  // Specialized
  { name: 'DNA Paternity Test', price: '380,000' },
  { name: 'DNA Maternity Test', price: '380,000' },
  { name: 'ECG', price: '15,000' },
  { name: 'ECHO', price: '60,000' },
];

const Booking: React.FC<BookingProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [serviceSearch, setServiceSearch] = useState('');
  const [formData, setFormData] = useState({
    service: '',
    servicePrice: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    insurance: ''
  });

  const filteredServicesList = useMemo(() => {
    return allServices.filter(s => s.name.toLowerCase().includes(serviceSearch.toLowerCase()));
  }, [serviceSearch]);

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const handlePrev = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const isStepValid = () => {
    if (currentStep === 1) return formData.service !== '';
    if (currentStep === 2) return formData.firstName && formData.lastName && formData.email && formData.phone;
    if (currentStep === 3) return formData.date && formData.time;
    return true;
  };

  const times = ['09:00 AM', '10:30 AM', '11:45 AM', '02:00 PM', '03:30 PM', '05:00 PM'];

  return (
    <section className="py-12 md:py-20 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          {/* Header */}
          <div className="p-8 bg-slate-900 text-white">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold">Schedule Appointment</h2>
              <span className="text-xs bg-blue-600 px-3 py-1 rounded-full font-bold">Secure Booking</span>
            </div>
            <p className="text-slate-400 text-sm">Follow the steps to secure your diagnostic slot.</p>
            
            {/* Progress Bar */}
            <div className="flex items-center justify-between mt-8 relative">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0"></div>
              <div 
                className="absolute top-1/2 left-0 h-0.5 bg-blue-500 -translate-y-1/2 z-0 transition-all duration-500"
                style={{ width: `${(currentStep - 1) * 33.33}%` }}
              ></div>
              
              {steps.map(step => (
                <div key={step.id} className="relative z-10 flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    currentStep >= step.id ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-900 border-slate-700 text-slate-500'
                  }`}>
                    {step.icon}
                  </div>
                  <span className={`text-[10px] uppercase font-bold mt-2 tracking-widest ${
                    currentStep >= step.id ? 'text-white' : 'text-slate-600'
                  }`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {currentStep === 1 && (
              <div className="animate-in fade-in slide-in-from-right duration-500">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-900">Select Procedure</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Search tests..."
                      className="pl-9 pr-4 py-2 bg-slate-100 rounded-xl text-sm border-none focus:ring-2 focus:ring-blue-500"
                      value={serviceSearch}
                      onChange={(e) => setServiceSearch(e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {filteredServicesList.map(s => (
                    <button
                      key={s.name}
                      onClick={() => setFormData({...formData, service: s.name, servicePrice: s.price})}
                      className={`p-4 rounded-2xl border-2 text-left transition-all group ${
                        formData.service === s.name 
                          ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-100' 
                          : 'border-slate-100 hover:border-blue-200 bg-slate-50'
                      }`}
                    >
                      <span className={`font-bold block text-sm ${formData.service === s.name ? 'text-blue-700' : 'text-slate-700'}`}>{s.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tight">₦{s.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="animate-in fade-in slide-in-from-right duration-500">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Patient Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.firstName}
                      onChange={e => setFormData({...formData, firstName: e.target.value})}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.lastName}
                      onChange={e => setFormData({...formData, lastName: e.target.value})}
                      placeholder="Doe"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      placeholder="john.doe@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      placeholder="090XXXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Insurance Provider (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      value={formData.insurance}
                      onChange={e => setFormData({...formData, insurance: e.target.value})}
                      placeholder="Aetna, Blue Cross, etc."
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="animate-in fade-in slide-in-from-right duration-500">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Choose Date & Time</h3>
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-slate-700 mb-4">Select Date</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-4">Select Time Slot</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {times.map(t => (
                      <button
                        key={t}
                        onClick={() => setFormData({...formData, time: t})}
                        className={`py-3 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${
                          formData.time === t
                            ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-700 hover:border-blue-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="animate-in fade-in slide-in-from-right duration-500 py-4">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">Confirm Appointment</h3>
                  <p className="text-slate-500 text-sm">Please review your information before finalizing.</p>
                </div>
                
                <div className="space-y-4 max-w-md mx-auto">
                  {/* Service Card */}
                  <div className="bg-blue-600 text-white p-5 rounded-3xl shadow-lg shadow-blue-100">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-white/20 rounded-xl">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest opacity-80">Procedure</span>
                    </div>
                    <h4 className="text-xl font-bold mb-1">{formData.service}</h4>
                    <p className="text-blue-100 text-sm font-bold flex items-center">
                      <CreditCard className="w-4 h-4 mr-2" />
                      ₦{formData.servicePrice}
                    </p>
                  </div>

                  {/* Details List */}
                  <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-white rounded-xl shadow-sm">
                        <User className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Patient Name</p>
                        <p className="text-sm font-bold text-slate-900">{formData.firstName} {formData.lastName}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-white rounded-xl shadow-sm">
                        <Mail className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
                        <p className="text-sm font-bold text-slate-900">{formData.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-white rounded-xl shadow-sm">
                        <Phone className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Phone Number</p>
                        <p className="text-sm font-bold text-slate-900">{formData.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-white rounded-xl shadow-sm">
                        <Calendar className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Appointment Schedule</p>
                        <p className="text-sm font-bold text-slate-900">{new Date(formData.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} at {formData.time}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-8 border-t border-slate-100 flex items-center justify-between">
            <button 
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`flex items-center text-sm font-bold transition-all ${
                currentStep === 1 ? 'text-slate-300' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Previous
            </button>
            
            {currentStep < 4 ? (
              <button 
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center ${
                  !isStepValid() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700 shadow-blue-200'
                }`}
              >
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            ) : (
              <button 
                onClick={onComplete}
                className="px-10 py-4 bg-green-600 text-white font-black rounded-2xl shadow-xl shadow-green-100 hover:bg-green-700 hover:scale-[1.02] transition-all flex items-center"
              >
                Confirm & View My Reports
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
