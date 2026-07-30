import React from 'react';
import { 
  PencilLine, FileUp, Gavel, CheckCircle, Smartphone, HelpCircle, 
  ArrowRight, Search, LayoutDashboard, Truck, ShieldCheck, 
  BookOpen, Star, Zap, ShoppingBag
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { guideTranslations } from '../translations';

const Step = ({ icon, title, description, idx, colorClass }) => (
    <div className="bg-white p-10 rounded-[3rem] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-700 border border-gray-100 relative group overflow-hidden">
        {/* Modern Interactive Number Background */}
        <div className={`absolute -top-4 -right-4 p-10 text-8xl font-black transition-all duration-700 select-none pointer-events-none group-hover:scale-125 group-hover:-translate-x-4 group-hover:translate-y-4 opacity-[0.03] group-hover:opacity-10 ${colorClass.replace('bg-', 'text-')}`}>
            0{idx}
        </div>
        
        <div className={`p-4 rounded-2xl w-fit mb-8 text-white shadow-xl group-hover:rotate-[360deg] group-hover:scale-110 transition-all duration-1000 ${colorClass}`}>
            {icon}
        </div>
        
        <div className="relative z-10 space-y-4">
            <h3 className="text-2xl font-black text-text-main italic leading-tight group-hover:text-primary-green transition-colors">{title}</h3>
            <p className="text-lg text-gray-500 font-bold leading-relaxed italic group-hover:text-gray-700 transition-colors">{description}</p>
        </div>
    </div>
);

const SectionHeader = ({ title, subtitle, icon, colorClass, illustration }) => (
    <div className="grid md:grid-cols-2 gap-12 items-center mb-16 animate-fadeIn">
        <div className="space-y-6">
            <div className={`inline-flex items-center gap-3 px-6 py-2 rounded-full border border-gray-100 shadow-sm ${colorClass} bg-white ring-8 ring-gray-50/50`}>
                {icon}
                <span className="text-xs font-black uppercase tracking-[0.2em]">{title}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-text-main italic leading-none lowercase tracking-tighter">
                {subtitle}
            </h2>
            <div className="w-20 h-2 bg-sun-yellow rounded-full"></div>
        </div>
        <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-green/5 to-sun-yellow/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <img src={illustration} alt={title} className="w-full h-auto rounded-[3.5rem] shadow-2xl relative z-10 group-hover:-translate-y-2 transition-transform duration-700" />
        </div>
    </div>
);

const UserGuides = () => {
    const { t } = useLanguage();
    // These are the generated image paths. Replace with actual paths if needed.
    const farmerImg = "/farmer_guide_illustration_1774014448202.png";
    const buyerImg = "/buyer_guide_illustration_1774014452352.png";
    const biddingImg = "/secure_bidding_illustration_1774014472015.png";

    const sections = [
        { id: 'farmer', name: t(guideTranslations.navFarmer), icon: <PencilLine size={16} /> },
        { id: 'buyer', name: t(guideTranslations.navBuyer), icon: <ShoppingBag size={16} /> },
        { id: 'bidding', name: t(guideTranslations.navBidding), icon: <Gavel size={16} /> },
    ];

    return (
        <div className="space-y-32 py-10 max-w-7xl mx-auto px-6 overflow-hidden pb-20">
            {/* Hero Header */}
            <header className="text-center space-y-8 py-10 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-green/5 blur-3xl rounded-full"></div>
                <div className="inline-flex items-center gap-3 bg-bg-light px-8 py-3 rounded-full border border-gray-100 shadow-xl animate-slideDown">
                    <BookOpen className="text-primary-green" size={24} />
                    <span className="text-sm font-black uppercase tracking-[0.3em] text-primary-green italic">{t(guideTranslations.manual)}</span>
                </div>
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-black text-text-main tracking-tight uppercase italic leading-none">
                        {t(guideTranslations.guideHeaderMain)} <span className="text-earth-brown underline decoration-sun-yellow decoration-8 underline-offset-8">{t(guideTranslations.guideHeaderHighlight)}</span>
                    </h1>
                    <p className="text-xl text-gray-400 font-black uppercase tracking-widest max-w-3xl mx-auto italic">
                        {t(guideTranslations.guideSubtitle)}
                    </p>
                </div>
            </header>

            <div className="grid lg:grid-cols-4 gap-12 items-start">
                {/* Navigation Sidebar */}
                <aside className="lg:sticky lg:top-32 space-y-6">
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-50">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] mb-6 ml-2 text-center">{t(guideTranslations.guideIndex)}</h3>
                        <nav className="space-y-2">
                            {sections.map(section => (
                                <a 
                                    key={section.id} 
                                    href={`#${section.id}`}
                                    className="flex items-center justify-between p-4 rounded-2xl font-black text-sm uppercase tracking-widest text-gray-400 hover:bg-bg-light hover:text-primary-green transition-all group"
                                >
                                    <div className="flex items-center gap-3 text-left">
                                        <div className="shrink-0">{section.icon}</div>
                                        <span className="leading-tight">{section.name}</span>
                                    </div>
                                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div className="bg-sun-yellow rounded-[2.5rem] p-10 text-primary-green space-y-4 shadow-2xl relative overflow-hidden group border-4 border-white">
                        <Star size={48} className="absolute top-4 right-4 text-primary-green/10" />
                        <h4 className="text-xl font-black italic">{t(guideTranslations.proTip)}</h4>
                        <p className="text-xs font-bold leading-relaxed italic">{t(guideTranslations.proTipText)}</p>
                        <button className="text-[10px] font-black uppercase tracking-widest underline decoration-2 underline-offset-4">{t(guideTranslations.learnMore)}</button>
                    </div>
                </aside>

                {/* Content Sections */}
                <div className="lg:col-span-3 space-y-32">
                    
                    {/* Farmer Section */}
                    <section id="farmer" className="space-y-12">
                        <SectionHeader 
                            title={t(guideTranslations.farmerTitle)} 
                            subtitle={t(guideTranslations.farmerSubtitle)} 
                            icon={<PencilLine className="text-primary-green" />} 
                            colorClass="text-primary-green"
                            illustration={farmerImg}
                        />
                        <div className="grid md:grid-cols-2 gap-8">
                            <Step idx={1} colorClass="bg-primary-green" icon={<Smartphone />} title={t(guideTranslations.farmerStep1Title)} description={t(guideTranslations.farmerStep1Desc)} />
                            <Step idx={2} colorClass="bg-primary-green" icon={<FileUp />} title={t(guideTranslations.farmerStep2Title)} description={t(guideTranslations.farmerStep2Desc)} />
                            <Step idx={3} colorClass="bg-primary-green" icon={<LayoutDashboard />} title={t(guideTranslations.farmerStep3Title)} description={t(guideTranslations.farmerStep3Desc)} />
                            <Step idx={4} colorClass="bg-primary-green" icon={<Truck />} title={t(guideTranslations.farmerStep4Title)} description={t(guideTranslations.farmerStep4Desc)} />
                        </div>
                    </section>

                    {/* Buyer Section */}
                    <section id="buyer" className="space-y-12">
                        <SectionHeader 
                            title={t(guideTranslations.buyerTitle)} 
                            subtitle={t(guideTranslations.buyerSubtitle)} 
                            icon={<ShoppingBag className="text-primary-leaf" />} 
                            colorClass="text-primary-leaf"
                            illustration={buyerImg}
                        />
                        <div className="grid md:grid-cols-2 gap-8">
                            <Step idx={1} colorClass="bg-primary-leaf" icon={<Search />} title={t(guideTranslations.buyerStep1Title)} description={t(guideTranslations.buyerStep1Desc)} />
                            <Step idx={2} colorClass="bg-primary-leaf" icon={<Zap />} title={t(guideTranslations.buyerStep2Title)} description={t(guideTranslations.buyerStep2Desc)} />
                            <Step idx={3} colorClass="bg-primary-leaf" icon={<ShieldCheck />} title={t(guideTranslations.buyerStep3Title)} description={t(guideTranslations.buyerStep3Desc)} />
                            <Step idx={4} colorClass="bg-primary-leaf" icon={<CheckCircle />} title={t(guideTranslations.buyerStep4Title)} description={t(guideTranslations.buyerStep4Desc)} />
                        </div>
                    </section>

                    {/* Bidding Section */}
                    <section id="bidding" className="space-y-12">
                        <SectionHeader 
                            title={t(guideTranslations.biddingTitle)} 
                            subtitle={t(guideTranslations.biddingSubtitle)} 
                            icon={<Gavel className="text-earth-brown" />} 
                            colorClass="text-earth-brown"
                            illustration={biddingImg}
                        />
                        <div className="grid md:grid-cols-2 gap-8">
                            <Step idx={1} colorClass="bg-earth-brown" icon={<Gavel />} title={t(guideTranslations.biddingStep1Title)} description={t(guideTranslations.biddingStep1Desc)} />
                            <Step idx={2} colorClass="bg-earth-brown" icon={<ArrowRight />} title={t(guideTranslations.biddingStep2Title)} description={t(guideTranslations.biddingStep2Desc)} />
                            <Step idx={3} colorClass="bg-earth-brown" icon={<ShieldCheck />} title={t(guideTranslations.biddingStep3Title)} description={t(guideTranslations.biddingStep3Desc)} />
                            <Step idx={4} colorClass="bg-earth-brown" icon={<Star />} title={t(guideTranslations.biddingStep4Title)} description={t(guideTranslations.biddingStep4Desc)} />
                        </div>
                    </section>

                    {/* Support Banner */}
                    <div className="bg-primary-green p-16 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden group">
                        <div className="relative z-10 space-y-6 max-w-xl text-center md:text-left">
                            <h2 className="text-4xl font-black italic italic leading-none lowercase tracking-tighter">{t(guideTranslations.stillHelp)}</h2>
                            <p className="text-xl text-gray-400 font-bold italic">
                                {t(guideTranslations.stillHelpTextPre)} <span className="text-sun-yellow underline">{t(guideTranslations.stillHelpTextHighlight)}</span> {t(guideTranslations.stillHelpTextEnd)}
                            </p>
                        </div>
                        <div className="relative z-10 flex flex-col gap-4">
                            <button className="bg-sun-yellow text-primary-green px-12 py-5 rounded-[2rem] text-xl font-black hover:scale-105 transition-all shadow-xl uppercase tracking-widest">
                                {t(guideTranslations.whatsappBtn)}
                            </button>
                            <p className="text-center text-xs font-black opacity-60 uppercase tracking-widest">{t(guideTranslations.helpCenter)} +94 712 504 162</p>
                        </div>
                        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserGuides;
