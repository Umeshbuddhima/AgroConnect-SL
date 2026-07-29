import React, { useState, useEffect, useMemo } from 'react';
import API from '../services/api';
import AddProductForm from '../components/AddProductForm';
import FarmerAdvisoryBot from '../components/FarmerAdvisoryBot';
import { 
    Package, Gavel, TrendingUp, Plus, Trash2, Edit3, Loader2, 
    AlertCircle, ShoppingBag, Phone, MapPin, CheckCircle, Clock, 
    XCircle, User, ShieldCheck, BarChart3, PieChart as PieChartIcon,
    LayoutDashboard, Menu, X, LogOut, Activity, ArrowUpRight, Home, Settings, Truck,
    FileText, Download
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { farmerDashboardTranslations, biddingTranslations } from '../translations';
import { useAuth } from '../context/AuthContext';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
    ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area 
} from 'recharts';
import { Link } from 'react-router-dom';

import AnnouncementBanner from '../components/AnnouncementBanner';
import WeatherBanner from '../components/WeatherBanner';

const FarmerDashboard = () => {
    const { t } = useLanguage();
    const { user, logout } = useAuth();
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [activeSection, setActiveSection] = useState('overview'); // overview, listings, sales, advisory
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [prodRes, orderRes] = await Promise.all([
                API.get('/products/myproducts'),
                API.get('/orders/farmer')
            ]);
            setProducts(prodRes.data);
            setOrders(orderRes.data);
        } catch (error) {
            console.error('Error fetching farmer data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const stats = useMemo(() => {
        const activeCount = products.length;
        const pendingOrders = orders.filter(o => o.status === 'Pending').length;
        const totalSales = orders.filter(o => o.status === 'Completed').reduce((sum, o) => sum + (o.totalPrice || 0), 0);
        
        // Revenue Trend
        const trendMap = {};
        orders.filter(o => o.status === 'Completed').slice(-10).forEach(o => {
            const date = new Date(o.orderedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            trendMap[date] = (trendMap[date] || 0) + o.totalPrice;
        });
        const revenueTrend = Object.keys(trendMap).map(date => ({ date, amount: trendMap[date] }));

        // Category distribution
        const catMap = {};
        products.forEach(p => {
            catMap[p.category] = (catMap[p.category] || 0) + 1;
        });
        const categoryDist = Object.keys(catMap).map(name => ({ name, value: catMap[name] }));

        return { activeCount, pendingOrders, totalSales, revenueTrend, categoryDist };
    }, [products, orders]);

    const handleDelete = async (id) => {
        if (window.confirm(t(farmerDashboardTranslations.deleteConfirm))) {
            try {
                await API.delete(`/products/${id}`);
                fetchData();
                alert(t(farmerDashboardTranslations.deleteSuccess));
            } catch (error) {
                alert(t(farmerDashboardTranslations.deleteFailed));
            }
        }
    };

    const handleUpdateOrderStatus = async (orderId, status) => {
        try {
            await API.put('/orders/status', { orderId, status });
            fetchData();
            alert(t(farmerDashboardTranslations.statusUpdated));
        } catch (error) {
            alert('ඇණවුම යාවත්කාලීන කිරීමට නොහැකි විය.');
        }
    };

    const statusColors = {
        'Pending': 'bg-sun-yellow/10 text-sun-yellow border-sun-yellow/20',
        'Confirmed': 'bg-primary-leaf/10 text-primary-leaf border-primary-leaf/20',
        'Shipped': 'bg-blue-50 text-blue-500 border-blue-100',
        'Completed': 'bg-primary-green text-white border-primary-green',
        'Cancelled': 'bg-red-50 text-red-500 border-red-100'
    };

    const generatePDF = () => {
        const doc = new jsPDF();
        
        // Add Header
        doc.setFillColor(45, 90, 39); // primary-green
        doc.rect(0, 0, 210, 40, 'F');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text("Agro-SL Farmer Report", 15, 25);
        
        doc.setFontSize(10);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 15, 32);
        
        // Farm Info
        doc.setTextColor(45, 90, 39);
        doc.setFontSize(14);
        doc.text("Performance Summary", 15, 50);
        
        // Summary Stats Grid
        autoTable(doc, {
            startY: 55,
            head: [['Statistic', 'Value']],
            body: [
                ['Farmer Name', user?.name || 'N/A'],
                ['Active Harvest Listings', stats.activeCount.toString()],
                ['Pending Orders', stats.pendingOrders.toString()],
                ['Successful Sales', orders.filter(o => o.status === 'Completed').length.toString()],
                ['Total Revenue', `LKR ${stats.totalSales.toLocaleString()}`],
            ],
            theme: 'striped',
            headStyles: { fillColor: [45, 90, 39] },
        });

        // Current Inventory
        const lastY = doc.lastAutoTable ? doc.lastAutoTable.finalY : 100;
        doc.setFontSize(14);
        doc.text("Current Harvest Inventory", 15, lastY + 15);
        
        autoTable(doc, {
            startY: lastY + 20,
            head: [['Crop Name', 'Category', 'Price/Unit', 'Stock']],
            body: products.map(p => [
                p.name,
                p.category,
                `LKR ${p.price}/${p.unit}`,
                `${p.quantity} ${p.unit}`
            ]),
            theme: 'grid',
            headStyles: { fillColor: [45, 90, 39] },
        });

        // Sales History
        const lastY2 = doc.lastAutoTable ? doc.lastAutoTable.finalY : 150;
        doc.setFontSize(14);
        doc.text("Recent Sales Logs", 15, lastY2 + 15);
        
        autoTable(doc, {
            startY: lastY2 + 20,
            head: [['Buyer', 'Product', 'Quantity', 'Amount', 'Status']],
            body: orders.slice(-10).map(o => [
                o.buyer?.name || 'N/A',
                o.product?.name || 'N/A',
                `${o.quantity} ${o.product?.unit}`,
                `LKR ${o.totalPrice.toLocaleString()}`,
                o.status
            ]),
            theme: 'grid',
            headStyles: { fillColor: [45, 90, 39] },
        });

        // Footer
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150);
            doc.text(`Agro-SL Digital Agricultural Platform - Page ${i} of ${pageCount}`, 105, 290, { align: 'center' });
        }

        doc.save(`AgroSL_Farmer_Report_${user?.name.replace(/\s+/g, '_')}.pdf`);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#F8FAFC] gap-8">
                <div className="relative">
                    <div className="w-24 h-24 border-8 border-primary-green/20 border-t-primary-green rounded-full animate-spin"></div>
                    <Activity className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-green" size={32} />
                </div>
                <p className="text-2xl font-black text-primary-green uppercase italic tracking-widest animate-pulse">Syncing Farm Node...</p>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            {/* Sidebar - Same as Buyer Hub but with Farmer green theme */}
            <aside className={`fixed left-0 top-0 h-full bg-white shadow-2xl transition-all duration-500 z-[100] border-r border-gray-100 flex flex-col ${isSidebarOpen ? 'w-80' : 'w-24'}`}>
                {/* Logo Area */}
                <div className="p-8 flex items-center gap-4">
                    <div className="min-w-[48px] h-12 bg-primary-green rounded-2xl flex items-center justify-center shadow-lg shadow-primary-green/20">
                        <Activity className="text-white" size={24} />
                    </div>
                    {isSidebarOpen && (
                        <span className="text-xl font-black text-text-main tracking-tighter uppercase italic">Farmer <span className="text-primary-green">Hub</span></span>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-grow px-4 space-y-2 mt-8">
                    <Link
                        to="/"
                        className="w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group text-gray-400 hover:bg-gray-50 hover:text-primary-green mb-8 border-b border-gray-50 pb-6"
                    >
                        <Home size={24} className="group-hover:scale-110 transition-transform" />
                        {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">Return to Home</span>}
                    </Link>

                    {[
                        { id: 'overview', icon: LayoutDashboard, label: t(farmerDashboardTranslations.nav.overview) },
                        { id: 'listings', icon: Package, label: t(farmerDashboardTranslations.nav.listings) },
                        { id: 'sales', icon: ShoppingBag, label: t(farmerDashboardTranslations.nav.sales) },
                        { id: 'settings', icon: Settings, label: "Profile Settings" },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActiveSection(item.id);
                                setShowForm(false);
                            }}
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
                                <User icon size={20} className="text-primary-green" />
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Producer Alpha</p>
                                <p className="text-xs font-black text-text-main truncate uppercase italic">{user?.name}</p>
                            </div>
                        </div>
                    )}
                    <button 
                        onClick={logout}
                        className="w-full flex items-center gap-4 p-4 text-red-400 hover:bg-red-50 rounded-2xl transition-all group"
                    >
                        <LogOut size={24} className="group-hover:-translate-x-1 transition-transform" />
                        {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">{t(farmerDashboardTranslations.nav.logout)}</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-grow transition-all duration-500 min-h-screen p-12 ${isSidebarOpen ? 'ml-80' : 'ml-24'}`}>
                <AnnouncementBanner role="Farmer" />
                <WeatherBanner role="Farmer" />
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 mt-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-1 bg-sun-yellow rounded-full"></div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] italic">{t(farmerDashboardTranslations.dashboardSubtitle)}</span>
                        </div>
                        <h1 className="text-6xl font-black text-text-main tracking-tighter uppercase leading-none italic">
                            {t(farmerDashboardTranslations.dashboardTitleMain)} <span className="text-primary-green underline decoration-sun-yellow underline-offset-8">Terminal</span>
                        </h1>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={generatePDF}
                            className="bg-white text-primary-green px-8 h-16 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:scale-105 transition-all shadow-xl hover:bg-primary-green hover:text-white border border-primary-green/20 group italic overflow-hidden relative"
                        >
                            <div className="absolute inset-0 bg-primary-green/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <Download size={22} className="relative z-10" />
                            <span className="relative z-10">{t(farmerDashboardTranslations.downloadReport)}</span>
                        </button>

                        <button 
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-4 bg-white shadow-xl rounded-2xl hover:bg-gray-50 transition-all text-primary-green border border-gray-100 flex items-center justify-center min-w-[64px] h-16"
                        >
                            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {activeSection === 'overview' && (
                    <div className="animate-fadeIn space-y-12">
                        {/* Summary Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                { label: t(farmerDashboardTranslations.stats.activeListings), value: stats.activeCount, icon: Package, color: 'text-primary-green', bg: 'bg-primary-green/10' },
                                { label: t(farmerDashboardTranslations.stats.pendingOrders), value: stats.pendingOrders, icon: Clock, color: 'text-sun-yellow', bg: 'bg-sun-yellow/10' },
                                { label: t(farmerDashboardTranslations.stats.successfulSales), value: orders.filter(o => o.status === 'Completed').length, icon: ShoppingBag, color: 'text-primary-leaf', bg: 'bg-primary-leaf/10' },
                                { label: t(farmerDashboardTranslations.stats.revenue), value: `LKR ${stats.totalSales.toLocaleString()}`, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-600/10' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50 flex items-center gap-6 group hover:translate-y-[-5px] transition-all duration-300">
                                    <div className={`p-4 ${stat.bg} ${stat.color} rounded-[1.2rem] group-hover:scale-110 transition-transform`}>
                                        <stat.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest italic mb-1">{stat.label}</p>
                                        <p className="text-2xl font-black text-text-main tracking-tighter italic leading-none">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Analytics Row */}
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Revenue Trends */}
                            <div className="bg-white p-10 rounded-[4rem] shadow-xl border border-gray-50 space-y-8">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-2xl">
                                            <TrendingUp size={24} />
                                        </div>
                                        <h3 className="text-xl font-black uppercase italic tracking-tighter">{t(farmerDashboardTranslations.revenueTrend)}</h3>
                                    </div>
                                </div>
                                <div className="h-80 w-full">
                                    {stats.revenueTrend.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={stats.revenueTrend}>
                                                <defs>
                                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#2D5A27" stopOpacity={0.1}/>
                                                        <stop offset="95%" stopColor="#2D5A27" stopOpacity={0}/>
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: '900'}} />
                                                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: '900'}} />
                                                <Tooltip contentStyle={{borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', fontWeight: '900'}} />
                                                <Area type="monotone" dataKey="amount" stroke="#2D5A27" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="h-full flex items-center justify-center text-gray-300 font-bold uppercase text-[10px] tracking-widest italic border-2 border-dashed border-gray-100 rounded-[2rem]">Awaiting Revenue Data</div>
                                    )}
                                </div>
                            </div>

                            {/* Category Distribution */}
                            <div className="bg-white p-10 rounded-[4rem] shadow-xl border border-gray-50 space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-sun-yellow/10 text-sun-yellow rounded-2xl">
                                        <PieChartIcon size={24} />
                                    </div>
                                    <h3 className="text-xl font-black uppercase italic tracking-tighter">{t(farmerDashboardTranslations.salesByCategory)}</h3>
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
                                                        <Cell key={`cell-${index}`} fill={['#2D5A27', '#6B8E23', '#F4C430', '#8B4513', '#6A5ACD'][index % 5]} stroke="none" />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="h-full w-full flex items-center justify-center text-gray-300 font-bold uppercase text-[10px] tracking-widest italic border-2 border-dashed border-gray-100 rounded-[2rem]">No Production Logs</div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Action Banner */}
                        <div className="bg-primary-green p-12 rounded-[4rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 -mr-48 -mt-48 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
                             <div className="space-y-4 relative z-10">
                                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter">{t(farmerDashboardTranslations.overview.performance)}</h3>
                                <p className="text-white/60 font-bold text-lg max-w-xl italic">{t(farmerDashboardTranslations.dashboardSubtitle)}</p>
                             </div>
                             <button 
                                onClick={() => {setActiveSection('listings'); setShowForm(true);}}
                                className="bg-white text-primary-green px-12 h-20 rounded-3xl font-black uppercase tracking-[0.3em] flex items-center gap-4 hover:scale-105 transition-all shadow-xl italic relative z-10"
                             >
                                <Plus size={28} /> {t(farmerDashboardTranslations.addNewCrop)}
                             </button>
                        </div>
                    </div>
                )}

                {activeSection === 'listings' && (
                    <div className="animate-fadeIn space-y-12">
                        <div className="flex justify-between items-center bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50">
                            <h2 className="text-3xl font-black text-text-main uppercase italic tracking-tighter">{t(farmerDashboardTranslations.inventoryTab)}</h2>
                            <button 
                                onClick={() => setShowForm(!showForm)}
                                className="btn-premium px-10 h-16 uppercase tracking-[0.2em] italic flex items-center gap-3"
                            >
                                {showForm ? <X size={20} /> : <Plus size={20} />}
                                {showForm ? t(farmerDashboardTranslations.closeForm) : t(farmerDashboardTranslations.addNewCrop)}
                            </button>
                        </div>

                        {showForm ? (
                            <div className="max-w-4xl mx-auto">
                                <AddProductForm 
                                    initialData={editingProduct}
                                    onProductAdded={() => {
                                        fetchData();
                                        setShowForm(false);
                                        setEditingProduct(null);
                                    }} 
                                />
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {products.map((product) => (
                                    <div key={product._id} className="bg-white rounded-[3rem] shadow-xl overflow-hidden group hover:translate-y-[-5px] transition-all border border-gray-50">
                                        <div className="h-56 relative">
                                            <img src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} className="w-full h-full object-cover" alt="" />
                                            <div className="absolute top-6 left-6 flex flex-col gap-2">
                                                {product.isBiddable && (
                                                    <span className="bg-sun-yellow text-primary-green px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2">
                                                        <Gavel size={14} /> LIVE AUCTION
                                                    </span>
                                                )}
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2 ${product.status === 'Sold Out' ? 'bg-red-500 text-white' : 'bg-primary-green text-white'}`}>
                                                    {product.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-8 space-y-6">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-2xl font-black text-text-main italic uppercase tracking-tighter">{product.name}</h3>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{product.category}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button 
                                                        onClick={() => {setEditingProduct(product); setShowForm(true);}}
                                                        className="p-3 bg-bg-light rounded-xl hover:bg-primary-green hover:text-white transition-all shadow-sm"
                                                    >
                                                        <Edit3 size={18} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDelete(product._id)}
                                                        className="p-3 bg-bg-light rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            <div className="bg-bg-light px-6 py-4 rounded-3xl space-y-3 italic">
                                                <div className="flex justify-between text-xs font-black">
                                                    <span className="text-gray-400 uppercase tracking-widest">{t(farmerDashboardTranslations.unitPrice)}</span>
                                                    <span className="text-primary-green underline decoration-sun-yellow decoration-4 underline-offset-4">LKR {product.price}/{product.unit}</span>
                                                </div>
                                                <div className="flex justify-between text-xs font-black">
                                                    <span className="text-gray-400 uppercase tracking-widest">{t(farmerDashboardTranslations.quantity)}</span>
                                                    <span>{product.quantity} {product.unit}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeSection === 'sales' && (
                    <div className="animate-fadeIn space-y-12">
                         <h2 className="text-4xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-sun-yellow w-fit pb-2">
                             {t(farmerDashboardTranslations.salesInquiries)}
                        </h2>

                        <div className="bg-white rounded-[4rem] shadow-xl border border-gray-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-gray-50">
                                            <th className="py-8 px-10 text-[10px] font-black text-gray-400 uppercase tracking-widest">{t(farmerDashboardTranslations.productDetails)}</th>
                                            <th className="py-8 px-10 text-[10px] font-black text-gray-400 uppercase tracking-widest">{t(farmerDashboardTranslations.buyerInfo)}</th>
                                            <th className="py-8 px-10 text-[10px] font-black text-gray-400 uppercase tracking-widest">{t(farmerDashboardTranslations.priceQuantity)}</th>
                                            <th className="py-8 px-10 text-[10px] font-black text-gray-400 uppercase tracking-widest">{t(farmerDashboardTranslations.overview.status)}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50 italic">
                                        {orders.map((order) => (
                                            <tr key={order._id} className="hover:bg-bg-light/30 transition-all">
                                                <td className="py-8 px-10">
                                                    <p className="font-black text-text-main italic uppercase text-sm leading-tight">{order.product?.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{order.product?.category}</p>
                                                </td>
                                                <td className="py-8 px-10">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-sun-yellow/10 rounded-full flex items-center justify-center text-sun-yellow font-black text-xs shadow-inner">
                                                            {order.buyer?.name?.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-black text-text-main uppercase">{order.buyer?.name}</p>
                                                            <p className="text-[9px] text-primary-leaf font-bold flex items-center gap-1"><Phone size={10} /> {order.buyer?.phone}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-8 px-10">
                                                    <p className="font-black text-primary-green tracking-tighter">LKR {order.totalPrice.toLocaleString()}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold">{order.quantity} {order.product?.unit}</p>
                                                </td>
                                                <td className="py-8 px-10">
                                                    <div className="flex items-center gap-4">
                                                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${statusColors[order.status]}`}>
                                                            {order.status}
                                                        </span>
                                                        {order.status === 'Pending' && (
                                                            <button 
                                                                onClick={() => handleUpdateOrderStatus(order._id, 'Confirmed')}
                                                                className="p-3 bg-primary-leaf text-white rounded-xl hover:bg-primary-green shadow-lg transition-all"
                                                                title="Confirm Order"
                                                            >
                                                                <CheckCircle size={18} />
                                                            </button>
                                                        )}
                                                        {order.status === 'Confirmed' && (
                                                            <button 
                                                                onClick={() => handleUpdateOrderStatus(order._id, 'Shipped')}
                                                                className="p-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 shadow-lg transition-all"
                                                                title={t(farmerDashboardTranslations.shipBtn)}
                                                            >
                                                                <Truck size={18} />
                                                            </button>
                                                        )}
                                                        {order.status === 'Completed' && order.product && (
                                                            <button 
                                                                onClick={() => handleDelete(order.product._id)}
                                                                className="p-3 bg-red-100 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                                                                title="Delete Listing"
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {orders.length === 0 && (
                                <div className="p-24 text-center">
                                    <ShoppingBag size={100} className="mx-auto text-gray-100 mb-8" />
                                    <p className="text-3xl font-black text-gray-300 uppercase italic tracking-tighter">{t(farmerDashboardTranslations.noSales)}</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}



                {activeSection === 'settings' && (
                    <div className="animate-fadeIn space-y-12">
                         <h2 className="text-4xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-gray-200 w-fit pb-2">
                             Farm Node Identity
                        </h2>
                        <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-gray-100 max-w-4xl space-y-12 italic">
                            <div className="flex items-center gap-8 p-8 bg-bg-light rounded-[3rem] border border-dashed border-gray-200">
                                <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center text-white text-4xl font-black shadow-2xl skew-x-3 rotate-3 ${user?.isVerified ? 'bg-primary-green' : 'bg-red-400'}`}>
                                    {user?.name?.charAt(0)}
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-3xl font-black text-text-main uppercase tracking-tighter">{user?.name}</h3>
                                        {user?.isVerified && (
                                            <div className="flex items-center gap-1 px-3 py-1 bg-primary-leaf/10 text-primary-leaf rounded-full text-[10px] font-black uppercase tracking-widest border border-primary-leaf/20">
                                                Verified <ShieldCheck size={12} />
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{user?.email} • {user?.role}</p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4">Verification Authority</label>
                                    <p className={`w-full px-8 py-5 rounded-[2rem] font-black text-sm italic shadow-inner ${user?.isVerified ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                                        {user?.isVerified ? "Nodal Authorization Active" : "Verification Sequence Pending"}
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4">Secure Identifier</label>
                                    <p className="w-full px-8 py-5 bg-bg-light text-gray-400 rounded-[2rem] font-black text-xs italic shadow-inner truncate">FARM-NODE-{user?._id?.toUpperCase()}</p>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-gray-50 flex justify-between items-center text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] italic">
                                <span>Farm Intelligence Terminal v4.2</span>
                                <span>System Encrypted</span>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <FarmerAdvisoryBot />
        </div>
    );
};

export default FarmerDashboard;
