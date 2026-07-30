import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Bell, X, ShieldAlert } from 'lucide-react';

const AnnouncementBanner = ({ role }) => {
    const [announcement, setAnnouncement] = useState(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const fetchLatest = async () => {
            try {
                const res = await API.get(`/admin/announcements/latest?role=${role || 'All'}`);
                if (res.data) {
                    setAnnouncement(res.data);
                }
            } catch (error) {
                console.error('Error fetching announcement:', error);
            }
        };
        fetchLatest();
    }, [role]);

    if (!announcement || !isVisible) return null;

    const urgencyStyles = {
        'Emergency': 'bg-red-600 border-red-800 text-white',
        'Alert': 'bg-sun-yellow border-earth-brown text-earth-brown',
        'Normal': 'bg-primary-green border-sun-yellow text-white'
    };

    const currentStyle = urgencyStyles[announcement.urgency] || urgencyStyles.Normal;
    const accentColor = announcement.urgency === 'Alert' ? 'text-earth-brown/60' : 'text-sun-yellow/60';
    const iconColor = announcement.urgency === 'Alert' ? 'bg-earth-brown text-white' : 'bg-sun-yellow text-primary-green';

    return (
        <div className={`relative overflow-hidden p-6 md:p-8 rounded-[2.5rem] shadow-2xl border-b-8 animate-slideDown italic group mb-8 transition-all duration-700 ${currentStyle}`}>
            <div className={`absolute top-0 right-0 w-32 h-32 ${announcement.urgency === 'Emergency' ? 'bg-white/10' : 'bg-sun-yellow/10'} -mr-16 -mt-16 rounded-full group-hover:scale-110 transition-transform`}></div>
            
            <div className="flex items-center gap-6 relative z-10">
                <div className={`p-4 rounded-2xl shadow-lg ${announcement.urgency === 'Emergency' ? 'animate-pulse' : 'animate-bounce'} ${iconColor}`}>
                    <Bell size={28} />
                </div>
                
                <div className="flex-grow space-y-1">
                    <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${announcement.urgency === 'Alert' ? 'text-earth-brown' : 'text-sun-yellow'}`}>
                            {announcement.urgency === 'Emergency' ? 'EMERGENCY BROADCAST' : 'System Broadcast'}
                        </span>
                        <div className={`h-px flex-grow ${announcement.urgency === 'Alert' ? 'bg-earth-brown/30' : 'bg-sun-yellow/30'}`}></div>
                    </div>
                    <p className="text-xl md:text-2xl font-black tracking-tight leading-tight uppercase">
                        {announcement.message}
                    </p>
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${accentColor}`}>
                        Transmitted: {new Date(announcement.createdAt).toLocaleString()} • Admin Command Center
                    </p>
                </div>

                <button 
                    onClick={() => setIsVisible(false)}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all border border-white/10"
                >
                    <X size={20} />
                </button>
            </div>
            
            <div className="absolute bottom-4 right-10 flex items-center gap-2 opacity-20 pointer-events-none">
                <ShieldAlert size={48} />
                <span className="text-4xl font-black uppercase italic tracking-tighter">AGRO-SL</span>
            </div>
        </div>
    );
};

export default AnnouncementBanner;
