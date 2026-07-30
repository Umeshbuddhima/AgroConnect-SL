import React, { useState } from 'react';
import { 
  ShieldCheck, Lock, Eye, Mail, Info, FileText, Database, 
  Trash2, UserCheck, Smartphone, MapPin, CheckCircle, 
  ArrowRight, CreditCard, Cookie
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { privacyTranslations } from '../translations';

const PrivacySection = ({ id, title, icon, children }) => (
    <section id={id} className="card p-10 md:p-12 border-0 shadow-2xl space-y-8 animate-fadeIn group">
        <div className="flex items-center gap-5 border-b border-gray-100 pb-6">
            <div className="p-4 bg-primary-leaf text-white rounded-[1.5rem] shadow-xl group-hover:rotate-12 transition-transform duration-500">
                {icon}
            </div>
            <h2 className="text-3xl font-black text-primary-green tracking-tight italic">{title}</h2>
        </div>
        <div className="text-lg text-gray-500 font-bold leading-relaxed italic space-y-4">
            {children}
        </div>
    </section>
);

const PrivacyPolicy = () => {
    const { t } = useLanguage();

    const sections = [
        { id: 'collection', name: t(privacyTranslations.navCollection), icon: <Database /> },
        { id: 'usage', name: t(privacyTranslations.navUsage), icon: <Info /> },
        { id: 'security', name: t(privacyTranslations.navSecurity), icon: <Lock /> },
        { id: 'rights', name: t(privacyTranslations.navRights), icon: <UserCheck /> },
        { id: 'cookies', name: t(privacyTranslations.navCookies), icon: <Cookie /> },
    ];

    return (
        <div className="space-y-16 py-10 max-w-7xl mx-auto px-6 animate-fadeIn">
            {/* Hero Header */}
            <header className="text-center space-y-8 py-10 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-green/5 blur-3xl rounded-full"></div>
                <div className="inline-flex items-center gap-3 bg-bg-light px-6 py-2 rounded-full border border-gray-100 shadow-sm animate-slideDown">
                    <ShieldCheck className="text-primary-green" size={20} />
                    <span className="text-xs font-black uppercase tracking-widest text-primary-green">{t(privacyTranslations.safeSecure)}</span>
                </div>
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-black text-text-main tracking-tight uppercase italic leading-none">
                        {t(privacyTranslations.privacyHeaderMain)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">{t(privacyTranslations.privacyHeaderHighlight)}</span> {t(privacyTranslations.privacyHeaderEnd)}
                    </h1>
                    <p className="text-xl text-gray-400 font-black uppercase tracking-widest max-w-2xl mx-auto italic">
                        {t(privacyTranslations.privacySubtitle)}
                    </p>
                </div>

                <p className="text-sm font-black text-gray-300 uppercase tracking-widest">{t(privacyTranslations.lastUpdated)}</p>
            </header>

            <div className="grid lg:grid-cols-4 gap-12 items-start">
                {/* Fixed Navigation Sidebar */}
                <aside className="lg:sticky lg:top-32 space-y-6">
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-50">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-6 ml-2">{t(privacyTranslations.quickNav)}</h3>
                        <nav className="space-y-2">
                            {sections.map(section => (
                                <a 
                                    key={section.id} 
                                    href={`#${section.id}`}
                                    className="flex items-center justify-between p-4 rounded-2xl font-black text-sm uppercase tracking-widest text-gray-400 hover:bg-bg-light hover:text-primary-green transition-all group"
                                >
                                    <div className="flex items-center gap-3 text-left">
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                            {React.cloneElement(section.icon, { size: 16 })}
                                        </div>
                                        <span className="leading-tight">{section.name}</span>
                                    </div>
                                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Contact Sidebar Card */}
                    <div className="bg-gradient-agro rounded-[2.5rem] p-10 text-white space-y-6 shadow-2xl relative overflow-hidden group">
                        <h4 className="text-xl font-black italic">{t(privacyTranslations.privacyHelp)}</h4>
                        <div className="space-y-4">
                            <a href="mailto:privacy@agro.sl" className="flex items-center gap-3 text-sm font-bold opacity-80 hover:opacity-100">
                                <Mail size={18} className="text-sun-yellow" /> privacy@agro.sl
                            </a>
                        </div>
                        <div className="absolute -bottom-6 -right-6 opacity-10 group-hover:scale-110 transition-transform">
                            <ShieldCheck size={120} />
                        </div>
                    </div>
                </aside>

                {/* Privacy Sections Column */}
                <div className="lg:col-span-3 space-y-12">
                    <PrivacySection id="collection" title={t(privacyTranslations.sec1Title)} icon={<Database />}>
                        <p>{t(privacyTranslations.sec1Text)}</p>
                        <div className="grid md:grid-cols-2 gap-4 pt-4">
                            {[
                                { title: t(privacyTranslations.sec1Item1Title), desc: t(privacyTranslations.sec1Item1Desc), icon: <UserCheck /> },
                                { title: t(privacyTranslations.sec1Item2Title), desc: t(privacyTranslations.sec1Item2Desc), icon: <Smartphone /> },
                                { title: t(privacyTranslations.sec1Item3Title), desc: t(privacyTranslations.sec1Item3Desc), icon: <MapPin /> },
                                { title: t(privacyTranslations.sec1Item4Title), desc: t(privacyTranslations.sec1Item4Desc), icon: <CreditCard /> }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 p-5 bg-bg-light rounded-2xl border border-gray-100">
                                    <div className="text-primary-green pt-1">{item.icon}</div>
                                    <div>
                                        <p className="font-black text-text-main text-sm uppercase">{item.title}</p>
                                        <p className="text-xs text-gray-500 font-bold leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </PrivacySection>

                    <PrivacySection id="usage" title={t(privacyTranslations.sec2Title)} icon={<Info />}>
                        <p>{t(privacyTranslations.sec2Text)}</p>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-primary-green mt-2 flex-shrink-0" />
                                <span><strong className="text-primary-green">{t(privacyTranslations.sec2Point1Title)}</strong> {t(privacyTranslations.sec2Point1Text)}</span>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-primary-green mt-2 flex-shrink-0" />
                                <span><strong className="text-primary-green">{t(privacyTranslations.sec2Point2Title)}</strong> {t(privacyTranslations.sec2Point2Text)}</span>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-primary-green mt-2 flex-shrink-0" />
                                <span><strong className="text-primary-green">{t(privacyTranslations.sec2Point3Title)}</strong> {t(privacyTranslations.sec2Point3Text)}</span>
                            </li>
                        </ul>
                    </PrivacySection>

                    <PrivacySection id="security" title={t(privacyTranslations.sec3Title)} icon={<Lock />}>
                        <p>{t(privacyTranslations.sec3Text)}</p>
                        <div className="bg-bg-light p-10 rounded-[3rem] border-2 border-dashed border-gray-200 space-y-4">
                            <div className="flex items-center gap-4 text-primary-green">
                                <ShieldCheck size={32} />
                                <p className="font-black text-primary-green italic">{t(privacyTranslations.sec3HighlightTitleMain)}</p>
                            </div>
                            <p className="text-gray-600 font-medium leading-relaxed">{t(privacyTranslations.sec3HighlightText)}</p>
                            <p>{t(privacyTranslations.sec3BottomMain)}<strong>{t(privacyTranslations.sec3BottomHighlight1)}</strong>{t(privacyTranslations.sec3BottomMid)}<strong>{t(privacyTranslations.sec3BottomHighlight2)}</strong>{t(privacyTranslations.sec3BottomEnd)}</p>
                        </div>
                    </PrivacySection>

                    <PrivacySection id="rights" title={t(privacyTranslations.sec4Title)} icon={<UserCheck />}>
                        <p>{t(privacyTranslations.sec4Text)}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <button className="flex items-center gap-4 p-6 bg-white border-2 border-gray-100 rounded-[2rem] hover:border-primary-leaf hover:shadow-xl transition-all text-left">
                                <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-xl">
                                    <Eye size={24} />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-black text-text-main text-sm uppercase truncate">{t(privacyTranslations.sec4Item1Title)}</p>
                                    <p className="text-[10px] text-gray-400 font-bold leading-tight">{t(privacyTranslations.sec4Item1Desc)}</p>
                                </div>
                            </button>
                            <button className="flex items-center gap-4 p-6 bg-white border-2 border-gray-100 rounded-[2rem] hover:border-red-500 hover:shadow-xl transition-all text-left">
                                <div className="p-3 bg-red-50 text-red-500 rounded-xl">
                                    <Trash2 size={24} />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-black text-text-main text-sm uppercase truncate">{t(privacyTranslations.sec4Item2Title)}</p>
                                    <p className="text-[10px] text-gray-400 font-bold leading-tight">{t(privacyTranslations.sec4Item2Desc)}</p>
                                </div>
                            </button>
                        </div>
                    </PrivacySection>

                    <section id="cookies" className="card p-10 md:p-12 border-0 shadow-2xl space-y-8 animate-fadeIn group">
                        <div className="flex items-center gap-5 border-b border-gray-100 pb-6">
                            <div className="p-4 bg-primary-leaf text-white rounded-[1.5rem] shadow-xl group-hover:rotate-12 transition-transform duration-500">
                                <Cookie />
                            </div>
                            <h2 className="text-3xl font-black text-primary-green tracking-tight italic">{t(privacyTranslations.sec5Title)}</h2>
                        </div>
                        <div className="text-lg text-gray-500 font-bold leading-relaxed italic space-y-4">
                            <p>{t(privacyTranslations.sec5Text1)}</p>
                            <p className="mt-4 p-5 bg-sun-yellow/10 rounded-2xl border-l-8 border-sun-yellow italic text-sm font-black text-earth-brown">{t(privacyTranslations.sec5Highlight)}</p>
                        </div>
                    </section>
                </div>
            </div>

            {/* Support CTA */}
            <section className="bg-primary-green p-16 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden group">
                <div className="relative z-10 space-y-6 max-w-xl text-center md:text-left">
                    <h2 className="text-4xl font-black italic leading-none">{t(privacyTranslations.ctaTitle)}</h2>
                    <p className="text-xl font-bold opacity-80 italic">{t(privacyTranslations.ctaSubtitle)}</p>
                </div>
                <button className="relative z-10 bg-sun-yellow text-primary-green px-12 py-5 rounded-2xl text-xl font-black hover:scale-105 transition-all shadow-xl uppercase tracking-widest whitespace-nowrap">
                    {t(privacyTranslations.ctaBtn)}
                </button>
                <div className="absolute top-0 right-0 p-20 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                    <Database size={300} />
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
