import React, { useState, useMemo } from 'react';
import { 
  HelpCircle, ChevronDown, ChevronUp, Search, MessageCircleQuestion, 
  User, ShoppingBag, Gavel, CreditCard, ShieldCheck, Truck, 
  ArrowRight, PhoneCall, Mail, LifeBuoy
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { faqTranslations } from '../translations';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`group rounded-[2rem] transition-all duration-300 ${isOpen ? 'bg-white shadow-2xl ring-2 ring-primary-leaf/20 scale-[1.02]' : 'bg-white/50 border border-gray-100 hover:bg-white hover:shadow-xl'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-8 text-left focus:outline-none"
      >
        <span className={`text-xl font-black transition-colors ${isOpen ? 'text-primary-green italic' : 'text-gray-700 group-hover:text-primary-green'}`}>
          {question}
        </span>
        <div className={`p-3 rounded-2xl transition-all duration-500 ${isOpen ? 'bg-primary-green text-white rotate-180' : 'bg-gray-50 text-gray-400 group-hover:bg-primary-leaf group-hover:text-white'}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-8 pb-8 text-lg text-gray-500 font-bold leading-relaxed italic border-t border-gray-50 pt-6">
          {answer}
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState(t(faqTranslations.all));

  const faqs = useMemo(() => [
    {
      id: 'cat1',
      category: t(faqTranslations.cat1),
      icon: <User size={24} />,
      questions: [
        { q: t(faqTranslations.cat1Q1), a: t(faqTranslations.cat1A1) },
        { q: t(faqTranslations.cat1Q2), a: t(faqTranslations.cat1A2) },
        { q: t(faqTranslations.cat1Q3), a: t(faqTranslations.cat1A3) },
        { q: t(faqTranslations.cat1Q4), a: t(faqTranslations.cat1A4) },
        { q: t(faqTranslations.cat1Q5), a: t(faqTranslations.cat1A5) }
      ]
    },
    {
      id: 'cat2',
      category: t(faqTranslations.cat2),
      icon: <ShoppingBag size={24} />,
      questions: [
        { q: t(faqTranslations.cat2Q1), a: t(faqTranslations.cat2A1) },
        { q: t(faqTranslations.cat2Q2), a: t(faqTranslations.cat2A2) },
        { q: t(faqTranslations.cat2Q3), a: t(faqTranslations.cat2A3) },
        { q: t(faqTranslations.cat2Q4), a: t(faqTranslations.cat2A4) },
        { q: t(faqTranslations.cat2Q5), a: t(faqTranslations.cat2A5) }
      ]
    },
    {
      id: 'cat3',
      category: t(faqTranslations.cat3),
      icon: <Truck size={24} />,
      questions: [
        { q: t(faqTranslations.cat3Q1), a: t(faqTranslations.cat3A1) },
        { q: t(faqTranslations.cat3Q2), a: t(faqTranslations.cat3A2) },
        { q: t(faqTranslations.cat3Q3), a: t(faqTranslations.cat3A3) },
        { q: t(faqTranslations.cat3Q4), a: t(faqTranslations.cat3A4) }
      ]
    },
    {
      id: 'cat4',
      category: t(faqTranslations.cat4),
      icon: <ShieldCheck size={24} />,
      questions: [
        { q: t(faqTranslations.cat4Q1), a: t(faqTranslations.cat4A1) },
        { q: t(faqTranslations.cat4Q2), a: t(faqTranslations.cat4A2) },
        { q: t(faqTranslations.cat4Q3), a: t(faqTranslations.cat4A3) },
        { q: t(faqTranslations.cat4Q4), a: t(faqTranslations.cat4A4) }
      ]
    }
  ], [t]);

  const categories = useMemo(() => [t(faqTranslations.all), ...faqs.map(f => f.category)], [faqs, t]);

  const filteredFaqs = useMemo(() => {
    return faqs.map(section => ({
      ...section,
      questions: section.questions.filter(q => 
        (activeCategory === t(faqTranslations.all) || section.category === activeCategory) &&
        (q.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
         q.a.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    })).filter(section => section.questions.length > 0);
  }, [searchTerm, activeCategory, faqs, t]);

  // Handle switching language for active filters
  React.useEffect(() => {
    if (activeCategory === 'All' || activeCategory === 'සියල්ල') {
      setActiveCategory(t(faqTranslations.all));
    }
  }, [t]);

  return (
    <div className="space-y-20 py-10 max-w-6xl mx-auto px-6 overflow-hidden animate-fadeIn">
      {/* Hero Section */}
      <header className="text-center space-y-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-green/5 blur-3xl rounded-full"></div>
        <div className="flex justify-center">
            <div className="p-5 bg-bg-light text-primary-green rounded-[2rem] shadow-xl rotate-12 hover:rotate-0 transition-transform duration-500">
                <HelpCircle size={48} />
            </div>
        </div>
        <div className="space-y-4">
                    <h1 className="text-6xl md:text-8xl font-black text-text-main tracking-tight uppercase italic leading-[0.85]">
                        {t(faqTranslations.helpCenterMain)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">{t(faqTranslations.helpCenterHighlight)}</span>
                    </h1>
            <p className="text-xl text-gray-400 font-black uppercase tracking-widest max-w-2xl mx-auto">
              {t(faqTranslations.faqSubtitle)}
            </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto mt-12 group">
          <input 
            type="text" 
            placeholder={t(faqTranslations.searchPlaceholder)} 
            className="w-full p-8 pl-18 rounded-[2.5rem] bg-white border-2 border-transparent focus:border-primary-leaf focus:ring-8 focus:ring-primary-leaf/10 outline-none shadow-2xl font-black text-xl transition-all placeholder:text-gray-300 italic" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-6 top-8 text-primary-green group-focus-within:scale-120 transition-transform" size={32} />
        </div>
      </header>

      <div className="grid lg:grid-cols-4 gap-12 items-start">
        {/* Sidebar Nav */}
        <aside className="lg:sticky lg:top-32 space-y-6 text-center lg:text-left">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-4">{t(faqTranslations.categoriesTitle)}</h3>
            <div className="bg-white p-4 rounded-[2.5rem] shadow-xl space-y-2 border border-gray-50">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-primary-green text-white shadow-lg shadow-primary-green/20 scale-105' : 'text-gray-400 hover:bg-bg-light hover:text-primary-green'}`}
                    >
                        {cat === 'All' ? t(faqTranslations.all) : cat}
                        <ArrowRight size={16} className={activeCategory === cat ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'} />
                    </button>
                ))}
            </div>
            
            {/* Quick Contact Card */}
            <div className="bg-earth-brown rounded-[2.5rem] p-8 text-white space-y-6 shadow-2xl relative overflow-hidden group">
                <div className="relative z-10 space-y-4">
                    <h4 className="text-xl font-black italic">{t(faqTranslations.urgentHelp)}</h4>
                    <div className="space-y-3">
                        <a href="tel:+94712504162" className="flex items-center gap-3 text-sm font-bold opacity-80 hover:opacity-100">
                            <PhoneCall size={18} className="text-sun-yellow" /> +94 712 504 162
                        </a>
                        <a href="mailto:support@agrosl.com" className="flex items-center gap-3 text-sm font-bold opacity-80 hover:opacity-100">
                            <Mail size={18} className="text-sun-yellow" /> help@agro.sl
                        </a>
                    </div>
                </div>
                <div className="absolute -bottom-6 -right-6 opacity-10 group-hover:scale-110 transition-transform">
                    <LifeBuoy size={120} />
                </div>
            </div>
        </aside>

        {/* FAQ Content */}
        <main className="lg:col-span-3 space-y-16">
            {filteredFaqs.length > 0 ? (
                filteredFaqs.map((section, idx) => (
                    <section key={idx} className="space-y-8 animate-slideDown">
                        <div className="flex items-center gap-4">
                            <div className="p-4 bg-primary-leaf text-white rounded-2xl shadow-lg ring-4 ring-primary-leaf/10">
                                {section.icon}
                            </div>
                            <h2 className="text-3xl font-black text-text-main italic lowercase underline decoration-sun-yellow decoration-4 underline-offset-4 tracking-tighter capitalize">
                                {section.category}
                            </h2>
                        </div>
                        <div className="space-y-6">
                            {section.questions.map((item, qIdx) => (
                                <FAQItem key={qIdx} question={item.q} answer={item.a} />
                            ))}
                        </div>
                    </section>
                ))
            ) : (
                <div className="text-center py-20 bg-bg-light rounded-[3rem] border-4 border-dashed border-gray-100">
                    <HelpCircle size={80} className="mx-auto text-gray-200 mb-6" />
                    <p className="text-2xl font-black text-gray-400 uppercase italic">{t(faqTranslations.noResults)}</p>
                    <button onClick={() => {setSearchTerm(''); setActiveCategory('All')}} className="mt-6 text-primary-green font-black underline hover:text-primary-leaf">{t(faqTranslations.clearFilters)}</button>
                </div>
            )}
        </main>
      </div>

      {/* Support Section */}
      <section className="bg-gradient-agro p-16 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden group">
        <div className="relative z-10 space-y-6 max-w-xl text-center md:text-left">
            <div className="flex items-center gap-4 justify-center md:justify-start">
                <div className="p-3 bg-white/20 backdrop-blur-lg rounded-xl">
                    <MessageCircleQuestion size={32} className="text-sun-yellow" />
                </div>
                <h2 className="text-4xl font-black italic">{t(faqTranslations.stillConfused)}</h2>
            </div>
            <p className="text-xl font-bold opacity-80 leading-relaxed italic">
                {t(faqTranslations.supportExperts)}
            </p>
            <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
                <button className="bg-sun-yellow text-primary-green px-10 py-5 rounded-2xl text-xl font-black hover:scale-105 transition-all shadow-xl shadow-sun-yellow/20 flex items-center gap-3">
                    <PhoneCall size={24} /> {t(faqTranslations.talkAgent)}
                </button>
                <button className="bg-white/10 backdrop-blur-xl border border-white/30 px-10 py-5 rounded-2xl text-xl font-black hover:bg-white/20 transition-all">
                    {t(faqTranslations.openTicket)}
                </button>
            </div>
        </div>
        <div className="relative z-10 hidden md:block group-hover:rotate-6 transition-transform duration-700">
            <div className="w-64 h-64 bg-white/10 backdrop-blur-3xl rounded-[3rem] border border-white/20 flex items-center justify-center p-10">
                <ShieldCheck size={120} className="text-white opacity-20" />
            </div>
        </div>
        {/* Background Decorative Rings */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-sun-yellow/5 rounded-full blur-3xl"></div>
      </section>
    </div>
  );
};

export default FAQ;
