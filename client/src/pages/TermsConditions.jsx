import React from 'react';
import { 
  Gavel, Scale, AlertTriangle, FileText, CheckSquare, 
  UserPlus, ShoppingCart, ShieldAlert, BookOpen, 
  RotateCcw, Ban, UserCheck, ArrowRight, Info
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { termsTranslations } from '../translations';

const TermsSection = ({ id, title, icon, children }) => (
    <section id={id} className="card p-10 md:p-12 border-0 shadow-2xl space-y-8 animate-fadeIn group">
        <div className="flex items-center gap-5 border-b border-gray-100 pb-6">
            <div className="p-4 bg-earth-brown text-white rounded-[1.5rem] shadow-xl group-hover:rotate-12 transition-transform duration-500">
                {icon}
            </div>
            <h2 className="text-3xl font-black text-earth-brown tracking-tight italic">{title}</h2>
        </div>
        <div className="text-lg text-gray-500 font-bold leading-relaxed italic space-y-4">
            {children}
        </div>
    </section>
);

const TermsConditions = () => {
    const { t } = useLanguage();

    const sections = [
        { id: 'acceptance', name: t(termsTranslations.navAcceptance), icon: <UserPlus /> },
        { id: 'conduct', name: t(termsTranslations.navConduct), icon: <UserCheck /> },
        { id: 'bidding', name: t(termsTranslations.navBidding), icon: <Gavel /> },
        { id: 'transactions', name: t(termsTranslations.navTransactions), icon: <ShoppingCart /> },
        { id: 'disputes', name: t(termsTranslations.navDisputes), icon: <Scale /> },
        { id: 'suspension', name: t(termsTranslations.navSuspension), icon: <Ban /> },
    ];

    return (
        <div className="space-y-16 py-10 max-w-7xl mx-auto px-6 animate-fadeIn pb-20">
            {/* Hero Header */}
            <header className="text-center space-y-8 py-10 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-earth-brown/5 blur-3xl rounded-full"></div>
                <div className="inline-flex items-center gap-3 bg-bg-light px-6 py-2 rounded-full border border-gray-100 shadow-sm animate-slideDown">
                    <BookOpen className="text-earth-brown" size={20} />
                    <span className="text-xs font-black uppercase tracking-widest text-earth-brown">{t(termsTranslations.legalTerms)}</span>
                </div>
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-black text-text-main tracking-tight uppercase italic leading-none">
                        {t(termsTranslations.termsHeaderMain)} <span className="text-earth-brown underline decoration-sun-yellow decoration-8 underline-offset-8">{t(termsTranslations.termsHeaderHighlight)}</span>
                    </h1>
                    <p className="text-xl text-gray-400 font-black uppercase tracking-widest max-w-3xl mx-auto italic">
                        {t(termsTranslations.termsSubtitle)}
                    </p>
                </div>
                <p className="text-sm font-black text-gray-300 uppercase tracking-widest">{t(termsTranslations.lastUpdated)}</p>
            </header>

            <div className="grid lg:grid-cols-4 gap-12 items-start">
                {/* Fixed Navigation Sidebar */}
                <aside className="lg:sticky lg:top-32 space-y-6">
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-50">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-6 ml-2 text-center">{t(termsTranslations.legalSections)}</h3>
                        <nav className="space-y-2 text-center">
                            {sections.map(section => (
                                <a 
                                    key={section.id} 
                                    href={`#${section.id}`}
                                    className="flex items-center justify-between p-4 rounded-2xl font-black text-sm uppercase tracking-widest text-gray-400 hover:bg-bg-light hover:text-earth-brown transition-all group"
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

                    {/* Legal Help Card */}
                    <div className="bg-earth-brown rounded-[2.5rem] p-10 text-white space-y-6 shadow-2xl relative overflow-hidden group">
                        <h4 className="text-xl font-black italic">{t(termsTranslations.legalHelp)}</h4>
                        <div className="space-y-4">
                            <p className="text-xs font-bold opacity-60 italic leading-relaxed">{t(termsTranslations.legalHelpText)}</p>
                            <a href="mailto:legal@agro.sl" className="flex items-center gap-3 text-sm font-bold opacity-80 hover:opacity-100">
                                <FileText size={18} className="text-sun-yellow" /> legal@agro.sl
                            </a>
                        </div>
                        <div className="absolute -bottom-6 -right-6 opacity-10 group-hover:scale-110 transition-transform">
                            <Scale size={130} />
                        </div>
                    </div>
                </aside>

                {/* Terms Sections Column */}
                <div className="lg:col-span-3 space-y-12">
                    <TermsSection id="acceptance" title={t(termsTranslations.sec1Title)} icon={<UserPlus />}>
                        <p>{t(termsTranslations.sec1Text)}</p>
                        <p className="text-sm border-l-4 border-sun-yellow pl-4 font-black text-gray-600">{t(termsTranslations.sec1Note)}</p>
                    </TermsSection>

                    <TermsSection id="conduct" title={t(termsTranslations.sec2Title)} icon={<UserCheck />}>
                        <p>{t(termsTranslations.sec2Text)}</p>
                        <div className="grid md:grid-cols-2 gap-6 pt-4">
                            {[
                                { title: t(termsTranslations.sec2Item1Title), desc: t(termsTranslations.sec2Item1Desc), img: <Scale /> },
                                { title: t(termsTranslations.sec2Item2Title), desc: t(termsTranslations.sec2Item2Desc), img: <ShieldAlert /> }
                            ].map((item, i) => (
                                <div key={i} className="p-6 bg-white border-2 border-gray-50 rounded-3xl space-y-3">
                                    <div className="text-earth-brown">{item.img}</div>
                                    <h4 className="font-black text-text-main text-sm uppercase">{item.title}</h4>
                                    <p className="text-xs text-gray-500 leading-relaxed font-bold">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </TermsSection>

                    <TermsSection id="bidding" title={t(termsTranslations.sec3Title)} icon={<Gavel />}>
                        <div className="bg-primary-green/5 p-10 rounded-[3rem] border-2 border-dashed border-primary-green/20 space-y-6">
                            <p className="text-xl font-bold text-gray-700 italic leading-relaxed">
                                {t(termsTranslations.sec3TextMain)} <span className="text-primary-green underline decoration-sun-yellow decoration-4 underline-offset-4">{t(termsTranslations.sec3TextHighlight)}</span> {t(termsTranslations.sec3TextEnd)}
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 rounded-full bg-primary-green mt-2 flex-shrink-0" />
                                    <p><strong className="text-primary-green italic uppercase text-sm tracking-widest">{t(termsTranslations.sec3Point1Title)}</strong> {t(termsTranslations.sec3Point1Text)}</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 rounded-full bg-primary-green mt-2 flex-shrink-0" />
                                    <p><strong className="text-primary-green italic uppercase text-sm tracking-widest">{t(termsTranslations.sec3Point2Title)}</strong> {t(termsTranslations.sec3Point2Text)}</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 rounded-full bg-primary-green mt-2 flex-shrink-0" />
                                    <p><strong className="text-primary-green italic uppercase text-sm tracking-widest">{t(termsTranslations.sec3Point3Title)}</strong> {t(termsTranslations.sec3Point3Text)}</p>
                                </div>
                            </div>
                        </div>
                    </TermsSection>

                    <TermsSection id="accountability" title={t(termsTranslations.sec4Title)} icon={<ShoppingCart />}>
                        <p className="text-lg font-medium text-gray-600 leading-relaxed italic border-l-4 border-primary-green pl-6 py-2">
                            {t(termsTranslations.sec4Text1Main)} <span className="text-primary-green font-black">{t(termsTranslations.sec4Text1Highlight)}</span> {t(termsTranslations.sec4Text1End)}
                        </p>
                        <p className="mt-4">{t(termsTranslations.sec4Text2)}</p>
                    </TermsSection>

                    <TermsSection id="disputes" title={t(termsTranslations.sec5Title)} icon={<Scale />}>
                        <p>{t(termsTranslations.sec5Text)}</p>
                        <ol className="list-decimal list-inside space-y-4 pl-4 marker:text-earth-brown marker:font-black">
                            <li>{t(termsTranslations.sec5Point1)}</li>
                            <li>{t(termsTranslations.sec5Point2)}</li>
                            <li>{t(termsTranslations.sec5Point3).split('**').map((part, i) => i % 2 === 1 ? <strong key={i}>{part}</strong> : part)}</li>
                        </ol>
                    </TermsSection>

                    <TermsSection id="suspension" title={t(termsTranslations.sec6Title)} icon={<Ban />}>
                        <p>{t(termsTranslations.sec6Text)}</p>
                        <div className="bg-red-50 p-8 rounded-3xl border-2 border-dashed border-red-500/20 text-red-700 space-y-4">
                            <p className="font-black italic">{t(termsTranslations.sec6Forbidden)}</p>
                            <ul className="grid md:grid-cols-2 gap-4 text-xs font-black uppercase tracking-widest">
                                {t(termsTranslations.sec6ForbiddenContent).map((item, i) => (
                                    <li key={i}>• {item}</li>
                                ))}
                            </ul>
                        </div>
                    </TermsSection>
                </div>
            </div>

            {/* Bottom Warning Alert */}
            <div className="bg-sun-yellow/10 p-12 rounded-[3.5rem] border-2 border-sun-yellow/40 flex flex-col md:flex-row items-center gap-10 shadow-2xl animate-shake">
                <div className="p-6 bg-sun-yellow rounded-3xl shadow-xl shadow-sun-yellow/30 text-earth-brown scale-110">
                    <ShieldAlert size={48} />
                </div>
                <div className="space-y-4 text-center md:text-left">
                    <h3 className="text-3xl font-black text-earth-brown italic">{t(termsTranslations.zeroTolerance)}</h3>
                    <p className="text-lg font-bold text-gray-600 leading-relaxed italic max-w-3xl">{t(termsTranslations.zeroToleranceText)}</p>
                </div>
            </div>
        </div>
    );
};

export default TermsConditions;
