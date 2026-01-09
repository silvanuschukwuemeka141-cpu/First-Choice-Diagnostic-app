
import React, { useState } from 'react';
import { Report } from '../types';
import { 
  FileText, Download, Eye, Clock, Bell, Settings, LogOut, 
  TrendingUp, Calendar, AlertCircle, X, CheckCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockReports: Report[] = [
  { id: '1', date: '2023-11-15', type: 'MRI Brain', status: 'Ready', physician: 'Dr. Sarah Jenkins' },
  { id: '2', date: '2024-01-10', type: 'Chest X-Ray', status: 'Ready', physician: 'Dr. Michael Chen' },
  { id: '3', date: '2024-05-22', type: 'Abdominal Ultrasound', status: 'Pending', physician: 'Dr. Emily Watson' },
];

const healthData = [
  { name: 'Jan', value: 72 },
  { name: 'Feb', value: 75 },
  { name: 'Mar', value: 68 },
  { name: 'Apr', value: 70 },
  { name: 'May', value: 85 },
  { name: 'Jun', value: 82 },
];

const Dashboard: React.FC = () => {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadInitiate = (report: Report) => {
    setSelectedReport(report);
    setIsDownloadModalOpen(true);
  };

  const confirmDownload = () => {
    setIsDownloading(true);
    // Simulate download delay
    setTimeout(() => {
      console.log(`Downloading report: ${selectedReport?.type}`);
      setIsDownloading(false);
      setIsDownloadModalOpen(false);
      setSelectedReport(null);
      // In a real app, this would trigger the browser download
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-2">
              <div className="flex items-center space-x-3 pb-6 border-b border-slate-100 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-lg">JD</div>
                <div>
                  <p className="font-bold text-slate-900 leading-none">John Doe</p>
                  <p className="text-xs text-slate-500 mt-1">Patient #10245</p>
                </div>
              </div>
              <button className="w-full flex items-center px-4 py-3 bg-blue-50 text-blue-700 rounded-xl font-semibold">
                <FileText className="w-5 h-5 mr-3" />
                Reports
              </button>
              <button className="w-full flex items-center px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl font-medium transition-all">
                <Calendar className="w-5 h-5 mr-3" />
                Appointments
              </button>
              <button className="w-full flex items-center px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl font-medium transition-all">
                <Bell className="w-5 h-5 mr-3" />
                Notifications
              </button>
              <button className="w-full flex items-center px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl font-medium transition-all">
                <Settings className="w-5 h-5 mr-3" />
                Settings
              </button>
              <div className="pt-8 mt-8 border-t border-slate-100">
                <button className="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-medium transition-all">
                  <LogOut className="w-5 h-5 mr-3" />
                  Logout
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-grow space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Patient Dashboard</h2>
              <div className="flex space-x-2">
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span> Active Member
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-500 text-sm font-medium">Recent Scans</p>
                  <div className="p-2 bg-blue-50 rounded-lg"><Eye className="w-4 h-4 text-blue-600" /></div>
                </div>
                <p className="text-2xl font-bold text-slate-900">12 Total</p>
                <p className="text-xs text-green-600 mt-2 font-medium">+2 in last 3 months</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-500 text-sm font-medium">Active Appointments</p>
                  <div className="p-2 bg-purple-50 rounded-lg"><Calendar className="w-4 h-4 text-purple-600" /></div>
                </div>
                <p className="text-2xl font-bold text-slate-900">01 Scheduled</p>
                <p className="text-xs text-slate-500 mt-2 font-medium">Next: July 15, 2024</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-500 text-sm font-medium">Unread Reports</p>
                  <div className="p-2 bg-yellow-50 rounded-lg"><AlertCircle className="w-4 h-4 text-yellow-600" /></div>
                </div>
                <p className="text-2xl font-bold text-slate-900">01 New</p>
                <p className="text-xs text-yellow-600 mt-2 font-medium">Ready for review</p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Reports Table */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Diagnostic Reports</h3>
                  <button className="text-sm text-blue-600 font-semibold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Procedure</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {mockReports.map((report) => (
                        <tr key={report.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-slate-900">{new Date(report.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-slate-900">{report.type}</p>
                            <p className="text-xs text-slate-500">{report.physician}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              report.status === 'Ready' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {report.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end space-x-2">
                              <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="View">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => report.status === 'Ready' && handleDownloadInitiate(report)}
                                className={`p-2 transition-colors ${report.status === 'Ready' ? 'text-slate-400 hover:text-blue-600' : 'text-slate-200 cursor-not-allowed'}`} 
                                title={report.status === 'Ready' ? "Download Report" : "Report not ready"}
                              >
                                <Download className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Chart Section */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="font-bold text-slate-900">Health Progress Score</h3>
                    <p className="text-xs text-slate-500">Aggregate health metric trend</p>
                  </div>
                  <div className="p-2 bg-green-50 rounded-lg"><TrendingUp className="w-5 h-5 text-green-600" /></div>
                </div>
                <div className="flex-grow min-h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={healthData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#94a3b8', fontSize: 12}}
                        dy={10}
                      />
                      <YAxis 
                        hide 
                        domain={['dataMin - 10', 'dataMax + 10']} 
                      />
                      <Tooltip 
                        contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                        labelStyle={{fontWeight: 'bold', marginBottom: '4px'}}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#3b82f6" 
                        strokeWidth={4} 
                        dot={{fill: '#3b82f6', strokeWidth: 2, r: 6, stroke: '#fff'}} 
                        activeDot={{r: 8}}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {isDownloadModalOpen && selectedReport && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Download className="w-7 h-7 text-blue-600" />
                </div>
                <button 
                  onClick={() => setIsDownloadModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-2">Confirm Download</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                You are about to download the official diagnostic report for your <span className="font-bold text-slate-800">{selectedReport.type}</span> procedure.
              </p>

              <div className="bg-slate-50 rounded-2xl p-5 mb-8 border border-slate-100">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Calendar className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date Conducted</p>
                    <p className="text-sm font-bold text-slate-800">{new Date(selectedReport.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified By</p>
                    <p className="text-sm font-bold text-slate-800">{selectedReport.physician}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={confirmDownload}
                  disabled={isDownloading}
                  className={`w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center ${isDownloading ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isDownloading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Preparing File...</span>
                    </div>
                  ) : (
                    <span>Download PDF Report</span>
                  )}
                </button>
                <button 
                  onClick={() => setIsDownloadModalOpen(false)}
                  className="w-full py-4 text-slate-500 font-bold hover:text-slate-900 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
            <div className="bg-slate-50 px-8 py-3 text-center border-t border-slate-100">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center justify-center">
                <AlertCircle className="w-3 h-3 mr-1.5" /> Secure HIPAA Compliant Transfer
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
