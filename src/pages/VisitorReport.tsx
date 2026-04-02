import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, User, Phone, Clock, Calendar, FileText, Tag, Eye, X, Building2, Mail, MapPin, Car, FileImage } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/ui/Card';
import ReportFilter from '../components/ReportFilter';
import Button from '../components/ui/Button';

const VisitorReport = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [reportData, setReportData] = useState<any[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [viewVisitor, setViewVisitor] = useState<any | null>(null);

    const handleGenerateReport = (startDate: string, endDate: string) => {
        // Mock data representing checked-out visitors for the selected date range enriched with full details
        const mockData = [
            { id: '1', name: 'Alice Smith', mobile: '9876543210', host: 'John Doe', date: startDate, inTime: '08:27 AM', outTime: '05:30 PM', purpose: 'Meeting', type: 'WALK IN', company: 'Acme Corp', email: 'alice@acme.com', vehicleNo: 'TN01AB1234', address: '123 Tech Park, Chennai', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }, { name: 'ID_Proof.pdf', type: 'pdf' }] },
            { id: '2', name: 'Bob Jones', mobile: '9876543211', host: 'Jane Smith', date: startDate, inTime: '09:15 AM', outTime: '11:45 AM', purpose: 'Interview', type: 'PRE ENTRY', company: 'Globex Inc', email: 'bob@globex.com', vehicleNo: 'MH02CD5678', address: '456 Business Rd, Mumbai', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }] },
            { id: '3', name: 'Charlie Brown', mobile: '9876543212', host: 'Mike Johnson', date: endDate, inTime: '10:00 AM', outTime: '02:00 PM', purpose: 'Vendor Maintenance', type: 'WALK IN + VEHICLE', company: 'Initech', email: 'charlie@initech.com', vehicleNo: '-', address: '789 Industrial Est, Bangalore', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }, { name: 'Work_Order.pdf', type: 'pdf' }] },
            { id: '4', name: 'Diana Prince', mobile: '9876543213', host: 'Sarah Connor', date: startDate, inTime: '11:30 AM', outTime: '12:45 PM', purpose: 'Delivery', type: 'WALK IN', company: 'Wayne Ent', email: 'diana@wayne.com', vehicleNo: 'KA03EF9012', address: '321 Logistics Hub, Pune', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }] },
        ];
        setReportData(mockData);
        setHasSearched(true);
    };

    const filteredData = reportData.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.mobile.includes(searchQuery) ||
        item.host.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans text-text-main">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-white border-b border-border">
                <div className="px-6 py-4 flex items-center space-x-3">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ArrowLeft size={24} className="text-text-main" />
                    </button>
                    <h1 className="text-xl font-bold text-text-main">Visitor Report</h1>
                </div>
            </div>

            <div className="px-6 py-6 space-y-6">
                {/* Date Filter Component */}
                <ReportFilter onGenerateReport={handleGenerateReport} />

                {hasSearched && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        {/* Search Bar */}
                        <div className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by name, mobile, or host..."
                                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-2xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all shadow-sm"
                            />
                            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>

                        <div className="flex items-center justify-between px-1">
                            <h3 className="font-bold text-base text-text-main">Checkout Records</h3>
                            <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">{filteredData.length} Found</span>
                        </div>

                        {/* Results List */}
                        <div className="space-y-4">
                            <AnimatePresence>
                                {filteredData.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Card className="p-5 space-y-4">
                                            {/* Card Header */}
                                            <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                        <User size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-base text-gray-900 leading-tight">{item.name}</p>
                                                        <p className="text-xs font-semibold text-gray-500 mt-0.5 flex items-center">
                                                            <Phone size={12} className="mr-1" /> {item.mobile}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <button 
                                                        onClick={() => setViewVisitor(item)}
                                                        className="p-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-colors"
                                                        title="View Details"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gray-100 text-gray-500">
                                                        Checked Out
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Details Grid */}
                                            <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                                                <div>
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                                        <Calendar size={12} /> <span>Date</span>
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-800">{item.date}</span>
                                                </div>
                                                <div>
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                                        <User size={12} /> <span>Host</span>
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-800">{item.host}</span>
                                                </div>
                                                <div>
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                                        <Clock size={12} /> <span>In Time</span>
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-800">{item.inTime}</span>
                                                </div>
                                                <div>
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                                        <Clock size={12} /> <span>Out Time</span>
                                                    </span>
                                                    <span className="text-sm font-semibold text-gray-800">{item.outTime}</span>
                                                </div>
                                            </div>

                                            {/* Footer Info */}
                                            <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                                                <div className="flex items-center space-x-1.5 text-gray-500">
                                                    <Tag size={14} />
                                                    <span className="text-xs font-medium">{item.purpose}</span>
                                                </div>
                                                <span className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded-md">
                                                    {item.type}
                                                </span>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {filteredData.length === 0 && (
                                <div className="py-12 text-center">
                                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Search size={24} className="text-gray-400" />
                                    </div>
                                    <p className="text-gray-500 font-medium">No visitors found matching your search.</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {!hasSearched && (
                    <div className="py-16 text-center">
                        <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileText size={32} className="text-primary/40" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1">Generate Report</h3>
                        <p className="text-sm text-gray-500 max-w-[250px] mx-auto">Select a date range above and click generate to view all checked-out visitors.</p>
                    </div>
                )}
            </div>

            {/* View Details Modal */}
            <AnimatePresence>
                {viewVisitor && (
                    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setViewVisitor(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: '100%' }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                        >
                            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50 sticky top-0 z-10">
                                <h3 className="font-bold text-lg text-gray-900">Visitor Details</h3>
                                <button onClick={() => setViewVisitor(null)} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto scrollbar-hide space-y-6">
                                {/* Basic Info */}
                                <div>
                                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3 flex items-center space-x-2">
                                        <User size={14} /> <span>Basic Information</span>
                                    </h4>
                                    <div className="bg-gray-50 rounded-2xl p-4 space-y-3 border border-gray-100">
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-500 font-medium">Name</span>
                                            <span className="text-sm font-bold text-gray-900">{viewVisitor.name}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-500 font-medium">Company</span>
                                            <span className="text-sm font-bold text-gray-900 flex items-center space-x-1">
                                                <Building2 size={12} className="text-gray-400"/> <span>{viewVisitor.company}</span>
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-500 font-medium">Mobile</span>
                                            <span className="text-sm font-bold text-gray-900 flex items-center space-x-1">
                                                <Phone size={12} className="text-gray-400"/> <span>{viewVisitor.mobile}</span>
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-500 font-medium">Email</span>
                                            <span className="text-sm font-bold text-gray-900 flex items-center space-x-1">
                                                <Mail size={12} className="text-gray-400"/> <span>{viewVisitor.email}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Visit Details */}
                                <div>
                                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3 flex items-center space-x-2">
                                        <Tag size={14} /> <span>Visit Details</span>
                                    </h4>
                                    <div className="bg-gray-50 rounded-2xl p-4 space-y-3 border border-gray-100">
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-500 font-medium">Host Employee</span>
                                            <span className="text-sm font-bold text-gray-900">{viewVisitor.host}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-500 font-medium">Purpose</span>
                                            <span className="text-sm font-bold text-gray-900">{viewVisitor.purpose}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-xs text-gray-500 font-medium">Vehicle No</span>
                                            <span className="text-sm font-bold text-gray-900 flex items-center space-x-1">
                                                <Car size={12} className="text-gray-400"/> <span>{viewVisitor.vehicleNo}</span>
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-start">
                                            <span className="text-xs text-gray-500 font-medium">Address</span>
                                            <span className="text-sm font-bold text-gray-900 text-right max-w-[60%] flex items-start space-x-1 justify-end">
                                                <MapPin size={12} className="text-gray-400 mt-0.5 shrink-0"/> <span>{viewVisitor.address}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Documents */}
                                <div>
                                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3 flex items-center space-x-2">
                                        <FileText size={14} /> <span>Attached Documents</span>
                                    </h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {viewVisitor.documents?.map((doc: any, idx: number) => (
                                            <div key={idx} className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex flex-col items-center justify-center text-center space-y-2 hover:bg-gray-100 transition-colors cursor-pointer">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${doc.type === 'image' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'}`}>
                                                    {doc.type === 'image' ? <FileImage size={20} /> : <FileText size={20} />}
                                                </div>
                                                <span className="text-xs font-bold text-gray-700 truncate w-full px-1">{doc.name}</span>
                                            </div>
                                        ))}
                                        {(!viewVisitor.documents || viewVisitor.documents.length === 0) && (
                                            <div className="col-span-2 text-center py-4 text-sm text-gray-400 font-medium">
                                                No documents attached
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-4 border-t border-gray-100 bg-white">
                                <Button fullWidth onClick={() => setViewVisitor(null)} className="rounded-xl h-12 font-bold">
                                    Close Details
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default VisitorReport;
