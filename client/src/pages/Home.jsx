import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
    Leaf, ShoppingBag, Gavel, ShieldCheck, ArrowRight, 
    TrendingUp, Globe, Users, CheckCircle, Zap, Star, LayoutDashboard,
    Tag, MapPin, Eye, MousePointer2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { homeTranslations, portalTranslations, commonTranslations } from '../translations';
import API from '../services/api';

const StatCard = ({ label, value, icon, colorClass, delay = "" }) => (
    <div className={`bg-white/60 backdrop-blur-xl p-10 rounded-[3.5rem] shadow-2xl border border-white/40 text-left space-y-6 group hover:-translate-y-4 transition-all duration-700 relative overflow-hidden ${delay}`}>
        <div className={`absolute -top-10 -right-10 w-48 h-48 opacity-10 rounded-full blur-3xl ${colorClass}`}></div>
        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-6 ${colorClass} text-white shadow-2xl shadow-black/10`}>
            {React.cloneElement(icon, { size: 36 })}
        </div>
        <div className="space-y-2">
            <p className="text-5xl font-black text-text-main tracking-tighter italic leading-none">{value}</p>
            <p className="text-sm font-black uppercase text-gray-400 tracking-[0.4em] italic">{label}</p>
        </div>
    </div>
);

const FeatureSection = ({ title, subtitle, points, buttonText, buttonLink, colorClass, icon, illustration, reverse }) => (
    <section className="relative py-32 overflow-hidden">
        <div className={`absolute top-0 ${reverse ? 'left-0' : 'right-0'} w-1/2 h-full bg-gradient-to-b from-gray-50/50 to-transparent -z-10`}></div>
        <div className="max-w-7xl mx-auto px-8 lg:px-20">
            <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-24`}>
                <div className="w-full lg:w-1/2 space-y-12 animate-fadeIn">
                    <div className={`inline-flex items-center gap-3 px-8 py-3 rounded-full border border-white shadow-xl ${colorClass} bg-white ring-8 ring-gray-50/50 italic`}>
                        {React.cloneElement(icon, { size: 20 })}
                        <span className="text-xs font-black uppercase tracking-[0.3em]">{title}</span>
                    </div>
                    <h2 className="text-5xl md:text-8xl font-black text-text-main italic leading-[0.9] lowercase tracking-tighter">
                        {subtitle}
                    </h2>
                    <ul className="space-y-8">
                        {points.map((point, i) => (
                            <li key={i} className="flex gap-6 items-start group">
                                <div className={`p-3 rounded-2xl shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ${colorClass} text-white shadow-lg`}>
                                    <CheckCircle size={24} />
                                </div>
                                <p className="text-xl font-bold text-gray-500 italic leading-relaxed pt-2">{point}</p>
                            </li>
                        ))}
                    </ul>
                    <div className="pt-10">
                        <Link to={buttonLink} className={`inline-flex items-center gap-6 px-16 py-8 rounded-[2.5rem] text-2xl font-black uppercase tracking-[0.3em] italic shadow-3xl transition-all group active:scale-95 text-white ${colorClass}`}>
                            {buttonText}
                            <ArrowRight size={32} className="group-hover:translate-x-4 transition-transform duration-500" />
                        </Link>
                    </div>
                </div>
                <div className="w-full lg:w-1/2 relative group">
                    <div className={`absolute -inset-20 bg-gradient-to-tr opacity-20 group-hover:opacity-40 transition-opacity duration-1000 blur-[120px] rounded-full ${reverse ? 'from-sun-yellow' : 'from-primary-green'}`}></div>
                    <div className="relative z-10 p-4 bg-white/50 backdrop-blur-sm rounded-[5rem] border border-white shadow-3xl group-hover:-translate-y-8 transition-transform duration-1000">
                        <img 
                            src={illustration} 
                            alt={title} 
                            className="w-full h-auto rounded-[4.5rem] shadow-2xl border-4 border-white" 
                        />
                    </div>
                    <div className="absolute -bottom-10 -right-10 z-20 bg-white/90 backdrop-blur-md p-6 rounded-[3rem] shadow-3xl flex items-center gap-6 border border-white animate-bounce-subtle cursor-default">
                        <div className="p-4 bg-sun-yellow text-primary-green rounded-2xl shadow-2xl shadow-sun-yellow/30">
                            <Zap size={28} />
                        </div>
                        <p className="text-sm font-black uppercase tracking-[0.2em] text-primary-green italic pr-4">Hifi Node Pulse</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Home = () => {
    const { t } = useLanguage();
    const [latestProducts, setLatestProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    const heroImg = "/home_hero_illustration_1774015869200.png";
    const farmerImg = "/home_farmer_feature_1774015895460.png";
    const buyerImg = "/home_marketplace_feature_1774015928867.png";

    useEffect(() => {
        const fetchLatestProducts = async () => {
            try {
                const res = await API.get('/products');
                setLatestProducts(res.data.slice(0, 4));
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoadingProducts(false);
            }
        };
        fetchLatestProducts();
    }, []);

    return (
        <div className="space-y-0 pb-20 overflow-hidden animate-fadeIn">
            {/* Hero Section: The Stratoshield View */}
            <section className="relative min-h-screen flex flex-col items-center justify-center pt-48 md:pt-64 pb-40 px-8 lg:px-20">
                {/* Background Textures */}
                <div className="absolute inset-x-0 top-0 h-screen bg-gradient-to-b from-white via-primary-green/5 to-transparent -z-10"></div>
                <div className="absolute top-40 -left-60 w-[800px] h-[800px] bg-primary-leaf/5 rounded-full blur-[150px] -z-10"></div>
                <div className="absolute bottom-0 -right-60 w-[800px] h-[800px] bg-sun-yellow/5 rounded-full blur-[150px] -z-10"></div>
                
                <div className="max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-24">
                    <div className="w-full lg:w-5/12 space-y-16 animate-slideDown">
                        <div className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-md px-10 py-4 rounded-full border border-gray-100 shadow-2xl ring-12 ring-primary-green/5">
                            <Leaf className="text-primary-green animate-bounce-subtle" size={28} />
                            <span className="text-base font-black uppercase tracking-[0.4em] text-primary-green italic">{t(homeTranslations.sowingSoul)}</span>
                        </div>
                        <h1 className="flex flex-col gap-4 animate-fadeIn">
                            <span className="text-4xl md:text-6xl font-black text-gray-400 tracking-[-0.05em] italic leading-none whitespace-nowrap">
                                {t(homeTranslations.heroSriLanka)}
                            </span>
                            <div className="flex items-center gap-6">
                                <span className="text-6xl md:text-9xl font-black text-primary-green tracking-tighter leading-none italic relative group/text">
                                    {t(homeTranslations.heroDigital)}
                                    <span className="absolute -inset-4 bg-sun-yellow/10 rounded-3xl blur-2xl -z-10 opacity-0 group-hover/text:opacity-100 transition-opacity"></span>
                                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-sun-yellow rounded-full border-4 border-white shadow-xl animate-pulse"></div>
                                </span>
                                <div className="hidden md:flex flex-col gap-2">
                                    <div className="w-16 h-2 bg-gray-100 rounded-full"></div>
                                    <div className="w-24 h-2 bg-primary-leaf/20 rounded-full"></div>
                                    <div className="w-12 h-2 bg-sun-yellow/40 rounded-full"></div>
                                </div>
                            </div>
                            <span className="text-7xl md:text-9xl font-black text-text-main tracking-tighter leading-none italic uppercase flex items-center gap-8">
                                {t(homeTranslations.heroHarvest)}
                                <div className="h-1 bg-gray-100 flex-1 rounded-full opacity-50"></div>
                            </span>
                        </h1>
                        <p className="text-2xl md:text-3xl font-bold text-gray-400 max-w-2xl leading-relaxed italic uppercase tracking-widest border-l-8 border-gray-100 pl-10">
                            {t(homeTranslations.heroSubtitle)}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-8 pt-12">
                            <Link to="/shop" className="group h-24 px-16 bg-primary-green text-white rounded-[2.5rem] flex items-center justify-center gap-6 shadow-3xl shadow-primary-green/30 hover:scale-105 active:scale-95 transition-all text-2xl font-black uppercase tracking-[0.3em] italic">
                                {t(homeTranslations.marketplaceBtn)} <ArrowRight size={32} className="group-hover:translate-x-4 transition-transform duration-500" />
                            </Link>
                            <Link to="/register" className="h-24 px-16 bg-white text-text-main rounded-[2.5rem] flex items-center justify-center gap-6 border-4 border-gray-100 shadow-2xl hover:border-sun-yellow active:scale-95 transition-all text-2xl font-black uppercase tracking-[0.3em] italic">
                                {t(homeTranslations.joinNowBtn)}
                            </Link>
                        </div>
                    </div>

                    <div className="w-full lg:w-7/12 relative group animate-fadeIn delay-500">
                        <div className="absolute -inset-40 bg-gradient-to-tr from-primary-green/20 via-sun-yellow/10 to-transparent blur-[160px] rounded-full opacity-40 group-hover:opacity-60 transition-opacity duration-1000"></div>
                        <div className="relative z-10 p-6 bg-white/40 backdrop-blur-xl rounded-[6rem] border-2 border-white/60 shadow-3xl group-hover:-translate-y-12 group-hover:rotate-1 transition-all duration-1000">
                            <img 
                                src={heroImg} 
                                className="w-full h-auto rounded-[5rem] shadow-2xl relative z-10 border-8 border-white" 
                                alt="Agro-SL Hero" 
                            />
                            {/* Dashboard Snippet Overlay */}
                            <div className="absolute -bottom-16 -left-16 z-20 bg-white/90 backdrop-blur-xl p-10 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] flex items-center gap-8 border border-white hover:scale-105 transition-transform duration-500">
                                <div className="w-20 h-20 bg-primary-leaf text-white rounded-[1.75rem] flex items-center justify-center shadow-2xl shadow-primary-leaf/40">
                                    <ShieldCheck size={40} />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] italic mb-2 leading-none">Security Architecture</p>
                                    <p className="text-3xl font-black text-text-main italic pr-6 tracking-tighter leading-none">{t(homeTranslations.platformTrust)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Kinetic Statistics */}
            <section className="max-w-[1400px] mx-auto px-8 py-20">
                <div className="grid md:grid-cols-3 gap-12">
                    <StatCard label={t(homeTranslations.statFarmers)} value="1,400+" icon={<Users />} colorClass="bg-primary-green" delay="animate-fadeIn" />
                    <StatCard label={t(homeTranslations.statTrades)} value="2.8M LKR" icon={<TrendingUp />} colorClass="bg-sun-yellow" delay="animate-fadeIn delay-100" />
                    <StatCard label={t(homeTranslations.statDistricts)} value="25 / 25" icon={<Globe />} colorClass="bg-earth-brown" delay="animate-fadeIn delay-200" />
                </div>
            </section>

            {/* The Bidding Terminal - Latest Harvest */}
            <section className="bg-bg-light/40 py-40 border-y border-gray-100/50">
                <div className="max-w-[1600px] mx-auto px-12 space-y-24">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-12">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-4 bg-primary-leaf/10 px-8 py-3 rounded-full border border-primary-leaf/20 shadow-xl">
                                 <Tag className="text-primary-leaf" size={24} />
                                 <span className="text-xs font-black uppercase tracking-[0.4em] text-primary-leaf italic leading-none">{t(homeTranslations.latestHarvestSubtitle)}</span>
                            </div>
                            <h2 className="text-6xl md:text-[8rem] font-black text-text-main italic leading-[0.8] tracking-tighter lowercase">
                               {t(homeTranslations.latestHarvestTitle)}
                            </h2>
                        </div>
                        <Link to="/shop" className="group flex items-center gap-6 text-primary-leaf font-black uppercase tracking-[0.3em] italic text-lg pr-4 border-b-4 border-transparent hover:border-primary-leaf pb-2 transition-all">
                            {t(homeTranslations.viewAllHarvest)}
                            <div className="w-14 h-14 bg-primary-leaf text-white rounded-2xl flex items-center justify-center shadow-2xl group-hover:translate-x-4 transition-transform duration-500">
                                <ArrowRight size={24} />
                            </div>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {loadingProducts ? (
                            [1,2,3,4].map(i => <div key={i} className="h-[450px] bg-white/50 rounded-[3rem] animate-pulse"></div>)
                        ) : (
                            latestProducts.map((product) => (
                                <div key={product._id} className="bg-white rounded-[3rem] shadow-2xl border border-gray-100/50 overflow-hidden group hover:-translate-y-4 transition-all duration-700 hover:shadow-xl flex flex-col relative italic">
                                    <Link to={`/product/${product._id}`} className="block relative h-[280px] overflow-hidden m-5 rounded-[2rem]">
                                        <div className={`absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-md opacity-0 ${product.status === 'Sold Out' ? 'opacity-100' : ''} transition-opacity duration-700 z-20`}>
                                            <div className="bg-red-500 text-white font-black text-base uppercase px-8 py-3 rounded-full rotate-[-12deg] shadow-3xl scale-125 border-4 border-white">
                                                {t(commonTranslations.soldOut)}
                                            </div>
                                        </div>
                                        <img 
                                            src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} 
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                                            alt={product.name} 
                                        />
                                        <div className="absolute top-8 left-8">
                                            <div className="backdrop-blur-xl bg-white/20 text-white px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] border border-white/40 shadow-2xl">
                                                {product.category}
                                            </div>
                                        </div>
                                    </Link>
                                    
                                    <div className="px-8 pb-10 pt-2 flex-grow flex flex-col justify-between space-y-8">
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">
                                                <MapPin size={14} className="text-primary-leaf" /> Sri Lanka Base
                                            </div>
                                            <h3 className="text-2xl font-black text-text-main italic truncate tracking-tighter uppercase leading-none">{product.name}</h3>
                                            <p className="text-sm font-bold text-gray-500 italic line-clamp-2 leading-[1.8] lowercase">{product.description || "Field intelligence pending."}</p>
                                        </div>

                                        <div className="pt-10 border-t border-gray-100 flex items-center justify-between">
                                            <div className="space-y-1">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic leading-none mb-2">Market Evaluation</p>
                                                <p className="text-3xl font-black text-primary-leaf tracking-tighter leading-none italic">LKR {product.price.toLocaleString()}</p>
                                            </div>
                                            <Link to={`/product/${product._id}`} className="w-16 h-16 bg-bg-light text-primary-leaf rounded-2xl flex items-center justify-center hover:bg-primary-leaf hover:text-white transition-all shadow-xl active:scale-90">
                                                <MousePointer2 size={28} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Immersive Feature: Farmers */}
            <FeatureSection 
                title={t(homeTranslations.farmerTitle)} 
                subtitle={t(homeTranslations.farmerSubtitle)} 
                points={t({
                    en: [
                        "List harvests directly from your field node.",
                        "Total value retention. No middleman intercept.",
                        "Live bidding terminal for competitive market prices.",
                        "Digital logistics and inventory synchronization."
                    ],
                    si: [
                        "පැල්පතේ සිටම ඔබේ අස්වැන්න පද්ධතියට එක් කරන්න.",
                        "සම්පූර්ණ ලාභය ඔබටම හිමිවේ. අතරමැදියන් නොමැත.",
                        "සජීවී ලංසු තැබීම මඟින් උපරිම මිලක් සහතික කරයි.",
                        "ඩිජිටල් ලෙස ඔබේ අස්වන්න කළමනාකරණය කරන්න."
                    ]
                })}
                buttonText={t({en: "Partner as Farmer", si: "ගොවියෙකු ලෙස එක්වන්න"})}
                buttonLink="/register"
                colorClass="bg-primary-green"
                icon={<Leaf />}
                illustration={farmerImg}
            />

            {/* Immersive Feature: Buyers */}
            <FeatureSection 
                title={t(homeTranslations.buyerTitle)} 
                subtitle={t(homeTranslations.buyerSubtitle)} 
                reverse={true}
                points={t({
                    en: [
                        "Direct gateway to verified producer hubs.",
                        "High-transparency competitive bidding cycles.",
                        "Synchronized harvest tracking for peak freshness.",
                        "Verified operator credentials for total safety."
                    ],
                    si: [
                        "තහවුරු කරන ලද ගොවීන් සමඟ සෘජු සම්බන්ධතාවය.",
                        "සිංගල් බිඩිං පද්ධතිය හරහා විනිවිද පෙනෙන මිලක්.",
                        "නියම අස්වැන්න හඳුනාගෙන ඇණවුම් කිරීමේ හැකියාව.",
                        "ආරක්ෂාව සඳහා තහවුරු කළ පරිශීලකයින් පමණි."
                    ]
                })}
                buttonText={t({en: "Register as Buyer", si: "ගැණුම්කරුවෙකු ලෙස එක්වන්න"})}
                buttonLink="/register"
                colorClass="bg-earth-brown"
                icon={<ShoppingBag />}
                illustration={buyerImg}
            />

            {/* Platform Ecosystem Grid */}
            <section className="bg-white py-40 border-y border-gray-100">
                <div className="max-w-[1600px] mx-auto px-12 space-y-32">
                    <div className="text-center space-y-8">
                        <div className="inline-flex items-center gap-4 bg-bg-light px-10 py-4 rounded-full border border-gray-100 shadow-xl">
                            <LayoutDashboard className="text-primary-green" size={28} />
                            <span className="text-sm font-black uppercase tracking-[0.4em] text-primary-green italic">{t(portalTranslations.ecosystemSubtitle)}</span>
                        </div>
                        <h2 className="text-6xl md:text-[8rem] font-black text-text-main italic leading-none lowercase tracking-tighter">
                            {t(portalTranslations.portalTitleMain)} <span className="text-primary-green">{t(portalTranslations.portalTitleSub)}</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            {
                                title: t(portalTranslations.farmerPortalTitle),
                                desc: t({
                                    en: "Manage listings, track inventory, and view live bidding activity in your command node.",
                                    si: "අස්වැන්න එක් කිරීම, කළමනාකරණය සහ ලංසු තැබීම් පරීක්ෂා කිරීම එකම තැනකින් සිදු කරන්න."
                                }),
                                icon: <Leaf />,
                                color: "text-primary-green",
                                features: t({
                                    en: ["Listing Management", "Live Bidding Tracker", "Sale Analytics"],
                                    si: ["අස්වනු කළමනාකරණය", "සජීවී ලංසු පරීක්ෂාව", "විකුණුම් දත්ත"]
                                })
                            },
                            {
                                title: t(portalTranslations.buyerPortalTitle),
                                desc: t({
                                    en: "Browse nationwide hubs, place secure bids, and optimize your supply chain logic.",
                                    si: "ජාතික වෙළඳපොළ පරීක්ෂා කර, ආරක්ෂිතව ලංසු තබා ඔබේ ඇණවුම් කළමනාකරණය කරන්න."
                                }),
                                icon: <ShoppingBag />,
                                color: "text-sun-yellow",
                                features: t({
                                    en: ["Smart Filters", "Bid History", "Direct Contact"],
                                    si: ["සෙවුම් පහසුකම්", "ලංසු ඉතිහාසය", "සෘජු සබඳතා"]
                                })
                            },
                            {
                                title: t(portalTranslations.adminPortalTitle),
                                desc: t({
                                    en: "Identity verification and ecosystem oversight to ensure total marketplace integrity.",
                                    si: "NIC මඟින් පරිශීලකයින් තහවුරු කර පද්ධතියේ ආරක්ෂාව සහ විනිවිදභාවය සහතික කිරීම."
                                }),
                                icon: <ShieldCheck />,
                                color: "text-sun-yellow",
                                features: t({
                                    en: ["NIC Verification", "Fraud Monitoring", "System Analytics"],
                                    si: ["NIC තහවුරු කිරීම", "වංචා වැලැක්වීම", "පද්ධති පරීක්ෂාව"]
                                })
                            }
                        ].map((portal, idx) => (
                            <div key={idx} className="bg-bg-light p-16 rounded-[4rem] border border-gray-100 space-y-10 hover:shadow-2xl transition-all duration-700 group relative">
                                <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center bg-white shadow-xl ring-1 ring-gray-100 ${portal.color}`}>
                                    {React.cloneElement(portal.icon, { size: 48 })}
                                </div>
                                <div className="space-y-6">
                                    <h3 className="text-4xl font-black text-text-main italic tracking-tighter uppercase">{portal.title}</h3>
                                    <p className="text-xl font-bold text-gray-500 leading-relaxed italic">{portal.desc}</p>
                                </div>
                                <ul className="space-y-4 pt-10 border-t border-gray-200">
                                    {portal.features.map((f, i) => (
                                        <li key={i} className="flex items-center gap-4 text-sm font-black text-gray-500 uppercase tracking-widest italic group-hover:text-primary-green transition-colors">
                                            <CheckCircle size={20} className={portal.color} /> {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Steps to Synergy */}
            <section className="py-40 max-w-[1400px] mx-auto px-8 space-y-32">
                <div className="text-center space-y-10">
                    <div className="inline-flex items-center gap-4 bg-primary-leaf/5 px-10 py-4 rounded-full border border-primary-leaf/10 shadow-2xl">
                        <Zap className="text-sun-yellow" size={28} />
                        <span className="text-sm font-black uppercase tracking-[0.4em] text-primary-green italic">{t(homeTranslations.howItWorksSubtitle)}</span>
                    </div>
                    <h2 className="text-7xl md:text-[9rem] font-black text-text-main italic leading-none lowercase tracking-tighter">
                        {t({en: 'Simple Logic.', si: 'සරල පියවර.'})}
                    </h2>
                </div>
                
                <div className="grid md:grid-cols-3 gap-16">
                    {[
                        { title: t({en: 'Protocol Identity', si: 'තහවුරු කිරීම'}), desc: t({en: 'Join the network with verified NIC credentials and location data.', si: 'ඔබේ NIC තොරතුරු ඇතුළත් කර පද්ධතියේ සාමාජිකයෙකු වන්න.'}), icon: <Users /> },
                        { title: t({en: 'Smart Liquidity', si: 'වෙළඳපොළ මිල'}), desc: t({en: 'Deploy harvests to the marketplace and trigger live bidding cycles.', si: 'ගොවීන් අස්වැන්න එක් කරන අතර, ගැණුම්කරුවන් උපරිම මිලක් ලබා දෙයි.'}), icon: <Gavel /> },
                        { title: t({en: 'Finality Hub', si: 'සෘජු සබඳතාව'}), desc: t({en: 'Direct logistics synchronization and secure deal finalization.', si: 'ගනුදෙනුව ස්ථිර කර සෘජුවම අස්වැන්න බෙදා හැරීම සිදු කරන්න.'}), icon: <Globe /> }
                    ].map((step, idx) => (
                        <div key={idx} className="group relative pt-16">
                            <div className="absolute top-0 left-0 text-[12rem] font-black text-gray-50 -z-10 leading-none select-none tracking-tighter">0{idx + 1}</div>
                            <div className="bg-white p-12 rounded-[5rem] shadow-2xl border border-gray-50 flex flex-col items-start gap-10 hover:-translate-y-4 transition-all duration-700">
                                <div className="w-24 h-24 bg-primary-green text-white rounded-[2rem] flex items-center justify-center shadow-3xl shadow-primary-green/20 group-hover:rotate-12 transition-all duration-700">
                                    {React.cloneElement(step.icon, { size: 40 })}
                                </div>
                                <div className="space-y-6">
                                    <h3 className="text-4xl font-black text-text-main italic tracking-tighter">{step.title}</h3>
                                    <p className="text-xl text-gray-400 font-bold italic leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* The Nation's Backbone CTA */}
            <section className="relative mx-6 py-40 rounded-[6rem] overflow-hidden group">
                <div className="absolute inset-0 bg-primary-green -z-20"></div>
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] -z-10"></div>
                {/* Dynamic Circles */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] -mr-96 -mt-96 group-hover:scale-110 transition-transform duration-[3s]"></div>
                
                <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row items-center justify-between gap-24 relative z-10">
                    <div className="space-y-12 max-w-3xl text-center md:text-left">
                        <div className="inline-flex items-center gap-4 bg-white/10 px-8 py-3 rounded-full border border-white/20 backdrop-blur-md">
                            <Star className="text-sun-yellow" size={24} fill="currentColor" />
                            <span className="text-sm font-black uppercase tracking-[0.4em] text-white italic">{t({en: 'Joined by 12,000+ Visionaries', si: '12,000+ පරිශීලකයින් සමඟ එක්වන්න'})}</span>
                        </div>
                        <h2 className="text-7xl md:text-[9rem] text-white font-black italic leading-[0.8] lowercase tracking-tighter">
                            Grow with the <span className="text-sun-yellow">Network.</span>
                        </h2>
                        <p className="text-2xl text-white/80 font-bold italic leading-relaxed">
                            {t(homeTranslations.nationalNetworkSubtitle)}
                        </p>
                    </div>
                    <div className="flex flex-col items-center gap-8">
                        <Link to="/register" className="h-32 px-20 bg-sun-yellow text-primary-green rounded-[3rem] flex items-center justify-center text-3xl font-black uppercase tracking-[0.3em] italic shadow-[0_30px_60px_-15px_rgba(244,196,48,0.4)] hover:scale-105 active:scale-95 transition-all">
                            {t(homeTranslations.registerFreeBtn)}
                        </Link>
                        <p className="text-white/50 font-black uppercase tracking-[0.4em] text-xs italic">{t(homeTranslations.noCommission)}</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
