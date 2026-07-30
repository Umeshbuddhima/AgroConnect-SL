import React, { useState, useEffect } from 'react';
import { Calendar, Tag, ChevronRight, CloudSunRain, Info, Loader2, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { newsTranslations } from '../translations';
import API from '../services/api';

const NewsBlog = () => {
    const { t } = useLanguage();
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedNews, setSelectedNews] = useState(null);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await API.get('/news');
                setNews(res.data);
            } catch (error) {
                console.error('Error fetching news:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <Loader2 className="animate-spin text-primary-green" size={48} />
            <p className="text-xl font-black text-primary-green uppercase italic tracking-widest animate-pulse">Synchronizing Global Feed...</p>
        </div>
    );

    return (
        <div className="space-y-12 py-10 pt-32 animate-fadeIn relative">
            {/* Full Story Modal */}
            {selectedNews && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-10 bg-black/80 backdrop-blur-md animate-fadeIn">
                    <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-[4rem] shadow-2xl overflow-hidden flex flex-col relative italic group/modal">
                        <button 
                            onClick={() => setSelectedNews(null)} 
                            className="absolute top-8 right-8 z-50 p-4 bg-white/20 hover:bg-white/40 text-black rounded-full backdrop-blur-md transition-all border border-black/10 hover:rotate-90"
                        >
                            <X size={24} />
                        </button>
                        
                        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
                            <img src={selectedNews.image} className="w-full h-full object-cover group-hover/modal:scale-105 transition-transform duration-[3s]" alt="" />
                            <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-white via-white/80 to-transparent">
                                <span className="bg-sun-yellow text-primary-green px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest inline-block shadow-xl shadow-sun-yellow/30 mb-6">
                                    {t(selectedNews.category)}
                                </span>
                                <h2 className="text-4xl md:text-6xl font-black text-text-main uppercase tracking-tighter leading-none">{t(selectedNews.title)}</h2>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto px-12 pb-16 space-y-8 custom-scrollbar">
                            <div className="flex items-center gap-6 text-gray-400 font-black uppercase tracking-[0.3em] text-[10px] border-b border-gray-100 pb-8">
                                <Calendar size={18} className="text-primary-leaf" /> {new Date(selectedNews.date).toLocaleDateString()}
                            </div>
                            <div className="space-y-8">
                                <p className="text-2xl text-primary-green font-black italic leading-relaxed border-l-8 border-sun-yellow pl-8">
                                    {t(selectedNews.excerpt)}
                                </p>
                                <div className="text-lg text-gray-600 font-bold italic leading-[2] whitespace-pre-wrap">
                                    {t(selectedNews.content) || "No detailed report available for this signal."}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <header className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-black text-text-main tracking-tight uppercase italic leading-none">
                        {t(newsTranslations.newsHeaderMain)} <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">{t(newsTranslations.newsHeaderHighlight)}</span>
                    </h1>
                    <p className="text-xl text-gray-500 font-bold italic uppercase tracking-widest leading-relaxed">
                        {t(newsTranslations.newsSubtitle)}
                    </p>
                </div>
                <div className="bg-primary-leaf text-white p-8 rounded-[2.5rem] flex items-center gap-6 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                        <CloudSunRain size={80} />
                    </div>
                    <div className="p-4 bg-white/20 rounded-2xl relative z-10">
                        <CloudSunRain size={36} />
                    </div>
                    <div className="relative z-10">
                        <h3 className="font-black text-xl italic uppercase tracking-widest text-sun-yellow">{t(newsTranslations.weatherAlert)}</h3>
                        <p className="font-bold text-sm opacity-90 italic">{t(newsTranslations.weatherDesc)}</p>
                    </div>
                </div>
            </header>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {news.map((post) => (
                    <div key={post._id} className="group card p-0 overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 flex flex-col bg-white rounded-[3rem] shadow-xl">
                        <div className="relative h-64 overflow-hidden">
                            <img 
                                src={post.image} 
                                alt={t(post.title)} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                            />
                            <div className="absolute top-6 left-6 bg-sun-yellow text-primary-green text-xs font-black uppercase px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl shadow-sun-yellow/20">
                                <Tag size={12} /> {t(post.category)}
                            </div>
                        </div>
                        <div className="p-10 flex-1 flex flex-col space-y-6">
                            <div className="flex items-center gap-2 text-xs text-gray-400 font-black uppercase tracking-widest italic">
                                <Calendar size={16} className="text-primary-leaf" /> {new Date(post.date).toLocaleDateString()}
                            </div>
                            <h2 className="text-2xl font-black text-text-main line-clamp-2 leading-tight group-hover:text-primary-green transition-colors italic tracking-tighter">{t(post.title)}</h2>
                            <p className="text-gray-500 line-clamp-3 font-bold italic leading-relaxed">{t(post.excerpt)}</p>
                            
                            <button 
                                onClick={() => setSelectedNews(post)}
                                className="pt-4 mt-auto flex items-center gap-3 font-black text-primary-leaf uppercase tracking-[0.2em] text-xs hover:gap-5 transition-all group/btn italic"
                            >
                                {t(newsTranslations.readStory)} <ChevronRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
                            </button>
                        </div>
                    </div>
                ))}
                {news.length === 0 && (
                    <div className="col-span-full py-20 text-center border-4 border-dashed border-gray-100 rounded-[4rem]">
                         <Globe className="mx-auto text-gray-100 mb-6" size={80} />
                         <p className="text-2xl font-black text-gray-300 uppercase italic tracking-widest">No News Transmissions Available</p>
                    </div>
                )}
            </div>

            <section className="bg-primary-green p-12 md:p-20 rounded-[4rem] flex flex-col md:flex-row items-center gap-12 text-white shadow-3xl overflow-hidden relative group">
                <div className="space-y-6 z-10 w-full md:w-2/3">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/10 backdrop-blur-md text-sun-yellow rounded-2xl border border-white/20">
                            <Info size={32} />
                        </div>
                        <h2 className="text-4xl font-black italic tracking-tighter underline decoration-sun-yellow decoration-4 underline-offset-8">{t(newsTranslations.newsletterTitle)}</h2>
                    </div>
                    <p className="text-xl opacity-90 font-bold italic leading-relaxed max-w-xl">
                        {t(newsTranslations.newsletterDesc)}
                    </p>
                </div>
                <div className="z-10 w-full md:w-1/3 text-center md:text-right">
                    <button className="bg-sun-yellow text-primary-green px-12 py-6 rounded-2xl text-xl font-black hover:scale-105 transition-transform shadow-2xl uppercase tracking-widest italic active:scale-95 shadow-sun-yellow/30">
                        {t(newsTranslations.subscribeBtn)}
                    </button>
                </div>
                <div className="absolute -left-20 -bottom-20 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                    <CloudSunRain size={400} />
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Tag size={200} />
                </div>
            </section>
        </div>
    );
};

export default NewsBlog;
