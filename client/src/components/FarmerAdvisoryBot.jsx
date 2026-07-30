import React, { useState, useEffect, useRef } from 'react';
import { 
    MessageSquare, X, ChevronRight, CornerDownLeft, 
    Leaf, Bug, Zap, HandCoins, Info 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { advisoryBotTranslations } from '../translations';
import { motion, AnimatePresence } from 'framer-motion';

const FarmerAdvisoryBot = ({ isEmbedded = false }) => {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(isEmbedded);
    const [currentView, setCurrentView] = useState('categories'); // categories, questions, answer
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedQA, setSelectedQA] = useState(null);
    const chatRef = useRef(null);

    const categories = [
        { id: 'pests', icon: <Bug size={20} />, label: t(advisoryBotTranslations.categories.pests) },
        { id: 'fertilizer', icon: <Leaf size={20} />, label: t(advisoryBotTranslations.categories.fertilizer) },
        { id: 'market', icon: <Zap size={20} />, label: t(advisoryBotTranslations.categories.market) },
        { id: 'government', icon: <HandCoins size={20} />, label: t(advisoryBotTranslations.categories.government) },
        { id: 'dashboard', icon: <Info size={20} />, label: t(advisoryBotTranslations.categories.dashboard) },
    ];

    const qaData = {
        pests: [
            { q: t(advisoryBotTranslations.q_paddyPests), a: t(advisoryBotTranslations.a_paddyPests) },
            { q: t(advisoryBotTranslations.q_heavyRain), a: t(advisoryBotTranslations.a_heavyRain) },
        ],
        fertilizer: [
            { q: t(advisoryBotTranslations.q_carrotFertilizer), a: t(advisoryBotTranslations.a_carrotFertilizer) },
            { q: t(advisoryBotTranslations.q_organic), a: t(advisoryBotTranslations.a_organic) },
            { q: t(advisoryBotTranslations.q_paddyOrganic), a: t(advisoryBotTranslations.a_paddyOrganic) },
            { q: t(advisoryBotTranslations.q_paddyHarvestTime), a: t(advisoryBotTranslations.a_paddyHarvestTime) },
        ],
        market: [
            { q: t(advisoryBotTranslations.q_betterPrice), a: t(advisoryBotTranslations.a_betterPrice) },
            { q: t(advisoryBotTranslations.q_verifiedBuyers), a: t(advisoryBotTranslations.a_verifiedBuyers) },
            { q: t(advisoryBotTranslations.q_trackAuctions), a: t(advisoryBotTranslations.a_trackAuctions) },
            { q: t(advisoryBotTranslations.q_transportBulk), a: t(advisoryBotTranslations.a_transportBulk) },
        ],
        dashboard: [
            { q: t(advisoryBotTranslations.q_expiring), a: t(advisoryBotTranslations.a_expiring) },
            { q: t(advisoryBotTranslations.q_editProduct), a: t(advisoryBotTranslations.a_editProduct) },
            { q: t(advisoryBotTranslations.q_verifyWait), a: t(advisoryBotTranslations.a_verifyWait) },
        ],
        government: [
            { q: t(advisoryBotTranslations.q_subsidies), a: t(advisoryBotTranslations.a_subsidies) },
            { q: t(advisoryBotTranslations.q_reportFraud), a: t(advisoryBotTranslations.a_reportFraud) },
            { q: t(advisoryBotTranslations.q_withdrawEarnings), a: t(advisoryBotTranslations.a_withdrawEarnings) },
        ]
    };

    const handleCategoryClick = (id) => {
        setSelectedCategory(id);
        setCurrentView('questions');
    };

    const handleQClick = (qa) => {
        setSelectedQA(qa);
        setCurrentView('answer');
    };

    const handleBack = () => {
        if (currentView === 'answer') setCurrentView('questions');
        else if (currentView === 'questions') setCurrentView('categories');
    };

    useEffect(() => {
        if (isEmbedded) return;
        const handleClickOutside = (event) => {
            if (chatRef.current && !chatRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isEmbedded]);

    const content = (
        <motion.div
            initial={!isEmbedded ? { opacity: 0, y: 20, scale: 0.95 } : { opacity: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={!isEmbedded ? { opacity: 0, y: 20, scale: 0.95 } : undefined}
            className={`${isEmbedded ? 'w-full h-full rounded-none border-0' : 'fixed bottom-24 right-0 w-[400px] h-[550px] rounded-[3rem] border-2 border-gray-100 shadow-4xl'} bg-white overflow-hidden flex flex-col`}
        >
            {/* Header */}
            <div className="bg-primary-green p-8 text-white relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Leaf size={80} />
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">{t(advisoryBotTranslations.title)}</h3>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary-leaf italic">Instant AI Assistant</p>
            </div>

            {/* Content Area */}
            <div className="flex-grow overflow-y-auto p-8 space-y-6 custom-scrollbar">
                {currentView !== 'categories' && (
                    <button 
                        onClick={handleBack}
                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary-green hover:underline italic mb-4"
                    >
                        <CornerDownLeft size={12} /> {t(advisoryBotTranslations.back)}
                    </button>
                )}

                {currentView === 'categories' && (
                    <div className="space-y-6 animate-fadeIn">
                        <div className="bg-gray-50 p-6 rounded-3xl font-bold text-gray-600 text-sm italic">
                            {t(advisoryBotTranslations.welcome)}
                        </div>
                        <div className={`grid ${isEmbedded ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-4`}>
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => handleCategoryClick(cat.id)}
                                    className="w-full flex items-center justify-between p-6 bg-white border-2 border-gray-100 rounded-3xl hover:border-primary-leaf hover:shadow-xl transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-xl group-hover:bg-primary-leaf group-hover:text-white transition-colors">
                                            {cat.icon}
                                        </div>
                                        <span className="font-black italic uppercase text-xs tracking-widest text-text-main">{cat.label}</span>
                                    </div>
                                    <ChevronRight size={18} className="text-gray-300 group-hover:translate-x-1" />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {currentView === 'questions' && (
                    <div className="space-y-4 animate-slideRight">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-1 bg-sun-yellow rounded-full"></div>
                            <h4 className="font-black italic uppercase text-xs tracking-widest text-gray-400">Selected Support Area</h4>
                        </div>
                        <div className={`grid ${isEmbedded ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-3`}>
                            {qaData[selectedCategory]?.map((qa, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleQClick(qa)}
                                    className="w-full text-left p-6 bg-primary-leaf text-white rounded-3xl font-black italic uppercase text-xs tracking-wider shadow-lg hover:bg-primary-green transition-all"
                                >
                                    {qa.q}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {currentView === 'answer' && (
                    <div className={`${isEmbedded ? 'max-w-4xl mx-auto' : ''} space-y-6 animate-scaleUp`}>
                        <div className="bg-gray-50 p-8 rounded-[3rem] border-l-8 border-sun-yellow italic text-text-main font-black text-2xl tracking-tighter shadow-inner">
                            {selectedQA.q}
                        </div>
                        <div className="bg-primary-leaf/5 p-10 rounded-[4rem] border-2 border-dashed border-primary-leaf/20 relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 p-10 opacity-5">
                                <Info size={120} />
                            </div>
                            <p className="text-primary-green font-black italic text-2xl leading-relaxed relative z-10 tracking-tight">
                                {selectedQA.a}
                            </p>
                        </div>
                        <button 
                            onClick={() => setCurrentView('categories')}
                            className="w-full py-6 bg-text-main text-white rounded-[2rem] font-black uppercase text-sm tracking-widest shadow-2xl hover:bg-gray-800 transition-all italic"
                        >
                            Explore other intelligence nodes
                        </button>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="p-6 text-center border-t border-gray-50 bg-gray-50/50 italic font-black uppercase tracking-[0.4em] text-[8px] text-gray-300">
                AI Precision Agriculture Terminal • v2.0
            </div>
        </motion.div>
    );

    if (isEmbedded) return content;

    return (
        <div className="fixed bottom-10 right-10 z-[1000]" ref={chatRef}>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-20 h-20 bg-primary-green text-white rounded-full shadow-2xl flex items-center justify-center border-4 border-white relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-primary-leaf translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <div className="relative z-10">
                    {isOpen ? <X size={32} /> : <MessageSquare size={32} />}
                </div>
            </motion.button>

            <AnimatePresence>
                {isOpen && content}
            </AnimatePresence>
        </div>
    );
};

export default FarmerAdvisoryBot;
