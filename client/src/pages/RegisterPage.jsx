import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, Phone, MapPin, UserCheck, AlertCircle, ArrowRight, Leaf, ShieldCheck, Star, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { registerTranslations, authTranslations } from '../translations';


const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [location, setLocation] = useState('');
    const [nic, setNic] = useState('');
    const [role, setRole] = useState('Buyer');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [showPassword, setShowPassword] = useState(false);


    const illustrationPath = "/register_community_illustration_1774015559292.png";

    const validate = () => {
        if (name.trim().length < 3) {
            setError(t(registerTranslations.validateName));
            return false;
        }
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            setError(t(registerTranslations.validatePhone));
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError(t(authTranslations.validateEmail));
            return false;
        }
        if (password.length < 6) {
            setError(t(authTranslations.validatePassword));
            return false;
        }
        if (!location.trim()) {
            setError(t(registerTranslations.validateLocation));
            return false;
        }
        if (!nic.trim()) {
            setError(t(registerTranslations.validateNIC));
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!validate()) return;

        try {
            await register({ name, email, password, phone, location, nic, role });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || t(registerTranslations.regFailed));
        }

    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden animate-fadeIn">
            {/* Left Side: Illustration & Info */}
            <div className="hidden md:flex w-full md:w-5/12 bg-bg-light relative overflow-hidden items-center justify-center p-12">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-sun-yellow/5 rounded-full blur-3xl rotate-45"></div>

                <div className="relative z-10 space-y-12 text-center max-w-md">
                    <div className="relative group">
                        <div className="absolute -inset-10 bg-gradient-to-tr from-primary-green/10 to-sun-yellow/10 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        <img 
                            src={illustrationPath} 
                            alt="Agro-SL Community" 
                            className="w-full h-auto rounded-[4rem] shadow-2xl relative z-10 group-hover:-translate-y-4 transition-transform duration-700" 
                        />
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-5xl font-black text-text-main italic leading-none lowercase tracking-tighter">
                            {t(registerTranslations.growNetwork1)}, <br />
                            {t(registerTranslations.growNetwork2)}
                        </h2>
                        
                        <div className="space-y-4 text-left">
                            <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-gray-50 flex items-center gap-4">
                                <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-2xl">
                                    <ShieldCheck size={24} />
                                </div>
                                <p className="text-sm font-black text-text-main italic leading-none uppercase tracking-widest">{t(registerTranslations.secureIdentity)}</p>
                            </div>
                            <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-gray-50 flex items-center gap-4">
                                <div className="p-3 bg-sun-yellow/10 text-sun-yellow rounded-2xl">
                                    <Star size={24} />
                                </div>
                                <p className="text-sm font-black text-text-main italic leading-none uppercase tracking-widest">{t(registerTranslations.connectBuyers)}</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Right Side: Register Form */}
            <div className="w-full md:w-7/12 flex items-start justify-center p-6 md:p-12 bg-white relative overflow-y-auto h-screen custom-scrollbar">
                <div className="max-w-xl w-full space-y-8 animate-slideDown py-12 md:py-20">
                    {/* Header */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-4xl font-black text-text-main tracking-tight uppercase italic leading-none">
                                {t(registerTranslations.join)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">{t(registerTranslations.movement)}</span>
                            </h1>
                            <Link to="/" className="flex items-center gap-2 group md:hidden">
                                <div className="p-2 bg-primary-green text-white rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary-green/20">
                                    <Leaf size={24} />
                                </div>
                            </Link>
                        </div>
                        <p className="text-base text-gray-400 font-black uppercase tracking-widest italic">
                            {t(registerTranslations.createProfile)}
                        </p>
                    </div>


                    {error && (
                        <div className="bg-red-50 border-l-8 border-red-500 p-5 rounded-[2rem] flex items-center gap-4 animate-shake shadow-xl shadow-red-500/10">
                            <div className="p-3 bg-white text-red-500 rounded-xl shadow-sm">
                                <AlertCircle size={20} />
                            </div>
                            <p className="text-sm text-red-700 font-black italic">{error}</p>
                        </div>
                    )}

                    <form className="space-y-8" onSubmit={handleSubmit}>
                        {/* Role Selection - More Compact */}
                        <div className="space-y-4 bg-bg-light/50 p-6 rounded-[2.5rem] border border-gray-100">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] ml-2 block italic text-center">{t(registerTranslations.joiningAs)}</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('Farmer')}
                                    className={`p-6 rounded-3xl border-2 transition-all flex items-center justify-center gap-4 font-black uppercase tracking-widest text-xs italic ${role === 'Farmer' ? 'border-primary-green bg-primary-green text-white shadow-xl scale-[1.02]' : 'border-white bg-white text-gray-400 hover:border-primary-leaf/20 hover:text-primary-leaf'}`}
                                >
                                    <User size={20} />
                                    {t(registerTranslations.farmer)}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('Buyer')}
                                    className={`p-6 rounded-3xl border-2 transition-all flex items-center justify-center gap-4 font-black uppercase tracking-widest text-xs italic ${role === 'Buyer' ? 'border-primary-green bg-primary-green text-white shadow-xl scale-[1.02]' : 'border-white bg-white text-gray-400 hover:border-primary-leaf/20 hover:text-primary-leaf'}`}
                                >
                                    <UserCheck size={20} />
                                    {t(registerTranslations.buyer)}
                                </button>
                            </div>
                        </div>


                        {/* Input Grid - Better Spacing */}
                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">{t(registerTranslations.fullName)}</label>
                                    <div className="relative">
                                        <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-green transition-colors" size={18} />
                                        <input type="text" className="w-full pl-14 pr-6 py-4 bg-bg-light/50 border-2 border-transparent rounded-2xl text-text-main font-black focus:outline-none focus:border-primary-leaf focus:bg-white transition-all text-base shadow-inner" placeholder="Nimesh Perera" value={name} onChange={(e) => setName(e.target.value)} required />
                                    </div>
                                </div>

                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">{t(registerTranslations.phone)}</label>
                                    <div className="relative">
                                        <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-green transition-colors" size={18} />
                                        <input type="tel" className="w-full pl-14 pr-6 py-4 bg-bg-light/50 border-2 border-transparent rounded-2xl text-text-main font-black focus:outline-none focus:border-primary-leaf focus:bg-white transition-all text-base shadow-inner" placeholder="071 250 4162" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">{t(registerTranslations.email)}</label>
                                    <div className="relative">
                                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-green transition-colors" size={18} />
                                        <input type="email" className="w-full pl-14 pr-6 py-4 bg-bg-light/50 border-2 border-transparent rounded-2xl text-text-main font-black focus:outline-none focus:border-primary-leaf focus:bg-white transition-all text-base shadow-inner" placeholder="nimesh@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                    </div>
                                </div>

                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">{t(registerTranslations.setPass)}</label>
                                    <div className="relative">
                                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-green transition-colors" size={18} />
                                        <input 
                                            type={showPassword ? "text" : "password"} 
                                            placeholder="••••••••" 
                                            className="w-full pl-14 pr-14 py-4 bg-bg-light/50 border-2 border-transparent rounded-2xl text-text-main font-black focus:outline-none focus:border-primary-leaf focus:bg-white transition-all text-base shadow-inner" 
                                            value={password} 
                                            onChange={(e) => setPassword(e.target.value)} 
                                            required 
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-6 flex items-center text-gray-300 hover:text-primary-green transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">{t(registerTranslations.district)}</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-green transition-colors" size={18} />
                                        <input type="text" className="w-full pl-14 pr-6 py-4 bg-bg-light/50 border-2 border-transparent rounded-2xl text-text-main font-black focus:outline-none focus:border-primary-leaf transition-all text-base shadow-inner" placeholder="e.g. Matale" value={location} onChange={(e) => setLocation(e.target.value)} required />
                                    </div>
                                </div>

                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">{t(registerTranslations.nic)}</label>
                                    <div className="relative">
                                        <UserCheck className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-green transition-colors" size={18} />
                                        <input type="text" className="w-full pl-14 pr-6 py-4 bg-bg-light/50 border-2 border-transparent rounded-2xl text-text-main font-black focus:outline-none focus:border-primary-leaf transition-all text-base shadow-inner" placeholder="199512345678" value={nic} onChange={(e) => setNic(e.target.value)} required />
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="pt-4">
                            <button type="submit" className="w-full btn-primary h-16 text-lg uppercase tracking-[0.3em] italic shadow-2xl hover:scale-[1.02] transition-all group active:scale-95 shadow-primary-green/20">
                                {t(registerTranslations.registerBtn)}
                                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>

                        <p className="text-center text-gray-400 font-black uppercase tracking-widest text-xs">
                            {t(registerTranslations.alreadyAccount)} <Link to="/login" className="text-primary-green underline decoration-sun-yellow decoration-4 underline-offset-4 hover:text-primary-leaf transition-all">{t(registerTranslations.signIn)}</Link>
                        </p>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
