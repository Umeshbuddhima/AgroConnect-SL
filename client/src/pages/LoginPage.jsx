import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, AlertCircle, ArrowRight, ShieldCheck, Leaf, Star, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { authTranslations } from '../translations';


const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [showPassword, setShowPassword] = useState(false);
clientInformation

    const illustrationPath = "/login_welcome_illustration_1774015402621.png";

    const validate = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError(t(authTranslations.validateEmail));
            return false;
        }
        if (password.length < 6) {
            setError(t(authTranslations.validatePassword));
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!validate()) return;

        try {
            const user = await login(email, password);
            // Dynamic redirect based on role
            if (user.role === 'Admin') navigate('/admin-dashboard');
            else if (user.role === 'Farmer') navigate('/farmer-dashboard');
            else navigate('/buyer-dashboard');
        } catch (err) {
            setError(err.response?.data?.message || t(authTranslations.loginFailed));
        }

    };

    return (
        //<div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden animate-fadeIn">
       <div className="min-h-screen flex flex-col md:flex-row pt-5 md:pt-5 bg-white overflow-hidden animate-fadeIn"> 
            
            {/* Left Side: Login Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 relative">
                <div className="absolute top-0 left-0 p-8">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="p-2 bg-primary-green text-white rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary-green/20">
                            <Leaf size={24} />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase italic text-primary-green">
                            Agro <span className="text-sun-yellow">SL</span>
                        </span>
                    </Link>
                </div>

                <div className="max-w-md w-full space-y-10 animate-slideDown">
                    <div className="space-y-4">
                        <h1 className="text-5xl font-black text-text-main tracking-tight uppercase italic leading-none">
                            {t(authTranslations.welcomePre)} {t(authTranslations.welcome)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">{t(authTranslations.back)}</span>
                        </h1>
                        <p className="text-lg text-gray-400 font-black uppercase tracking-widest italic">
                            {t(authTranslations.accessProfile)}
                        </p>
                    </div>


                    {error && (
                        <div className="bg-red-50 border-l-8 border-red-500 p-6 rounded-3xl flex items-center gap-4 animate-shake shadow-xl shadow-red-500/10">
                            <div className="p-3 bg-white text-red-500 rounded-xl shadow-sm">
                                <AlertCircle size={24} />
                            </div>
                            <p className="text-sm text-red-700 font-black italic">{error}</p>
                        </div>
                    )}

                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div className="group space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-2">{t(authTranslations.emailLabel)}</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-gray-300 group-focus-within:text-primary-green transition-colors">
                                        <Mail size={22} />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="block w-full pl-16 pr-6 py-5 bg-gray-50 border-2 border-transparent rounded-[2rem] text-text-main font-black focus:outline-none focus:border-primary-leaf focus:bg-white transition-all text-lg shadow-inner"
                                        placeholder={t(authTranslations.emailPlaceholder)}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="group space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-2">{t(authTranslations.passwordLabel)}</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-gray-300 group-focus-within:text-primary-green transition-colors">
                                        <Lock size={22} />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="block w-full pl-16 pr-16 py-5 bg-gray-50 border-2 border-transparent rounded-[2rem] text-text-main font-black focus:outline-none focus:border-primary-leaf focus:bg-white transition-all text-lg shadow-inner"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-6 flex items-center text-gray-300 hover:text-primary-green transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-4">
                            <div className="flex items-center gap-2">
                                <input id="remember-me" type="checkbox" className="w-5 h-5 rounded-lg border-2 border-gray-200 text-primary-green focus:ring-primary-leaf" />
                                <label htmlFor="remember-me" className="text-sm font-black text-gray-400 uppercase tracking-widest">{t(authTranslations.keepActive)}</label>
                            </div>
                            <Link to="/faq" className="text-sm font-black text-primary-leaf hover:text-primary-green transition-colors">{t(authTranslations.forgotPassword)}</Link>
                        </div>

                        <button type="submit" className="w-full btn-primary h-40 text-xl uppercase tracking-[0.3em] italic shadow-2xl hover:scale-105 transition-all group active:scale-95 shadow-primary-green/20">
                            {t(authTranslations.unlockBtn)}
                            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                        </button>

                        <div className="text-center pt-4">
                            <p className="text-gray-400 font-black uppercase tracking-widest text-sm">
                                {t(authTranslations.firstTime)} <Link to="/register" className="text-primary-green underline decoration-sun-yellow decoration-4 underline-offset-4 hover:text-primary-leaf transition-all">{t(authTranslations.joinCommunity)}</Link>
                            </p>
                        </div>

                    </form>
                </div>
            </div>

            {/* Right Side: Visual & Info */}
            <div className="hidden md:flex w-1/2 bg-bg-light relative overflow-hidden items-center justify-center p-20">
                {/* Background Decorations */}
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-green/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-sun-yellow/5 rounded-full blur-3xl rotate-45"></div>

                <div className="relative z-10 space-y-12 text-center">
                    <div className="relative group">
                        <div className="absolute -inset-10 bg-gradient-to-tr from-primary-green/10 to-sun-yellow/10 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        <img 
                            src={illustrationPath} 
                            alt="Agro-SL Welcome" 
                            className="max-w-md h-auto rounded-[4rem] shadow-2xl relative z-10 group-hover:-translate-y-4 transition-transform duration-700" 
                        />
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-5xl font-black text-text-main italic leading-none lowercase tracking-tighter">
                            {t(authTranslations.bridgingGap).split('between')[0]} <br />
                            <span className="text-primary-green">{t(authTranslations.bridgingGap).includes('Sowing') ? 'Sowing' : t(authTranslations.bridgingGap).split(' ')[0]}</span> and <span className="text-earth-brown">{t(authTranslations.bridgingGap).includes('Selling') ? 'Selling' : t(authTranslations.bridgingGap).split(' ')[1]}</span>.
                        </h2>
                        
                        <div className="grid grid-cols-2 gap-6 pt-6 text-left">
                            <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-gray-50 flex items-center gap-4">
                                <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-2xl">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{t(authTranslations.trustStore)}</p>
                                    <p className="text-sm font-black text-text-main italic leading-none">{t(authTranslations.verifiedFarmers)}</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-gray-50 flex items-center gap-4">
                                <div className="p-3 bg-sun-yellow/10 text-sun-yellow rounded-2xl">
                                    <Star size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{t(authTranslations.marketplace)}</p>
                                    <p className="text-sm font-black text-text-main italic leading-none">{t(authTranslations.realTimeBidding)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default LoginPage;
