import React, { useMemo } from 'react';
import { ShoppingBag, Gavel, Cpu, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { servicesTranslations } from '../translations';

const Services = () => {
    const { t } = useLanguage();

    const services = useMemo(() => [
        {
            id: 1,
            title: t(servicesTranslations.directTitle),
            description: t(servicesTranslations.directDesc),
            icon: <ShoppingBag size={48} />,
            color: "bg-primary-green",
            features: [t(servicesTranslations.directF1), t(servicesTranslations.directF2), t(servicesTranslations.directF3)]
        },
        {
            id: 2,
            title: t(servicesTranslations.biddingTitle),
            description: t(servicesTranslations.biddingDesc),
            icon: <Gavel size={48} />,
            color: "bg-sun-yellow text-primary-green",
            features: [t(servicesTranslations.biddingF1), t(servicesTranslations.biddingF2), t(servicesTranslations.biddingF3)]
        },
        {
            id: 3,
            title: t(servicesTranslations.aiTitle),
            description: t(servicesTranslations.aiDesc),
            icon: <Cpu size={48} />,
            color: "bg-primary-leaf",
            features: [t(servicesTranslations.aiF1), t(servicesTranslations.aiF2), t(servicesTranslations.aiF3)]
        }
    ], [t]);

    return (
        <div className="space-y-16 py-10">
            <header className="text-center max-w-3xl mx-auto space-y-6">
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-black text-text-main tracking-tight uppercase italic leading-none">
                        {t(servicesTranslations.serviceHeaderMain)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">{t(servicesTranslations.serviceHeaderHighlight)}</span>
                    </h1>
                </div>
                <p className="text-lg text-gray-600 font-medium">
                    {t(servicesTranslations.serviceSubtitle)}
                </p>
            </header>

            <div className="grid md:grid-cols-3 gap-10">
                {services.map((service) => (
                    <div key={service.id} className="group card h-full flex flex-col items-center text-center p-12 hover:scale-[1.02] transition-transform duration-300 shadow-xl border-t-8 border-primary-green">
                        <div className={`p-8 rounded-3xl ${service.color} mb-8 group-hover:rotate-6 transition-transform shadow-lg`}>
                            {service.icon}
                        </div>
                        <h2 className="text-2xl font-black mb-6">{service.title}</h2>
                        <p className="text-gray-600 mb-8 leading-relaxed font-semibold">{service.description}</p>
                        
                        <div className="w-full space-y-4 mb-10">
                            {service.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3 font-bold text-sm text-gray-700 justify-center">
                                    <CheckCircle size={18} className="text-primary-leaf" />
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <Link to="/register" className="mt-auto flex items-center gap-2 font-black text-primary-green uppercase tracking-widest hover:underline hover:gap-4 transition-all">
                            {t(servicesTranslations.getStarted)} <ArrowRight size={20} />
                        </Link>
                    </div>
                ))}
            </div>

            <section className="bg-earth-brown text-white rounded-[2.5rem] p-12 text-center overflow-hidden relative shadow-2xl">
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <h2 className="text-3xl font-black italic">{t(servicesTranslations.customPlan)}</h2>
                    <p className="text-lg opacity-80 font-semibold">{t(servicesTranslations.customPlanText)}</p>
                    <Link to="/contact">
                        <button className="bg-sun-yellow text-primary-green px-12 py-5 rounded-2xl text-xl font-black hover:scale-110 transition-transform mt-6 shadow-2xl">
                            {t(servicesTranslations.contactAgents)}
                        </button>
                    </Link>
                </div>
                <div className="absolute -bottom-20 -right-20 opacity-10">
                    <ShoppingBag size={300} />
                </div>
            </section>
        </div>
    );
};

export default Services;
