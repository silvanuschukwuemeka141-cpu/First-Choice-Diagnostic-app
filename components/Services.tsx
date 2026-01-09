
import React, { useState, useMemo } from 'react';
import { Service } from '../types';
import { 
  Scan, Zap, Microscope, Eye, HeartPulse, HardDrive, Shield, 
  Search, Filter, Activity, FlaskConical, Dna, Waves, Truck, ChevronRight
} from 'lucide-react';

interface ServicesProps {
  onBook: () => void;
}

const servicesData: (Service & { category: 'imaging' | 'lab' | 'specialized', subCategory: string })[] = [
  // Laboratory Services
  { id: 'fbc', name: 'FBC (Full Blood Count)', description: 'Comprehensive blood check for infection, anemia, and immune health.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '7,000', category: 'lab', subCategory: 'Haematology' },
  { id: 'genotype', name: 'Genotype (Electrophoresis)', description: 'Determination of hemoglobin genotype (AA, AS, SS).', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '4,000', category: 'lab', subCategory: 'Haematology' },
  { id: 'fbs', name: 'FBS (Fasting Blood Sugar)', description: 'Glucose monitoring for diabetic management.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '3,000', category: 'lab', subCategory: 'Clinical Chemistry' },
  { id: 'lipid', name: 'Lipid Profile', description: 'Total cholesterol, HDL, LDL and Triglycerides.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '12,000', category: 'lab', subCategory: 'Clinical Chemistry' },
  { id: 'urinalysis', name: 'Urinalysis', description: 'Chemical and microscopic evaluation of urine.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '2,000', category: 'lab', subCategory: 'Microbiology' },
  { id: 'mcs', name: 'M/C/S (Culture & Sensitivity)', description: 'Testing for bacterial growth and antibiotic sensitivity.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '12,000', category: 'lab', subCategory: 'Microbiology' },
  { id: 'hiv', name: 'HIV I & II Screening', description: 'Confidential rapid screening for HIV antibodies.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '4,000', category: 'lab', subCategory: 'Serology' },
  { id: 'vdrl', name: 'VDRL (Syphilis Screening)', description: 'Standard screening for Treponema infection.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '2,500', category: 'lab', subCategory: 'Serology' },
  { id: 'psa', name: 'PSA (Prostate Antigen)', description: 'Hormonal screening for prostate health.', image: 'https://images.unsplash.com/photo-1579152128802-e95b9b1ad75a?auto=format&fit=crop&q=80&w=400', price: '18,000', category: 'lab', subCategory: 'Hormonal' },

  // Imaging Services
  { id: 'digital-xray', name: 'Digital Chest X-Ray', description: 'High-resolution lung and heart imaging.', image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=400', price: '15,000', category: 'imaging', subCategory: 'Radiology' },
  { id: 'pelvic-uss', name: 'Pelvic Ultrasound', description: 'Evaluation of reproductive and pelvic organs.', image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400', price: '4,000', category: 'imaging', subCategory: 'Ultrasound' },
  { id: 'obstetric-uss', name: 'Obstetric Ultrasound', description: 'Fetal health monitoring and 4D scanning.', image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400', price: '10,000', category: 'imaging', subCategory: 'Ultrasound' },
  { id: 'mri', name: 'MRI (Brain/Spine)', description: 'Cross-sectional high-detail magnetic imaging.', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400', price: '60,000+', category: 'imaging', subCategory: 'Radiology' },
  
  // Specialized
  { id: 'dna', name: 'DNA Paternity Test', description: 'Legal and peace-of-mind DNA matching.', image: 'https://images.unsplash.com/photo-1583911800222-779836184aa1?auto=format&fit=crop&q=80&w=400', price: '380,000', category: 'specialized', subCategory: 'Genetics' },
  { id: 'ecg', name: 'ECG (Heart Rhythm)', description: 'Electrical tracing of the heart activity.', image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&q=80&w=400', price: '15,000', category: 'specialized', subCategory: 'Cardiology' },
];

const Services: React.FC<ServicesProps> = ({ onBook }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'imaging' | 'lab' | 'specialized'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return servicesData.filter(service => {
      const matchesTab = activeTab === 'all' || service.category === activeTab;
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           service.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  // Fix: Explicitly typing categories to prevent 'unknown' inference in JSX mapping
  const categories = useMemo<Record<string, typeof servicesData>>(() => {
    const groups: Record<string, typeof servicesData> = {};
    filteredServices.forEach(s => {
      if (!groups[s.subCategory]) groups[s.subCategory] = [];
      groups[s.subCategory].push(s);
    });
    return groups;
  }, [filteredServices]);

  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-blue-600 font-black uppercase tracking-widest text-xs mb-4">Our Medical Portfolios</p>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Test Directory</h2>
          <p className="text-slate-500 font-medium text-lg">
            High-precision clinical testing and digital imaging tailored for accurate results and faster recovery.
          </p>
        </div>

        <div className="sticky top-20 z-40 mb-12">
          <div className="flex flex-col lg:flex-row gap-4 bg-white p-3 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="relative flex-grow">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search for a test (e.g. FBC, MRI, Malaria...)"
                className="w-full pl-14 pr-6 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2 p-1">
              {[
                { id: 'all', label: 'All Services' },
                { id: 'lab', label: 'Laboratory' },
                { id: 'imaging', label: 'Imaging' },
                { id: 'specialized', label: 'Specialized' },
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-20">
          {/* Fix: Ensured categories iteration uses correctly typed items to avoid 'unknown' mapping error on line 110 */}
          {(Object.entries(categories) as [string, typeof servicesData][]).map(([subCat, items]) => (
            <div key={subCat} className="animate-in fade-in slide-in-from-bottom duration-500">
              <div className="flex items-center mb-8">
                <div className="w-12 h-1 bg-blue-600 rounded-full mr-4"></div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{subCat}</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((service) => (
                  <div key={service.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col group h-full relative">
                    <div className="relative h-44 overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="mb-4">
                        <h4 className="text-lg font-black text-slate-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">{service.name}</h4>
                        <p className="text-slate-500 text-xs leading-relaxed font-medium line-clamp-2">
                          {service.description}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="text-blue-600 font-black text-sm uppercase">₦{service.price}</div>
                        <button 
                          onClick={onBook}
                          className="p-2.5 bg-slate-50 hover:bg-blue-600 hover:text-white rounded-xl text-slate-400 transition-all flex items-center justify-center group/btn"
                        >
                          <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[3rem] shadow-sm border border-slate-100">
            <Microscope className="w-20 h-20 text-slate-200 mx-auto mb-6" />
            <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">No results matched</h3>
            <p className="text-slate-500 font-medium">Please try a different search term or browse our main categories.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
