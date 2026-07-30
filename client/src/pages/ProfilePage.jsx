import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, Camera, Save, Loader2, CheckCircle, ShieldCheck, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileTranslations, registerTranslations } from '../translations';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
    const { user, setUser } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        bio: '',
        profileImage: '',
    });
    
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        
        const fetchProfile = async () => {
            try {
                const { data } = await API.get('/auth/profile');
                setFormData({
                    name: data.name || '',
                    email: data.email || '',
                    phone: data.phone || '',
                    location: data.location || '',
                    bio: data.bio || '',
                    profileImage: data.profileImage || '',
                });
                setLoading(false);
            } catch (err) {
                console.error('Error fetching profile:', err);
                setLoading(false);
            }
        };

        fetchProfile();
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUpdating(true);
        setMessage('');
        setError('');

        try {
            const { data } = await API.put('/auth/profile', formData);
            setUser({ ...user, ...data });
            setMessage(t(profileTranslations.updateSuccess));
            setUpdating(false);
            
            // Clear message after 3 seconds
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error('Profile update error details:', err.response?.data);
            setError(err.response?.data?.message || err.message || 'Update failed');
            setUpdating(false);
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <Loader2 className="animate-spin text-primary-green" size={48} />
            <p className="text-xl font-bold text-gray-400 uppercase italic tracking-widest">Loading identity...</p>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto py-12 px-6 animate-fadeIn">
            <div className="grid lg:grid-cols-3 gap-12">
                
                {/* Profile Card & Photo */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-white rounded-[3.5rem] p-10 shadow-2xl border border-gray-100 relative overflow-hidden text-center">
                        <div className="absolute top-0 left-0 w-full h-32 bg-primary-green/10"></div>
                        
                        <div className="relative z-10 space-y-6">
                            <div className="relative inline-block group">
                                <img 
                                    src={formData.profileImage || `https://ui-avatars.com/api/?name=${formData.name}&background=2D5A27&color=fff&size=200`} 
                                    alt={formData.name} 
                                    className="w-48 h-48 rounded-[3rem] object-cover ring-8 ring-white shadow-2xl transition-transform group-hover:scale-105"
                                />
                                <div className="absolute -bottom-4 -right-4 bg-sun-yellow text-primary-green p-4 rounded-2xl shadow-xl border-4 border-white">
                                    <Camera size={24} />
                                </div>
                            </div>
                            
                            <div className="space-y-1">
                                <h2 className="text-3xl font-black text-text-main italic tracking-tighter uppercase">{formData.name}</h2>
                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{user?.role}</p>
                            </div>
                            
                            <div className="pt-6 border-t border-gray-100">
                                {user?.isVerified ? (
                                    <div className="flex items-center justify-center gap-2 text-primary-leaf font-black uppercase text-[10px] tracking-widest bg-primary-leaf/5 py-4 rounded-2xl border border-primary-leaf/10">
                                        <ShieldCheck size={16} /> Verified Agricultural Entity
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-2 text-red-500 font-black uppercase text-[10px] tracking-widest bg-red-50 py-4 rounded-2xl border border-red-100">
                                        <Info size={16} /> Verification Pending
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit Form */}
                <div className="lg:col-span-2 space-y-8">
                    <header className="space-y-2">
                        <h1 className="text-5xl font-black text-text-main tracking-tight uppercase italic leading-none">
                            {t(profileTranslations.title)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">Record</span>
                        </h1>
                        <p className="text-lg text-gray-400 font-black uppercase tracking-widest italic">{t(profileTranslations.subtitle)}</p>
                    </header>

                    {message && (
                        <div className="bg-primary-leaf/10 border-l-8 border-primary-leaf p-6 rounded-3xl flex items-center gap-4 animate-slideDown shadow-lg">
                            <CheckCircle className="text-primary-green" size={24} />
                            <p className="font-black text-primary-green italic">{message}</p>
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-50 border-l-8 border-red-500 p-6 rounded-3xl animate-shake">
                            <p className="text-red-700 font-black italic">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-100 space-y-10">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="group space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 flex items-center gap-2 italic">
                                    <User size={12} /> {t(registerTranslations.fullName)}
                                </label>
                                <input 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-8 py-5 bg-bg-light/50 border-2 border-transparent rounded-[2rem] font-black text-lg focus:outline-none focus:border-primary-leaf focus:bg-white transition-all shadow-inner"
                                />
                            </div>

                            <div className="group space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 flex items-center gap-2 italic">
                                    <Mail size={12} /> {t(registerTranslations.email)}
                                </label>
                                <input 
                                    value={formData.email}
                                    disabled
                                    className="w-full px-8 py-5 bg-gray-100 border-2 border-transparent rounded-[2rem] font-black text-lg text-gray-400 cursor-not-allowed italic"
                                />
                            </div>

                            <div className="group space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 flex items-center gap-2 italic">
                                    <Phone size={12} /> {t(registerTranslations.phone)}
                                </label>
                                <input 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-8 py-5 bg-bg-light/50 border-2 border-transparent rounded-[2rem] font-black text-lg focus:outline-none focus:border-primary-leaf focus:bg-white transition-all shadow-inner"
                                />
                            </div>

                            <div className="group space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 flex items-center gap-2 italic">
                                    <MapPin size={12} /> {t(registerTranslations.district)}
                                </label>
                                <input 
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full px-8 py-5 bg-bg-light/50 border-2 border-transparent rounded-[2rem] font-black text-lg focus:outline-none focus:border-primary-leaf focus:bg-white transition-all shadow-inner"
                                />
                            </div>
                        </div>

                        <div className="group space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 flex items-center gap-2 italic">
                                <Camera size={12} /> {t(profileTranslations.uploadImage)}
                            </label>
                            <input 
                                name="profileImage"
                                value={formData.profileImage}
                                onChange={handleChange}
                                placeholder="Paste image URL here"
                                className="w-full px-8 py-5 bg-bg-light/50 border-2 border-transparent rounded-[2rem] font-black text-lg focus:outline-none focus:border-primary-leaf focus:bg-white transition-all shadow-inner italic"
                            />
                        </div>

                        <div className="group space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 flex items-center gap-2 italic">
                                <Info size={12} /> {t(profileTranslations.bioLabel)}
                            </label>
                            <textarea 
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                rows="4"
                                placeholder={t(profileTranslations.bioPlaceholder)}
                                className="w-full px-8 py-6 bg-bg-light/50 border-2 border-transparent rounded-[2.5rem] font-black text-lg focus:outline-none focus:border-primary-leaf focus:bg-white transition-all shadow-inner italic resize-none"
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            disabled={updating}
                            className="w-full h-20 bg-primary-green hover:bg-primary-leaf text-white rounded-[2rem] font-black uppercase text-xl italic tracking-[0.3em] shadow-2xl shadow-primary-green/30 transition-all flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                        >
                            {updating ? <Loader2 className="animate-spin" /> : <Save />}
                            {updating ? t(profileTranslations.updating) : t(profileTranslations.saveChanges)}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
