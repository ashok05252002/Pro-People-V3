import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, X, Clock, Car, User, Phone, Tag, Eye, Edit2, Building2, Mail, MapPin, FileImage, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

type Visitor = {
    id: string;
    name: string;
    company: string;
    email: string;
    mobile: string;
    host: string;
    inTime: string;
    outTime: string;
    vehicleNo: string;
    status: 'Pending' | 'Checked In' | 'Checked Out' | 'Rejected';
    bookingType: string;
    purpose: string;
    address: string;
    documents: { name: string; type: 'image' | 'pdf' }[];
};

const VisitorCheckInOut = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'Check In' | 'Check Out'>('Check In');

    // Mock data enriched with details for the view modal
    const [visitors, setVisitors] = useState<Visitor[]>([
        { id: '1', name: 'Alice Smith', company: 'Acme Corp', email: 'alice@acme.com', mobile: '5138058628', host: 'John Doe', inTime: '31/03/2026 08:27 AM', outTime: '-', vehicleNo: 'TN01AB1234', status: 'Pending', bookingType: 'WALK IN + VEHICLE', purpose: 'Business Meeting', address: '123 Tech Park, Chennai', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }, { name: 'ID_Proof.pdf', type: 'pdf' }] },
        { id: '2', name: 'Bob Jones', company: 'Globex Inc', email: 'bob@globex.com', mobile: '0979887411', host: 'Jane Smith', inTime: '31/03/2026 07:48 AM', outTime: '-', vehicleNo: 'MH02CD5678', status: 'Checked In', bookingType: 'WALK IN + VEHICLE', purpose: 'Interview', address: '456 Business Rd, Mumbai', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }] },
        { id: '3', name: 'Charlie Brown', company: 'Initech', email: 'charlie@initech.com', mobile: '3164487051', host: 'Mike Johnson', inTime: '31/03/2026 09:00 AM', outTime: '-', vehicleNo: '-', status: 'Pending', bookingType: 'PRE ENTRY', purpose: 'Vendor Maintenance', address: '789 Industrial Est, Bangalore', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }, { name: 'Work_Order.pdf', type: 'pdf' }] },
        { id: '4', name: 'Diana Prince', company: 'Wayne Ent', email: 'diana@wayne.com', mobile: '6653841373', host: 'Sarah Connor', inTime: '31/03/2026 07:44 AM', outTime: '-', vehicleNo: 'KA03EF9012', status: 'Checked In', bookingType: 'WALK IN + VEHICLE', purpose: 'Delivery', address: '321 Logistics Hub, Pune', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }] },
        { id: '5', name: 'Evan Wright', company: 'Stark Ind', email: 'evan@stark.com', mobile: '0744666438', host: 'John Doe', inTime: '31/03/2026 07:39 AM', outTime: '31/03/2026 05:30 PM', vehicleNo: '-', status: 'Checked Out', bookingType: 'WALK IN', purpose: 'Consulting', address: '654 Innovation Blvd, Delhi', documents: [{ name: 'Visitor_Photo.jpg', type: 'image' }] },
    ]);

    // Modals State
    const [viewVisitor, setViewVisitor] = useState<Visitor | null>(null);
    
    // Edit Modal State
    const [editVisitor, setEditVisitor] = useState<Visitor | null>(null);
    const [editFormData, setEditFormData] = useState({
        name: '', company: '', email: '', mobile: '', host: '',
        date: '', time: '', vehicleNo: '', purpose: '', address: ''
    });

    const handleApprove = (id: string) => {
        setVisitors(visitors.map(v => v.id === id ? { ...v, status: 'Checked In' } : v));
    };

    const handleReject = (id: string) => {
        setVisitors(visitors.map(v => v.id === id ? { ...v, status: 'Rejected' } : v));
    };

    const handleCheckOut = (id: string) => {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const dateString = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const formattedTime = `${dateString} ${timeString}`;

        setVisitors(visitors.map(v => v.id === id ? { ...v, status: 'Checked Out', outTime: formattedTime } : v));
    };

    // Full Edit Helpers
    const handleOpenEdit = (visitor: Visitor) => {
        // Extract date and time from "DD/MM/YYYY HH:MM AM/PM"
        let dateVal = '';
        let timeVal = '';
        try {
            const parts = visitor.inTime.split(' ');
            if (parts.length === 3) {
                const [dd, mm, yyyy] = parts[0].split('/');
                dateVal = `${yyyy}-${mm}-${dd}`;
                
                const [time, ampm] = [parts[1], parts[2]];
                let [hours, minutes] = time.split(':');
                let h = parseInt(hours, 10);
                if (ampm === 'PM' && h < 12) h += 12;
                if (ampm === 'AM' && h === 12) h = 0;
                timeVal = `${h.toString().padStart(2, '0')}:${minutes}`;
            }
        } catch (e) {
            console.error("Error parsing date/time", e);
        }

        setEditFormData({
            name: visitor.name,
            company: visitor.company,
            email: visitor.email,
            mobile: visitor.mobile,
            host: visitor.host,
            purpose: visitor.purpose,
            vehicleNo: visitor.vehicleNo,
            address: visitor.address,
            date: dateVal,
            time: timeVal
        });
        setEditVisitor(visitor);
    };

    const handleSaveEdit = () => {
        if (!editVisitor) return;
        
        // Reconstruct inTime
        let formattedTime = editVisitor.inTime;
        if (editFormData.date && editFormData.time) {
            const [yyyy, mm, dd] = editFormData.date.split('-');
            let [hours, minutes] = editFormData.time.split(':');
            let h = parseInt(hours, 10);
            const ampm = h >= 12 ? 'PM' : 'AM';
            h = h % 12;
            h = h ? h : 12; // the hour '0' should be '12'
            formattedTime = `${dd}/${mm}/${yyyy} ${h.toString().padStart(2, '0')}:${minutes} ${ampm}`;
        }

        setVisitors(visitors.map(v => v.id === editVisitor.id ? { 
            ...v, 
            name: editFormData.name,
            company: editFormData.company,
            email: editFormData.email,
            mobile: editFormData.mobile,
            host: editFormData.host,
            purpose: editFormData.purpose,
            vehicleNo: editFormData.vehicleNo,
            address: editFormData.address,
            inTime: formattedTime 
        } : v));
        
        setEditVisitor(null);
    };

    const filteredVisitors = visitors.filter(v => {
        if (activeTab === 'Check In') return v.status === 'Pending';
        if (activeTab === 'Check Out') return v.status === 'Checked In' || v.status === 'Checked Out';
        return true;
    });

    return (
        <div className="min-h-screen bg-gray-50 pb-24 font-sans text-text-main">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-white border-b border-border">
                <div className="px-6 py-4 flex items-center space-x-3">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ArrowLeft size={24} className="text-text-main" />
                    </button>
                    <h1 className="text-xl font-bold text-text-main">Visitor Check In/Out</h1>
                </div>

                {/* Tabs */}
                <div className="px-6 pb-3">
                    <div className="bg-gray-100 p-1 rounded-2xl flex relative">
                        <button
                            onClick={() => setActiveTab('Check In')}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all z-10 ${activeTab === 'Check In' ? 'bg-white text-primary shadow-sm' : 'text-gray-400'}`}
                        >
                            Check In (Approval)
                        </button>
                        <button
                            onClick={() => setActiveTab('Check Out')}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all z-10 ${activeTab === 'Check Out' ? 'bg-white text-primary shadow-sm' : 'text-gray-400'}`}
                        >
                            Check Out
                        </button>
                    </div>
                </div>
            </div>

            {/* List */}
            <div className="px-6 py-6 space-y-4">
                <AnimatePresence mode="popLayout">
                    {filteredVisitors.map((visitor) => (
                        <motion.div
                            key={visitor.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Card className="p-5 space-y-4 relative">
                                {/* Card Header */}
                                <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <User size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-lg text-gray-900 leading-tight">{visitor.name}</p>
                                            <p className="text-xs font-semibold text-gray-500 mt-0.5">{visitor.bookingType}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        {/* Edit Button for Pre-Entry Pending Visitors */}
                                        {activeTab === 'Check In' && visitor.bookingType === 'PRE ENTRY' && visitor.status === 'Pending' && (
                                            <button 
                                                onClick={() => handleOpenEdit(visitor)}
                                                className="p-1.5 bg-primary/10 hover:bg-primary/20 rounded-full text-primary transition-colors"
                                                title="Edit Details"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                        )}
                                        <button 
                                            onClick={() => setViewVisitor(visitor)}
                                            className="p-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-colors"
                                            title="View Details"
                                        >
                                            <Eye size={16} />
                                        </button>
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                            visitor.status === 'Checked In' ? 'bg-success/10 text-success' :
                                            visitor.status === 'Checked Out' ? 'bg-gray-100 text-gray-500' :
                                            'bg-warning/10 text-warning'
                                        }`}>
                                            {visitor.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Details Grid */}
                                <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                                    <div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                            <Phone size={12} /> <span>Mobile</span>
                                        </span>
                                        <span className="text-sm font-semibold text-gray-800">{visitor.mobile}</span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                            <User size={12} /> <span>Host</span>
                                        </span>
                                        <span className="text-sm font-semibold text-gray-800">{visitor.host}</span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                            <Clock size={12} /> <span>In Time</span>
                                        </span>
                                        <span className="text-sm font-semibold text-gray-800">{visitor.inTime}</span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1 mb-1">
                                            <Clock size={12} /> <span>Out Time</span>
                                        </span>
                                        <span className={`text-sm font-semibold ${visitor.outTime !== '-' ? 'text-error' : 'text-gray-800'}`}>
                                            {visitor.outTime}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions based on Tab */}
                                {activeTab === 'Check In' && visitor.status === 'Pending' && (
                                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                                        <button
                                            onClick={() => handleApprove(visitor.id)}
                                            className="py-2.5 bg-success text-white rounded-xl text-sm font-bold hover:bg-success/90 transition-all flex items-center justify-center space-x-1.5 shadow-sm active:scale-95"
                                        >
                                            <CheckCircle size={16} />
                                            <span>Approve</span>
                                        </button>
                                        <button
                                            onClick={() => handleReject(visitor.id)}
                                            className="py-2.5 bg-error text-white rounded-xl text-sm font-bold hover:bg-error/90 transition-all flex items-center justify-center space-x-1.5 shadow-sm active:scale-95"
                                        >
                                            <X size={16} />
                                            <span>Reject</span>
                                        </button>
                                    </div>
                                )}

                                {activeTab === 'Check Out' && (
                                    <div className="pt-3 border-t border-gray-100">
                                        {visitor.status === 'Checked In' ? (
                                            <Button
                                                fullWidth
                                                onClick={() => handleCheckOut(visitor.id)}
                                                className="h-12 rounded-xl font-bold bg-gray-900 hover:bg-gray-800 text-white shadow-md active:scale-95"
                                            >
                                                Check Out Now
                                            </Button>
                                        ) : (
                                            <div className="h-12 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-500">
                                                Checked out at {visitor.outTime.split(' ')[1]} {visitor.outTime.split(' ')[2]}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {filteredVisitors.length === 0 && (
                    <div className="py-16 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Tag size={24} className="text-gray-400" />
                        </div>
                        <p className="text-gray-500 font-medium">No visitors found in this list.</p>
                    </div>
                )}
            </div>

            {/* Edit Details Modal */}
            <AnimatePresence>
                {editVisitor && (
                    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setEditVisitor(null)}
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
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">Edit Pre-Entry</h3>
                                    <p className="text-xs text-gray-500">Update details for {editVisitor.name}</p>
                                </div>
                                <button onClick={() => setEditVisitor(null)} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto scrollbar-hide space-y-5">
                                {/* Form Fields */}
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Visitor Name</label>
                                    <input 
                                        type="text" 
                                        value={editFormData.name} 
                                        onChange={e => setEditFormData({...editFormData, name: e.target.value})} 
                                        className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Mobile</label>
                                        <input 
                                            type="tel" 
                                            value={editFormData.mobile} 
                                            onChange={e => setEditFormData({...editFormData, mobile: e.target.value})} 
                                            className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Email</label>
                                        <input 
                                            type="email" 
                                            value={editFormData.email} 
                                            onChange={e => setEditFormData({...editFormData, email: e.target.value})} 
                                            className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Company</label>
                                    <input 
                                        type="text" 
                                        value={editFormData.company} 
                                        onChange={e => setEditFormData({...editFormData, company: e.target.value})} 
                                        className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Expected Date</label>
                                        <input 
                                            type="date" 
                                            value={editFormData.date} 
                                            onChange={e => setEditFormData({...editFormData, date: e.target.value})} 
                                            className="w-full h-12 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Expected Time</label>
                                        <input 
                                            type="time" 
                                            value={editFormData.time} 
                                            onChange={e => setEditFormData({...editFormData, time: e.target.value})} 
                                            className="w-full h-12 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Host Employee</label>
                                        <input 
                                            type="text" 
                                            value={editFormData.host} 
                                            onChange={e => setEditFormData({...editFormData, host: e.target.value})} 
                                            className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Vehicle No</label>
                                        <input 
                                            type="text" 
                                            value={editFormData.vehicleNo} 
                                            onChange={e => setEditFormData({...editFormData, vehicleNo: e.target.value})} 
                                            className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Purpose</label>
                                    <input 
                                        type="text" 
                                        value={editFormData.purpose} 
                                        onChange={e => setEditFormData({...editFormData, purpose: e.target.value})} 
                                        className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Address</label>
                                    <input 
                                        type="text" 
                                        value={editFormData.address} 
                                        onChange={e => setEditFormData({...editFormData, address: e.target.value})} 
                                        className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all text-gray-800"
                                    />
                                </div>
                            </div>
                            
                            <div className="p-4 border-t border-gray-100 bg-white grid grid-cols-2 gap-3">
                                <Button variant="secondary" onClick={() => setEditVisitor(null)} className="rounded-xl font-bold h-12">Cancel</Button>
                                <Button onClick={handleSaveEdit} className="rounded-xl shadow-lg shadow-primary/30 font-bold h-12">Save Changes</Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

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
                                        {viewVisitor.documents.map((doc, idx) => (
                                            <div key={idx} className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex flex-col items-center justify-center text-center space-y-2 hover:bg-gray-100 transition-colors cursor-pointer">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${doc.type === 'image' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'}`}>
                                                    {doc.type === 'image' ? <FileImage size={20} /> : <FileText size={20} />}
                                                </div>
                                                <span className="text-xs font-bold text-gray-700 truncate w-full px-1">{doc.name}</span>
                                            </div>
                                        ))}
                                        {viewVisitor.documents.length === 0 && (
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

export default VisitorCheckInOut;
