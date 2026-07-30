import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, MapPin, Tag, ArrowRight, Loader2 } from 'lucide-react';
import API from '../services/api';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { shopPageTranslations, commonTranslations } from '../translations';

const Shop = () => {
    const { t, language } = useLanguage();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLocation, setSelectedLocation] = useState('All');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await API.get('/products');
                setProducts(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesLocation = selectedLocation === 'All' || (product.farmer?.location || '').includes(selectedLocation);
        return matchesSearch && matchesCategory && matchesLocation;
    });

    const categories = useMemo(() => [
        { id: 'All', name: t(shopPageTranslations.all) },
        { id: 'Vegetables', name: t(shopPageTranslations.vegetables) },
        { id: 'Fruits', name: t(shopPageTranslations.fruits) },
        { id: 'Grains', name: t(shopPageTranslations.grains) },
        { id: 'Tuber crops', name: t(shopPageTranslations.tuberCrops) },
        { id: 'Spices', name: t(shopPageTranslations.spices) }
    ], [t, language]);

    const locations = useMemo(() => [
        t(shopPageTranslations.all), 
        'Matale', 'Nuwara Eliya', 'Colombo', 'Kandy', 'Badulla', 'Anuradhapura'
    ], [t, language]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 animate-pulse">
            <div className="relative">
                <div className="absolute inset-0 bg-primary-green/20 blur-2xl rounded-full"></div>
                <Loader2 className="animate-spin text-primary-green relative z-10" size={64} />
            </div>
            <p className="text-2xl font-black text-gray-400 italic uppercase tracking-widest">{t({en: "Finding the freshest harvests...", si: "නැවුම් අස්වැන්න සොයමින් පවතී..."})}</p>
        </div>
    );

    return (
        <div className="space-y-12 py-6 animate-fadeIn">
            {/* Search & Header Section */}
            <header className="bg-white p-10 rounded-[3rem] shadow-2xl space-y-8 border-b-[12px] border-primary-green relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                    <Search size={150} />
                </div>
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10 relative z-10">
                    <div className="space-y-4 text-center lg:text-left">
                        <h1 className="text-5xl md:text-6xl font-black text-primary-green tracking-tighter uppercase italic leading-none">
                            {t(shopPageTranslations.headerTitleMain)} <span className="text-text-main underline decoration-sun-yellow decoration-8 underline-offset-8">{t(shopPageTranslations.headerTitleHighlight)}</span>
                        </h1>
                        <p className="text-xl text-gray-400 font-bold italic uppercase tracking-widest leading-relaxed">
                            {t(shopPageTranslations.headerSubtitle)}
                        </p>
                    </div>
                    <div className="relative w-full lg:w-1/3 group/search">
                        <div className="absolute inset-0 bg-primary-green/5 blur-xl rounded-3xl opacity-0 group-focus-within/search:opacity-100 transition-opacity"></div>
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within/search:text-primary-green transition-colors" size={24} />
                        <input 
                            type="text" 
                            placeholder={t(shopPageTranslations.searchPlaceholder)} 
                            className="w-full pl-16 pr-6 py-6 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:border-primary-leaf focus:bg-white outline-none font-black text-lg shadow-inner transition-all italic tracking-wide"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-gray-100 relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary-green/10 text-primary-green rounded-xl">
                            <Filter size={20} />
                        </div>
                        <span className="font-black text-xs uppercase text-gray-400 tracking-[0.3em] italic">{t(shopPageTranslations.filters)}</span>
                    </div>
                    {/* Category Filter */}
                    <select 
                        className="bg-bg-light px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest text-primary-green border-2 border-transparent focus:border-primary-leaf focus:bg-white transition-all outline-none italic cursor-pointer shadow-sm hover:shadow-md"
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>

                    {/* Location Filter */}
                    <select 
                        className="bg-bg-light px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest text-primary-green border-2 border-transparent focus:border-primary-leaf focus:bg-white transition-all outline-none italic cursor-pointer shadow-sm hover:shadow-md"
                        onChange={(e) => setSelectedLocation(e.target.value)}
                    >
                        {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                    </select>
                </div>
            </header>

            {/* Product Grid */}
            <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {filteredProducts.length === 0 ? (
                    <div className="col-span-full py-32 text-center space-y-6 bg-white rounded-[4rem] shadow-xl border border-gray-50 animate-fadeIn">
                        <div className="relative inline-block">
                            <div className="absolute inset-0 bg-gray-100 blur-3xl rounded-full"></div>
                            <Search className="mx-auto text-gray-200 relative z-10" size={120} />
                        </div>
                        <div className="space-y-2">
                            <p className="text-4xl font-black text-text-main italic tracking-tighter uppercase">{t(shopPageTranslations.noHarvestFound)}</p>
                            <p className="text-xl text-gray-400 font-bold italic uppercase tracking-widest uppercase">{t(shopPageTranslations.adjustFilters)}</p>
                        </div>
                    </div>
                ) : (
                    filteredProducts.map(product => (
                        <div key={product._id} className="group flex flex-col bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] hover:-translate-y-4 transition-all duration-500 border-0 relative">
                             <div className="relative h-56 bg-gray-50 overflow-hidden">
                                 <div className={`absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px] opacity-0 ${product.status === 'Sold Out' ? 'opacity-100' : ''} transition-opacity duration-500 z-20`}>
                                    <div className="bg-red-500 text-white font-black text-xs uppercase px-6 py-2 rounded-full rotate-[-12deg] shadow-2xl scale-125">
                                        {t(commonTranslations.soldOut)}
                                    </div>
                                </div>
                                <img 
                                    src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80'} 
                                    className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ${product.status === 'Sold Out' ? 'grayscale brightness-50' : ''}`}
                                    alt={product.name}
                                />
                                <div className="absolute top-4 left-4 bg-sun-yellow text-primary-green text-[10px] font-black uppercase px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl shadow-sun-yellow/20 italic tracking-widest">
                                    <Tag size={12} /> {t(shopPageTranslations[product.category.toLowerCase()] || {en: product.category, si: product.category})}
                                </div>
                                {product.status !== 'Sold Out' && product.isBiddable && (
                                    <div className="absolute top-4 right-4 bg-primary-green text-white text-[10px] font-black uppercase px-3 py-2 rounded-xl shadow-xl shadow-primary-green/20 animate-bounce italic tracking-widest">
                                        {t(shopPageTranslations.activeAuction)}
                                    </div>
                                )}
                            </div>
                            
                            <div className="p-8 flex-1 flex flex-col space-y-4">
                                <div className="flex justify-between items-start gap-4">
                                    <h2 className="text-2xl font-black text-text-main line-clamp-1 group-hover:text-primary-green transition-colors leading-none italic tracking-tighter uppercase">{product.name}</h2>
                                    <div className="flex items-center gap-2 text-gray-400 text-[10px] shrink-0 font-black uppercase tracking-widest italic pt-1">
                                        <MapPin size={14} className="text-primary-leaf" /> {product.farmer?.location?.split(' ')[0] || 'SL'}
                                    </div>
                                </div>
                                
                                <p className="text-gray-500 font-bold italic line-clamp-2 min-h-[3rem] leading-relaxed">"{product.description || 'Fresh from the farms of Sri Lanka...'}"</p>

                                <div className="pt-6 flex items-end justify-between border-t border-gray-50 mt-auto">
                                    <div className="space-y-1">
                                        <p className="text-[10px] uppercase font-black text-gray-400 leading-none tracking-[0.2em] italic">{t(shopPageTranslations.pricePer)} {product.unit}</p>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-xs font-black text-primary-leaf italic">LKR</span>
                                            <span className="text-3xl font-black text-text-main tracking-tighter leading-none italic">{product.isBiddable ? product.currentBid : product.price}</span>
                                        </div>
                                    </div>
                                    <Link 
                                        to={`/product/${product._id}`} 
                                        className="w-14 h-14 bg-bg-light text-primary-green rounded-2xl flex items-center justify-center hover:bg-primary-green hover:text-white transition-all shadow-lg group/btn hover:rotate-12"
                                    >
                                        <ArrowRight size={24} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </section>
        </div>
    );
};

export default Shop;
