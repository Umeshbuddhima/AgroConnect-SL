import React from 'react';
import { Target, Users, ShieldCheck, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { aboutTranslations } from '../translations';

const AboutUs = () => {
    const { t } = useLanguage();

    return (
        <div className="space-y-20 py-10 animate-fadeIn">
            {/* Hero Section */}
            <section className="text-center space-y-8 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-black text-text-main tracking-tight uppercase italic leading-none">
                    {t(aboutTranslations.aboutHeaderMain)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">{t(aboutTranslations.aboutHeaderHighlight)}</span> {t(aboutTranslations.aboutHeaderEnd)}
                </h1>
                <p className="text-xl text-gray-500 font-bold italic uppercase tracking-widest leading-relaxed">
                    {t(aboutTranslations.aboutSubtitle)}
                </p>
            </section>

            {/* Mission Section */}
            <section className="grid md:grid-cols-2 gap-16 items-stretch">
                <div className="space-y-10 flex flex-col justify-center">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black text-text-main flex items-center gap-4 italic tracking-tighter">
                            <div className="p-3 bg-sun-yellow text-primary-green rounded-2xl shadow-lg shadow-sun-yellow/20">
                                <Target size={32} />
                            </div>
                            {t(aboutTranslations.missionTitle)}
                        </h2>
                        <p className="text-lg text-gray-500 font-semibold italic leading-relaxed">
                            {t(aboutTranslations.missionDesc)}
                        </p>
                    </div>
                    <ul className="space-y-6">
                        <li className="flex items-center gap-4 font-black text-sm text-text-main uppercase tracking-widest group">
                            <div className="p-2 bg-primary-green/10 text-primary-green rounded-xl group-hover:scale-110 transition-transform">
                                <ShieldCheck size={24} />
                            </div>
                            {t(aboutTranslations.missionF1)}
                        </li>
                        <li className="flex items-center gap-4 font-black text-sm text-text-main uppercase tracking-widest group">
                            <div className="p-2 bg-primary-green/10 text-primary-green rounded-xl group-hover:scale-110 transition-transform">
                                <TrendingUp size={24} />
                            </div>
                            {t(aboutTranslations.missionF2)}
                        </li>
                        <li className="flex items-center gap-4 font-black text-sm text-text-main uppercase tracking-widest group">
                            <div className="p-2 bg-primary-green/10 text-primary-green rounded-xl group-hover:scale-110 transition-transform">
                                <Users size={24} />
                            </div>
                            {t(aboutTranslations.missionF3)}
                        </li>
                    </ul>
                </div>
                <div className="bg-primary-green rounded-[3.5rem] p-12 text-white flex flex-col justify-center space-y-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
                    <h3 className="text-3xl font-black italic tracking-tighter">{t(aboutTranslations.whyTechTitle)}</h3>
                    <p className="text-lg opacity-90 leading-relaxed font-bold italic">
                        {t(aboutTranslations.whyTechDesc)}
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4 relative z-10">
                        <div className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-4 rounded-2xl font-black uppercase text-xs tracking-widest">
                            {t(aboutTranslations.statFarmers)}
                        </div>
                        <div className="bg-sun-yellow text-primary-green px-6 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl">
                            {t(aboutTranslations.statSales)}
                        </div>
                    </div>
                </div>
            </section>

            {/* National Vision Section */}
            <section className="bg-earth-brown text-white p-12 md:p-20 rounded-[4rem] text-center space-y-10 shadow-3xl relative overflow-hidden group">
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
                <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter text-sun-yellow relative z-10">
                    {t(aboutTranslations.visionTitle)}
                </h2>
                <div className="max-w-4xl mx-auto text-xl md:text-3xl font-bold italic leading-tight text-white/90 relative z-10">
                    {t(aboutTranslations.visionQuote)}
                </div>
                <div className="pt-6 relative z-10 opacity-30 group-hover:opacity-100 transition-opacity">
                    <ShieldCheck size={100} className="mx-auto" />
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
