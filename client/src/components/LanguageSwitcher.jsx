import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, ArrowRightLeft } from 'lucide-react';

const LanguageSwitcher = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="fixed bottom-40 left-5  z-[100] group flex items-center gap-4 bg-white/10 backdrop-blur-2xl border border-white/20 p-2 pr-6 rounded-full shadow-2xl hover:bg-white hover:border-primary-leaf scale-90 md:scale-100 transition-all duration-500 animate-slideDown"
        >
            <div className={`p-4 rounded-full transition-all duration-700 shadow-xl ${language === 'en' ? 'bg-primary-green text-white rotate-0' : 'bg-sun-yellow text-primary-green rotate-180'}`}>
                <Globe size={24} />
            </div>
            <div className="text-left">
                <p className={`text-[10px] font-black uppercase tracking-widest ${language === 'en' ? 'text-gray-400' : 'text-primary-green'}`}>
                    {language === 'en' ? 'SWITCH TO' : 'භාෂාව වෙනස් කරන්න'}
                </p>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-text-main italic tracking-tighter">
                        {language === 'en' ? 'සිංහල (Sinhala)' : 'English'}
                    </span>
                    <ArrowRightLeft size={14} className="text-primary-leaf group-hover:rotate-180 transition-transform duration-700" />
                </div>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-primary-green/5 blur-xl -z-10 rounded-full group-hover:bg-sun-yellow/10 transition-colors"></div>
        </button>
    );
};

export default LanguageSwitcher;
