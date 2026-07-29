import React, { useState, useEffect, useMemo } from 'react';
import API from '../services/api';
import { 
    ShoppingBag, Gavel, CheckCircle, Package, Clock, Phone, 
    MapPin, Loader2, Star, ArrowRight, CreditCard, BarChart3, 
    PieChart as PieChartIcon, LayoutDashboard, Menu, X, LogOut, 
    Activity, ArrowUpRight, ShieldCheck, User as UserIcon, Settings, Home, Truck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { buyerDashboardTranslations } from '../translations';
import { useAuth } from '../context/AuthContext';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
    ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area 
} from 'recharts';

import AnnouncementBanner from '../components/AnnouncementBanner';

const BuyerDashboard = () => {
    const { t } = useLanguage();
    const { user, logout } = useAuth();
    const [orders, setOrders] = useState([]);
    const [activeBids, setActiveBids] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeSection, setActiveSection] = useState('overview'); // overview, orders, bids, settings
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const stats = useMemo(() => {
        const totalSpent = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
        const itemsCount = orders.reduce((sum, o) => sum + (o.quantity || 0), 0);
        const winningBids = activeBids.length;
        
        // Spending trend (last 7 days/entries)
        const trendMap = {};
        orders.slice(-10).forEach(o => {
            const date = new Date(o.orderedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            trendMap[date] = (trendMap[date] || 0) + o.totalPrice;
        });
        const purchaseTrends = Object.keys(trendMap).map(date => ({ date, amount: trendMap[date] }));

        // Category distribution
        const catMap = {};
        orders.forEach(o => {
            const cat = o.product?.category || 'Other';
            catMap[cat] = (catMap[cat] || 0) + o.totalPrice;
        });
        const categoryDist = Object.keys(catMap).map(name => ({ name, value: catMap[name] }));

        return { totalSpent, itemsCount, winningBids, purchaseTrends, categoryDist };
    }, [orders, activeBids]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [orderRes, bidRes] = await Promise.all([
                API.get('/orders/buyer'),
                API.get('/products/mybids')
            ]);
            setOrders(orderRes.data);
            setActiveBids(bidRes.data);
        } catch (error) {
            console.error('Error fetching buyer data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleConfirmReceipt = async (orderId) => {
        try {
            await API.put('/orders/status', { orderId, status: 'Completed' });
            fetchData();
            alert(t(buyerDashboardTranslations.confirmReceipt));
        } catch (error) {
            alert('අනුමැතිය අසාර්ථක විය.');
        }
    };

    const statusColors = {
        'Pending': 'bg-sun-yellow/10 text-sun-yellow border-sun-yellow/20',
        'Confirmed': 'bg-primary-leaf/10 text-primary-leaf border-primary-leaf/20',
        'Completed': 'bg-primary-green text-white border-primary-green',
        'Cancelled': 'bg-red-50 text-red-500 border-red-100'
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-bg-light gap-8">
                <div className="relative">
                    <div className="w-24 h-24 border-8 border-primary-leaf/20 border-t-primary-leaf rounded-full animate-spin"></div>
                    <ShoppingBag className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-leaf" size={32} />
                </div>
                <p className="text-2xl font-black text-primary-green uppercase italic tracking-widest animate-pulse">Syncing Procurement Hub...</p>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            {/* Sidebar */}
            <aside className={`fixed left-0 top-0 h-full bg-white shadow-2xl transition-all duration-500 z-[100] border-r border-gray-100 flex flex-col ${isSidebarOpen ? 'w-80' : 'w-24'}`}>
                {/* Logo Area */}
                <div className="p-8 flex items-center gap-4">
                    <div className="min-w-[48px] h-12 bg-primary-green rounded-2xl flex items-center justify-center shadow-lg shadow-primary-green/20">
                        <ShoppingBag className="text-white" size={24} />
                    </div>
                    {isSidebarOpen && (
                        <span className="text-xl font-black text-text-main tracking-tighter uppercase italic">Buyer <span className="text-primary-green">Hub</span></span>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-grow px-4 space-y-2 mt-8">
                    <Link
                        to="/"
                        className="w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group text-gray-400 hover:bg-gray-50 hover:text-primary-green mb-8 border-b border-gray-50 pb-6"
                    >
                        <Home size={24} className="group-hover:scale-110 transition-transform" />
                        {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">Return to Store</span>}
                    </Link>

                    {[
                        { id: 'overview', icon: LayoutDashboard, label: t(buyerDashboardTranslations.nav.overview) },
                        { id: 'orders', icon: Package, label: t(buyerDashboardTranslations.nav.orders) },
                        { id: 'bids', icon: Gavel, label: t(buyerDashboardTranslations.nav.bids) },
                        { id: 'settings', icon: Settings, label: t(buyerDashboardTranslations.nav.settings) },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${
                                activeSection === item.id 
                                ? 'bg-primary-green text-white shadow-xl shadow-primary-green/20' 
                                : 'text-gray-400 hover:bg-gray-50 hover:text-primary-green'
                            }`}
                        >
                            <item.icon size={24} className={activeSection === item.id ? 'animate-bounce-subtle' : ''} />
                            {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">{item.label}</span>}
                        </button>
                    ))}
                </nav>

                {/* User Info & Logout */}
                <div className="p-6 border-t border-gray-50 space-y-4">
                    {isSidebarOpen && (
                        <div className="bg-bg-light p-4 rounded-2xl flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                <UserIcon size={20} className="text-primary-green" />
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Authenticated</p>
                                <p className="text-xs font-black text-text-main truncate uppercase italic">{user?.name}</p>
                            </div>
                        </div>
                    )}
                    <button 
                        onClick={logout}
                        className="w-full flex items-center gap-4 p-4 text-red-400 hover:bg-red-50 rounded-2xl transition-all group"
                    >
                        <LogOut size={24} className="group-hover:-translate-x-1 transition-transform" />
                        {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">{t(buyerDashboardTranslations.nav.logout)}</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-grow transition-all duration-500 min-h-screen p-12 ${isSidebarOpen ? 'ml-80' : 'ml-24'}`}>
                <AnnouncementBanner role="Buyer" />
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 mt-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-1 bg-sun-yellow rounded-full"></div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] italic">{t(buyerDashboardTranslations.overview.marketAccess)}</span>
                        </div>
                        <h1 className="text-6xl font-black text-text-main tracking-tighter uppercase leading-none italic">
                            {t(buyerDashboardTranslations.buyerHubMain)} <span className="text-primary-green underline decoration-sun-yellow underline-offset-8">Hub</span>
                        </h1>
                    </div>
                    
                    <button 
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-4 bg-white shadow-xl rounded-2xl hover:bg-gray-50 transition-all text-primary-green"
                    >
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {activeSection === 'overview' && (
                    <div className="animate-fadeIn space-y-12">
                        {/* Summary Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { label: t(buyerDashboardTranslations.stats.activeBids), value: stats.winningBids, icon: Gavel, color: 'text-sun-yellow', bg: 'bg-sun-yellow/10' },
                                { label: t(buyerDashboardTranslations.totalOrders), value: orders.length, icon: ShoppingBag, color: 'text-primary-green', bg: 'bg-primary-green/10' },
                                { label: t(buyerDashboardTranslations.stats.totalSpent), value: `LKR ${stats.totalSpent.toLocaleString()}`, icon: CreditCard, color: 'text-primary-leaf', bg: 'bg-primary-leaf/10' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50 flex items-center gap-6 group hover:translate-y-[-5px] transition-all duration-300">
                                    <div className={`p-5 ${stat.bg} ${stat.color} rounded-[1.5rem] group-hover:scale-110 transition-transform`}>
                                        <stat.icon size={32} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic mb-1">{stat.label}</p>
                                        <p className="text-3xl font-black text-text-main tracking-tighter italic">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Analytics Row */}
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Spending Trends */}
                            <div className="bg-white p-10 rounded-[4rem] shadow-xl border border-gray-50 space-y-8">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-2xl">
                                            <Activity size={24} />
                                        </div>
                                        <h3 className="text-xl font-black uppercase italic tracking-tighter">{t(buyerDashboardTranslations.purchaseTrends)}</h3>
                                    </div>
                                    <div className="flex items-center gap-2 text-primary-green text-[10px] font-black uppercase tracking-widest italic bg-primary-leaf/5 px-4 py-2 rounded-full border border-primary-leaf/10">
                                        Active <div className="w-2 h-2 rounded-full bg-primary-green animate-pulse"></div>
                                    </div>
                                </div>
                                <div className="h-80 w-full">
                                    {stats.purchaseTrends.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={stats.purchaseTrends}>
                                                <defs>
                                                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#2D5A27" stopOpacity={0.1}/>
                                                        <stop offset="95%" stopColor="#2D5A27" stopOpacity={0}/>
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: '900'}} />
                                                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: '900'}} />
                                                <Tooltip 
                                                    contentStyle={{borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', fontWeight: '900'}}
                                                />
                                                <Area type="monotone" dataKey="amount" stroke="#2D5A27" strokeWidth={4} fillOpacity={1} fill="url(#colorAmount)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="h-full flex items-center justify-center text-gray-300 font-bold uppercase text-[10px] tracking-widest italic border-2 border-dashed border-gray-100 rounded-[2rem]">Empty Data Matrix</div>
                                    )}
                                </div>
                            </div>

                            {/* Spending By Category */}
                            <div className="bg-white p-10 rounded-[4rem] shadow-xl border border-gray-50 space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-sun-yellow/10 text-sun-yellow rounded-2xl">
                                        <PieChartIcon size={24} />
                                    </div>
                                    <h3 className="text-xl font-black uppercase italic tracking-tighter">{t(buyerDashboardTranslations.spendingByCat)}</h3>
                                </div>
                                <div className="h-80 w-full flex items-center">
                                    {stats.categoryDist.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={stats.categoryDist}
                                                    innerRadius={80}
                                                    outerRadius={110}
                                                    paddingAngle={8}
                                                    dataKey="value"
                                                >
                                                    {stats.categoryDist.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={['#2D5A27', '#6B8E23', '#F4C430', '#8B4513'][index % 4]} stroke="none" />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="h-full w-full flex items-center justify-center text-gray-300 font-bold uppercase text-[10px] tracking-widest italic border-2 border-dashed border-gray-100 rounded-[2rem]">No Procurement Distribution</div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Recent History Table Preview */}
                        <div className="bg-white p-10 rounded-[4rem] shadow-xl border border-gray-100 overflow-hidden">
                            <div className="flex justify-between items-center mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-primary-green text-white rounded-2xl">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <h3 className="text-xl font-black uppercase italic tracking-tighter">{t(buyerDashboardTranslations.overview.recentHistory)}</h3>
                                </div>
                                <button 
                                    onClick={() => setActiveSection('orders')}
                                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary-leaf hover:underline cursor-pointer italic"
                                >
                                    {t(buyerDashboardTranslations.goToMarket)} <ArrowUpRight size={16} />
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-gray-50">
                                            <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">{t(buyerDashboardTranslations.overview.productDetails)}</th>
                                            <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">{t(buyerDashboardTranslations.overview.priceQuantity)}</th>
                                            <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                                            <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">{t(buyerDashboardTranslations.overview.status)}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {orders.slice(0, 5).map((order) => (
                                            <tr key={order._id} className="group hover:bg-bg-light/30 transition-colors">
                                                <td className="py-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-16 h-16 rounded-2xl bg-gray-100 overflow-hidden shadow-inner">
                                                            <img src={order.product?.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} alt="" className="w-full h-full object-cover" />
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-text-main italic uppercase text-sm leading-tight">{order.product?.name}</p>
                                                            <p className="text-[10px] text-gray-400 font-bold uppercase">{order.product?.category}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-6">
                                                    <p className="font-black text-primary-green italic tracking-tighter">LKR {order.totalPrice.toLocaleString()}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold italic">{order.quantity} {order.product?.unit}</p>
                                                </td>
                                                <td className="py-6">
                                                    <p className="text-xs font-black text-gray-400">{new Date(order.orderedAt).toLocaleDateString()}</p>
                                                </td>
                                                <td className="py-6">
                                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusColors[order.status]}`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'orders' && (
                    <div className="animate-fadeIn space-y-12">
                        <h2 className="text-4xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-sun-yellow w-fit pb-2">
                             Full {t(buyerDashboardTranslations.orderHistory)}
                        </h2>
                        
                        {orders.length === 0 ? (
                            <div className="bg-white p-24 rounded-[4rem] text-center border-4 border-dashed border-gray-100 space-y-10 shadow-2xl">
                                <ShoppingBag size={120} className="mx-auto text-gray-100" />
                                <h3 className="text-4xl font-black text-gray-300 uppercase italic tracking-tighter">{t(buyerDashboardTranslations.noPurchases)}</h3>
                                <Link to="/shop" className="inline-flex btn-primary px-12 h-20 text-xl uppercase tracking-[0.3em] gap-4 italic shadow-2xl">
                                    {t(buyerDashboardTranslations.goToMarket)} <ArrowRight size={28} />
                                </Link>
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {orders.map((order) => (
                                    <div key={order._id} className="bg-white rounded-[3rem] shadow-xl overflow-hidden flex flex-col group hover:translate-y-[-5px] transition-all border border-gray-50">
                                        <div className="h-48 relative">
                                            <img src={order.product?.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} className="w-full h-full object-cover" alt="" />
                                            <div className="absolute top-4 right-4">
                                                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-xl ${statusColors[order.status]}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-8 space-y-6 flex-grow">
                                            <div>
                                                <h3 className="text-2xl font-black text-text-main italic uppercase tracking-tighter line-clamp-1">{order.product?.name}</h3>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                                                    Order #{order._id.slice(-6).toUpperCase()}
                                                </p>
                                            </div>

                                            <div className="bg-bg-light/50 p-6 rounded-3xl border border-gray-50 space-y-3">
                                                <div className="flex justify-between items-center text-[10px] font-black uppercase text-gray-400">
                                                    <span>Procured:</span>
                                                    <span className="text-text-main text-sm">{order.quantity} {order.product?.unit}</span>
                                                </div>
                                                <div className="flex justify-between items-center text-[10px] font-black uppercase text-gray-400">
                                                    <span>Investment:</span>
                                                    <span className="text-primary-green text-lg tracking-tighter italic">LKR {order.totalPrice.toLocaleString()}</span>
                                                </div>
                                            </div>

                                            <div className="pt-4 border-t border-gray-50 space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-primary-leaf/10 text-primary-leaf rounded-xl flex items-center justify-center">
                                                        <Star size={14} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-text-main uppercase tracking-tighter italic leading-none">{order.farmer?.name}</p>
                                                        <p className="text-[8px] font-black text-gray-400 uppercase italic tracking-widest mt-1">Verified Logistics</p>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between text-[10px] font-black text-gray-400 italic">
                                                    <span className="flex items-center gap-2"><MapPin size={12} className="text-sun-yellow" /> {order.farmer?.location}</span>
                                                    <span className="flex items-center gap-2 text-primary-leaf"><Phone size={12} /> {order.farmer?.phone}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {order.status === 'Shipped' && (
                                            <button 
                                                onClick={() => handleConfirmReceipt(order._id)}
                                                className="w-full p-6 bg-primary-leaf text-white font-black uppercase tracking-[0.3em] text-xs hover:bg-primary-green transition-all gap-3 flex items-center justify-center italic"
                                            >
                                                <CheckCircle size={20} /> {t(buyerDashboardTranslations.confirmReceipt)}
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeSection === 'bids' && (
                    <div className="animate-fadeIn space-y-12">
                        <h2 className="text-4xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-primary-leaf w-fit pb-2">
                             Active {t(buyerDashboardTranslations.nav.bids)}
                        </h2>

                        {activeBids.length === 0 ? (
                            <div className="bg-white p-24 rounded-[4rem] text-center border-4 border-dashed border-gray-100 space-y-10 shadow-2xl">
                                <Gavel size={120} className="mx-auto text-gray-100 rotate-12" />
                                <h3 className="text-4xl font-black text-gray-300 uppercase italic tracking-tighter">No Competitive Bids Placed</h3>
                                <Link to="/shop" className="inline-flex btn-primary px-12 h-20 text-xl uppercase tracking-[0.3em] gap-4 italic shadow-2xl bg-earth-brown text-white">
                                    Browse Auctions <ArrowRight size={28} />
                                </Link>
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {activeBids.map((bid) => (
                                    <div key={bid._id} className="bg-white rounded-[3rem] shadow-xl overflow-hidden flex flex-col group hover:translate-y-[-5px] transition-all border-2 border-primary-leaf/20 relative">
                                        <div className="absolute top-4 left-4 z-10">
                                            <div className="flex items-center gap-2 bg-primary-green text-white px-4 py-2 rounded-2xl shadow-xl font-black italic text-[10px] uppercase tracking-widest animate-pulse">
                                                Leading Bidder <ShieldCheck size={14} />
                                            </div>
                                        </div>
                                        <div className="h-56 relative">
                                            <img src={bid.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} className="w-full h-full object-cover" alt="" />
                                        </div>
                                        <div className="p-8 space-y-6">
                                            <div>
                                                <h3 className="text-2xl font-black text-text-main italic uppercase tracking-tighter">{bid.name}</h3>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Auction Closing Process...</p>
                                            </div>

                                            <div className="bg-primary-leaf/5 p-6 rounded-3xl border border-dashed border-primary-leaf/30 space-y-4">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[10px] font-black text-gray-400 uppercase italic">Current Stand:</span>
                                                    <div className="text-right">
                                                        <p className="text-2xl font-black text-primary-leaf tracking-tighter italic leading-none">LKR {bid.currentBid.toLocaleString()}</p>
                                                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1">Your Leading Offer</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <Link 
                                                to={`/products/${bid._id}`}
                                                className="w-full h-16 bg-text-main text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-xl italic"
                                            >
                                                Manage Bid Authority <ArrowUpRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeSection === 'settings' && (
                    <div className="animate-fadeIn space-y-12">
                         <h2 className="text-4xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-gray-200 w-fit pb-2">
                             Dashboard Preferences
                        </h2>
                        
                        <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-gray-100 max-w-4xl space-y-12">
                             <div className="grid md:grid-cols-2 gap-12">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">Display Name</label>
                                    <input type="text" value={user?.name} disabled className="w-full px-8 py-5 bg-bg-light border-0 rounded-[2rem] font-black text-gray-400 italic shadow-inner" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4 italic">Account Authority</label>
                                    <input type="text" value="Premium Verified Buyer" disabled className="w-full px-8 py-5 bg-bg-light border-0 rounded-[2rem] font-black text-primary-leaf italic shadow-inner" />
                                </div>
                             </div>

                             <div className="p-8 bg-primary-leaf/5 rounded-[3rem] border border-dashed border-primary-leaf/30 flex items-center gap-8">
                                <div className="p-6 bg-white rounded-[2rem] shadow-xl">
                                    <ShieldCheck size={48} className="text-primary-leaf" />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-2xl font-black text-text-main uppercase tracking-tighter italic leading-none">Encrypted Identity</h4>
                                    <p className="text-xs font-bold text-gray-500 italic max-w-lg">Your procurement data is protected by military-grade BCrypt hashing and secure JWT authentication protocols.</p>
                                </div>
                             </div>

                             <div className="flex justify-between items-center pt-8 border-t border-gray-50">
                                <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] italic leading-tight">Buyer Terminal • v3.0 • National Ag-System</p>
                                <button className="px-10 h-16 bg-bg-light text-gray-400 rounded-2xl font-black uppercase tracking-widest text-xs italic hover:bg-gray-100 transition-all">Report Glitch</button>
                             </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default BuyerDashboard;
