import React, { useState, useEffect, useMemo } from 'react';
import API from '../services/api';
import BiddingComponent from '../components/BiddingComponent';
import { useLanguage } from '../context/LanguageContext';
import { shopTranslations } from '../translations';
import { ShoppingCart, Leaf, ChevronRight, AlertTriangle } from 'lucide-react';

const Marketplace = () => {
    const { t } = useLanguage();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProducts = async () => {
        try {
            const { data } = await API.get('/products');
            setProducts(data);
            setLoading(false);
        } catch (err) {
            setError(t(shopTranslations.fetchError));
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <div className="w-16 h-16 border-4 border-primary-leaf border-t-transparent rounded-full animate-spin"></div>
            <p className="text-2xl font-black text-primary-green italic animate-pulse">
                {t(shopTranslations.loading)}
            </p>
        </div>
    );

    return (
        <div className="space-y-12 py-10">
            {/* Header Section */}
            <div className="text-center space-y-4 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-black text-primary-green tracking-tight uppercase italic leading-none">
                    {t(shopTranslations.marketplaceHeaderMain)} <span className="text-text-main underline decoration-sun-yellow decoration-8 underline-offset-8">{t(shopTranslations.marketplaceHeaderHighlight)}</span>
                </h1>
                <p className="text-xl text-gray-500 font-bold italic uppercase tracking-widest pt-4">
                    {t(shopTranslations.marketplaceSubtitle).replace('{count}', products.length)}
                </p>
            </div>

            {error && (
                <div className="bg-red-50 border-2 border-red-100 p-6 rounded-3xl flex items-center gap-4 text-red-600 font-bold max-w-2xl mx-auto">
                    <AlertTriangle size={32} />
                    {error}
                </div>
            )}

            {/* Grid Section */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.length === 0 ? (
                    <div className="col-span-full py-20 text-center space-y-6 bg-gray-50 rounded-[3rem] border-4 border-dashed border-gray-100">
                        <Leaf size={100} className="mx-auto text-gray-200" />
                        <p className="text-3xl font-black text-gray-400 uppercase italic">
                            {t(shopTranslations.noProducts)}
                        </p>
                    </div>
                ) : products.map(product => (
                    <div key={product._id} className="group card p-8 hover:scale-[1.02] transition-all duration-500 shadow-xl border-t-8 border-primary-green bg-white flex flex-col h-full rounded-[2.5rem]">
                        <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-black text-text-main leading-tight group-hover:text-primary-green transition-colors">
                                    {product.name}
                                </h3>
                                <p className="text-primary-leaf font-black italic flex items-center gap-2">
                                    <span className="opacity-50 text-xs uppercase not-italic">{t(shopTranslations.farmerLabel)}</span> 
                                    {product.farmer?.name}
                                </p>
                            </div>
                            <span className="bg-primary-green/10 text-primary-green px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                                {product.category}
                            </span>
                        </div>

                        <div className="flex-grow py-6 border-y-2 border-gray-50 my-4">
                            {product.isBiddable ? (
                                <BiddingComponent 
                                    productId={product._id} 
                                    initialBid={product.currentBid || product.price} 
                                    highestBidder={product.highestBidder} 
                                />
                            ) : (
                                <div className="space-y-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-black text-primary-green italic tracking-tighter">LKR {product.price}</span>
                                        <span className="text-gray-400 font-bold italic">/ {product.unit}</span>
                                    </div>
                                    <p className="text-xs font-black text-sun-yellow uppercase tracking-[0.2em]">
                                        {t(shopTranslations.fixedPrice)}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <button className="btn-premium-lg h-14 text-sm gap-2">
                                <ShoppingCart size={20} />
                                {t(shopTranslations.btnBuy)}
                            </button>
                            <button className="btn-premium-outline-sm h-14 text-sm border-gray-100 hover:border-primary-green group/btn">
                                {t(shopTranslations.btnCart)}
                                <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Marketplace;
