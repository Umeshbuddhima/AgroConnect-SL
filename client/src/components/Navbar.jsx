import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, ShoppingBag, Info, Phone, LogIn, User, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { commonTranslations } from '../translations';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [prevScrollPos, setPrevScrollPos] = useState(0);
    const { user, logout } = useAuth();
    const { t } = useLanguage();
    const location = useLocation();

    // Handle scroll effect for glassmorphism and visibility
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.scrollY;
            
            // Glassmorphism effect
            setScrolled(currentScrollPos > 20);
            
            // Visibility logic: show if scrolling up or at top
            setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
            setPrevScrollPos(currentScrollPos);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [prevScrollPos]);

    const navLinks = useMemo(() => [
        { name: t(commonTranslations.navHome), path: '/', icon: <Leaf size={20} /> },
        { name: t(commonTranslations.navShop), path: '/shop', icon: <ShoppingBag size={20} /> },
        { name: t(commonTranslations.navContact), path: '/contact', icon: <Phone size={20} /> },
    ], [t]);

    const getDashboardPath = () => {
        if (!user) return '/login';
        if (user.role === 'Admin') return '/admin-dashboard';
        if (user.role === 'Farmer') return '/farmer-dashboard';
        return '/buyer-dashboard';
    };

    return (
        <nav className={`fixed top-0 w-full z-[100] transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'} ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-2xl py-2' : 'bg-primary-green text-white py-4'}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex justify-between items-center h-16">
                    {/* Brand */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className={`p-2.5 rounded-2xl transition-all duration-500 ${scrolled ? 'bg-primary-green text-white scale-110' : 'bg-white text-primary-green'}`}>
                            <Leaf size={24} className="group-hover:rotate-12 transition-transform" />
                        </div>
                        <span className={`text-2xl font-black tracking-tighter uppercase italic ${scrolled ? 'text-primary-green' : 'text-white'}`}>
                            Agro <span className={scrolled ? 'text-primary-leaf' : 'text-sun-yellow'}>SL</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-10">
                        <div className="flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link 
                                    key={link.path} 
                                    to={link.path} 
                                    className={`relative text-sm font-black uppercase tracking-widest hover:scale-105 transition-all ${scrolled ? 'text-text-main' : 'text-white'} ${location.pathname === link.path ? 'after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-1 after:bg-sun-yellow after:rounded-full' : ''}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="flex items-center gap-4">
                            {user ? (
                                <div className="flex items-center gap-4 border-l pl-8 border-gray-200">
                                    <Link to="/profile" className={`flex items-center gap-2 group p-1 pr-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${scrolled ? 'bg-primary-green/5 text-primary-green hover:bg-primary-green/10' : 'bg-white/10 hover:bg-white/20'}`}>
                                        <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-white shadow-sm">
                                            <img 
                                                src={user.profileImage || `https://ui-avatars.com/api/?name=${user.name}&background=2D5A27&color=fff`} 
                                                alt={user.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        {user.name.split(' ')[0]}
                                    </Link>
                                    <Link to={getDashboardPath()} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${scrolled ? 'bg-primary-green text-white shadow-lg hover:shadow-primary-green/20' : 'bg-white/10 hover:bg-white/20'}`}>
                                        <LayoutDashboard size={18} />
                                        {t(commonTranslations.navDashboard)}
                                    </Link>
                                    <button 
                                        onClick={logout} 
                                        className={`p-3 rounded-xl transition-all ${scrolled ? 'text-gray-400 hover:text-red-500 hover:bg-red-50' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                                        title={t(commonTranslations.navSignOut)}
                                    >
                                        <LogOut size={20} />
                                    </button>
                                </div>
                            ) : (
                                <Link to="/login" className={`flex items-center gap-3 px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl hover:scale-105 ${scrolled ? 'bg-sun-yellow text-primary-green shadow-sun-yellow/20' : 'bg-white text-primary-green'}`}>
                                    <LogIn size={18} />
                                    {t(commonTranslations.navSignIn)}
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Mobile Toggle */}
                    <button 
                        onClick={() => setIsOpen(!isOpen)} 
                        className={`lg:hidden p-3 rounded-2xl transition-all ${scrolled ? 'bg-bg-light text-primary-green' : 'bg-white/10 text-white'}`}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`lg:hidden overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-[500px] border-t border-gray-100 bg-white' : 'max-h-0'}`}>
                <div className="p-6 space-y-4">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.path} 
                            to={link.path} 
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-4 p-4 rounded-2xl font-black text-text-main uppercase text-sm tracking-widest hover:bg-bg-light transition-colors"
                        >
                            <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-xl">{link.icon}</div>
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-4 border-t border-gray-100 space-y-4">
                        {user ? (
                            <>
                                <Link 
                                    to={getDashboardPath()} 
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-4 p-4 rounded-2xl font-black text-white bg-primary-green uppercase text-sm tracking-widest shadow-xl"
                                >
                                    <LayoutDashboard size={20} />
                                    {t(commonTranslations.navGoDashboard)}
                                </Link>
                                <Link 
                                    to="/profile" 
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-4 p-4 rounded-2xl font-black text-text-main bg-bg-light border-2 border-gray-100 uppercase text-sm tracking-widest"
                                >
                                    <User size={20} className="text-primary-green" />
                                    {t(commonTranslations.navMyProfile || 'My Profile')}
                                </Link>
                                <button 
                                    onClick={logout} 
                                    className="w-full flex items-center gap-4 p-4 rounded-2xl font-black text-red-500 bg-red-50 uppercase text-sm tracking-widest"
                                >
                                    <LogOut size={20} />
                                    {t(commonTranslations.navSignOut)}
                                </button>
                            </>
                        ) : (
                            <Link 
                                to="/login" 
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-4 p-5 rounded-2xl font-black text-primary-green bg-sun-yellow uppercase text-sm tracking-widest shadow-xl text-center justify-center"
                            >
                                <LogIn size={20} />
                                {t(commonTranslations.navStartTrading)}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
