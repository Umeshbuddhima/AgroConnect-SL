import React, { useState, useEffect, useMemo } from 'react';
import API from '../services/api';
import { 
    ShieldCheck, Users, Trash2, CheckCircle, XCircle, Search, 
    Mail, Phone, Loader2, Package, Eye, Activity, BarChart3, 
    PieChart as PieChartIcon, Settings, LogOut, Menu, X, 
    TrendingUp, ArrowUpRight, ArrowDownRight, LayoutDashboard,
    UserCheck, ShoppingBag, Bell, Home, Globe, Layout, Smartphone, Map, Edit3, CloudSun, CloudRain, Tag, Calendar
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { adminDashboardTranslations } from '../translations';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
    ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const { t } = useLanguage();
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeSection, setActiveSection] = useState('overview'); // overview, users, inventory, settings
    const [stats, setStats] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [announcements, setAnnouncements] = useState([]);
    const [news, setNews] = useState([]);
    const [editingAnnouncement, setEditingAnnouncement] = useState(null);
    const [editingNews, setEditingNews] = useState(null);
    const [broadcastCategory, setBroadcastCategory] = useState('General'); // General or Weather

    const fetchAnnouncements = async () => {
        try {
            const res = await API.get('/admin/announcements');
            setAnnouncements(res.data);
        } catch (error) {
            console.error('Error fetching announcements:', error);
        }
    };

    const fetchNews = async () => {
        try {
            const res = await API.get('/news');
            setNews(res.data);
        } catch (error) {
            console.error('Error fetching news:', error);
        }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const [userRes, prodRes, statRes, annRes, newsRes] = await Promise.all([
                API.get('/admin/users'),
                API.get('/products'),
                API.get('/admin/stats'),
                API.get('/admin/announcements'),
                API.get('/news')
            ]);
            setUsers(userRes.data);
            setProducts(prodRes.data);
            setStats(statRes.data);
            setAnnouncements(annRes.data);
            setNews(newsRes.data);
        } catch (error) {
            console.error('Error fetching admin data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const openInspection = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const toggleVerify = async (userId, currentStatus) => {
        try {
            await API.put(`/admin/verify/${userId}`, { isVerified: !currentStatus });
            fetchData();
        } catch (error) {
            alert('Error toggling verification');
        }
    };

    const toggleActive = async (userId) => {
        try {
            await API.put(`/admin/toggle-active/${userId}`);
            fetchData();
        } catch (error) {
            alert('Error toggling status');
        }
    };

    const deleteUser = async (userId) => {
        if (window.confirm(t(adminDashboardTranslations.deleteUserConfirm))) {
            try {
                await API.delete(`/admin/user/${userId}`);
                fetchData();
            } catch (error) {
                alert('Deletion failed');
            }
        }
    };

    const deleteProduct = async (prodId) => {
        if (window.confirm(t(adminDashboardTranslations.deleteProductConfirm))) {
            try {
                await API.delete(`/products/${prodId}`);
                fetchData();
                setIsModalOpen(false);
            } catch (error) {
                alert('Product removal failed');
            }
        }
    };

    const filteredUsers = users.filter(u => 
        (u.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
        (u.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (u.nic || '').includes(searchTerm)
    );

    const filteredProducts = products.filter(p => 
        (p.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const dashboardCharts = useMemo(() => {
        if (!stats) return [];
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const lastSixMonths = [];
        const now = new Date();
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthIndex = d.getMonth();
            const year = d.getFullYear();
            const userTrend = stats.users.trends.find(t => t.month === monthIndex + 1 && t.year === year);
            const orderTrend = stats.orders.trends.find(t => t.month === monthIndex + 1 && t.year === year);
            lastSixMonths.push({
                month: monthNames[monthIndex],
                users: userTrend ? userTrend.count : 0,
                orders: orderTrend ? orderTrend.count : 0
            });
        }
        return lastSixMonths;
    }, [stats]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#F8FAFC] gap-8">
            <div className="relative">
                <div className="w-24 h-24 border-8 border-primary-green/20 border-t-primary-green rounded-full animate-spin"></div>
                <Globe className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-green" size={32} />
            </div>
            <p className="text-2xl font-black text-primary-green uppercase italic tracking-widest animate-pulse">Syncing Command Node...</p>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            {isModalOpen && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[4rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row relative italic">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 z-10 p-4 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur-md transition-all border border-white/30">
                            <X size={24} />
                        </button>
                        <div className="w-full lg:w-1/2 h-64 lg:h-auto relative overflow-hidden">
                            <img src={selectedProduct.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} className="w-full h-full object-cover" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-10 left-10">
                                <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2 leading-none">{selectedProduct.name}</h2>
                                <span className="bg-sun-yellow text-primary-green px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest inline-block">{selectedProduct.category}</span>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 p-12 overflow-y-auto space-y-10 flex flex-col">
                            <div className="grid grid-cols-2 gap-10">
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-2">Market Valuation</p>
                                    <p className="text-3xl font-black text-primary-green italic tracking-tighter">LKR {selectedProduct.price.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-2">Stock Capacity</p>
                                    <p className="text-3xl font-black text-text-main italic tracking-tighter">{selectedProduct.quantity} {selectedProduct.unit}</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Node Intelligence</p>
                                <p className="text-sm leading-relaxed text-gray-500 font-bold italic">{selectedProduct.description || "Field telemetry data not available."}</p>
                            </div>
                            <div className="p-8 bg-bg-light rounded-[2.5rem] border border-gray-100 flex items-center gap-6">
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-2xl font-black text-gray-300 shadow-sm border border-gray-50 uppercase">
                                    {selectedProduct.farmer?.name?.charAt(0) || '?'}
                                </div>
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest leading-none mb-2">Origin Node</p>
                                    <p className="text-xl font-black text-text-main uppercase italic truncate">{selectedProduct.farmer?.name || 'Unknown Operator'}</p>
                                    <p className="text-xs text-primary-green font-black mt-1 italic leading-none">{selectedProduct.farmer?.phone || 'NO_CONTACT'}</p>
                                </div>
                            </div>
                            <div className="mt-auto pt-10 flex gap-4">
                                <button onClick={() => deleteProduct(selectedProduct._id)} className="flex-1 h-16 bg-red-50 text-red-500 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-500 hover:text-white transition-all shadow-xl">
                                    Purge Asset
                                </button>
                                <button onClick={() => setIsModalOpen(false)} className="px-10 h-16 bg-gray-50 text-gray-400 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-gray-100 transition-all">
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <aside className={`fixed left-0 top-0 h-full bg-white shadow-2xl transition-all duration-500 z-[100] border-r border-gray-100 flex flex-col ${isSidebarOpen ? 'w-80' : 'w-24'}`}>
                <div className="p-8 flex items-center gap-4">
                    <div className="min-w-[48px] h-12 bg-primary-leaf rounded-2xl flex items-center justify-center shadow-lg shadow-primary-leaf/20">
                        <ShieldCheck className="text-white" size={24} />
                    </div>
                    {isSidebarOpen && (
                        <span className="text-xl font-black text-text-main tracking-tighter uppercase italic">Admin <span className="text-primary-leaf">CORE</span></span>
                    )}
                </div>

                <nav className="flex-grow px-4 space-y-2 mt-8">
                    <Link to="/" className="w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group text-gray-400 hover:bg-gray-50 hover:text-primary-leaf mb-8 border-b border-gray-50 pb-6">
                        <Home size={24} className="group-hover:scale-110 transition-transform" />
                        {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">Global Home</span>}
                    </Link>

                    {[
                        { id: 'overview', icon: LayoutDashboard, label: t(adminDashboardTranslations.nav.overview) },
                        { id: 'users', icon: Users, label: t(adminDashboardTranslations.nav.users) },
                        { id: 'inventory', icon: Package, label: t(adminDashboardTranslations.nav.inventory) },
                        { id: 'news', icon: Globe, label: 'News Center' },
                        { id: 'regional', icon: Map, label: t(adminDashboardTranslations.nav.regional) },
                        { id: 'settings', icon: Settings, label: t(adminDashboardTranslations.nav.settings) },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${
                                activeSection === item.id 
                                ? 'bg-primary-leaf text-white shadow-xl shadow-primary-leaf/20' 
                                : 'text-gray-400 hover:bg-gray-50 hover:text-primary-leaf'
                            }`}
                        >
                            <item.icon size={24} className={activeSection === item.id ? 'animate-bounce-subtle' : ''} />
                            {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-gray-50 space-y-4">
                    <button className="w-full flex items-center gap-4 p-4 text-red-400 hover:bg-red-50 rounded-2xl transition-all group">
                        <LogOut size={24} className="group-hover:-translate-x-1 transition-transform" />
                        {isSidebarOpen && <span className="font-black italic uppercase text-xs tracking-widest">{t(adminDashboardTranslations.nav.logout)}</span>}
                    </button>
                </div>
            </aside>

            <main className={`flex-grow transition-all duration-500 min-h-screen p-12 ${isSidebarOpen ? 'ml-80' : 'ml-24'}`}>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 mt-4">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 text-primary-leaf font-black uppercase tracking-[0.4em] text-[10px] italic">
                            <Activity size={14} /> Stratos-V Digital Oversight
                        </div>
                        <h1 className="text-6xl font-black text-text-main tracking-tighter uppercase leading-none italic">
                            {t(adminDashboardTranslations.adminCommandMain)} <span className="text-primary-leaf underline decoration-sun-yellow underline-offset-8 decoration-8 italic">Terminal</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative group">
                            <input 
                                type="text" 
                                placeholder="Universal Search..."
                                className="bg-white border-none rounded-3xl px-8 py-5 pl-14 font-black shadow-xl transition-all outline-none italic w-64 lg:w-96 text-xs uppercase tracking-widest focus:ring-4 focus:ring-primary-leaf/10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary-leaf transition-colors" size={20} />
                        </div>
                        
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-5 bg-white shadow-xl rounded-2xl hover:bg-gray-50 transition-all text-primary-leaf">
                            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {activeSection === 'overview' && (
                    <div className="animate-fadeIn space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                { title: t(adminDashboardTranslations.stats.globalUsers), value: stats?.users?.total || 0, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                                { title: t(adminDashboardTranslations.stats.assetVolume), value: stats?.products?.total || 0, icon: Package, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                                { title: t(adminDashboardTranslations.stats.systemFlows), value: stats?.orders?.total || 0, icon: ShoppingBag, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                                { title: t(adminDashboardTranslations.stats.capitalGain), value: `LKR ${(stats?.orders?.revenue || 0).toLocaleString()}`, icon: TrendingUp, color: 'text-primary-leaf', bg: 'bg-primary-leaf/10' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-10 rounded-[4rem] shadow-xl border border-gray-50 flex items-center gap-6 group hover:translate-y-[-5px] transition-all duration-300">
                                    <div className={`p-4 ${stat.bg} ${stat.color} rounded-[1.5rem] group-hover:scale-110 transition-transform shadow-lg`}>
                                        <stat.icon size={28} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest italic mb-1">{stat.title}</p>
                                        <p className="text-3xl font-black text-text-main tracking-tighter italic leading-none">{stat.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-12">
                            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-gray-50 space-y-10">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-primary-leaf/10 text-primary-leaf rounded-2xl"><TrendingUp size={24} /></div>
                                        <h3 className="text-xl font-black uppercase italic tracking-tighter">{t(adminDashboardTranslations.overview.velocity)}</h3>
                                    </div>
                                </div>
                                <div className="h-80 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={dashboardCharts}>
                                            <defs>
                                                <linearGradient id="colorAdminUsers" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#87A922" stopOpacity={0.1}/>
                                                    <stop offset="95%" stopColor="#87A922" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: '900'}} dy={10} />
                                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: '900'}} />
                                            <Tooltip contentStyle={{borderRadius: '2rem', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', fontWeight: '900'}} />
                                            <Area type="monotone" dataKey="users" stroke="#87A922" strokeWidth={4} fillOpacity={1} fill="url(#colorAdminUsers)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-gray-50 space-y-10">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-sun-yellow/10 text-sun-yellow rounded-2xl"><PieChartIcon size={24} /></div>
                                    <h3 className="text-xl font-black uppercase italic tracking-tighter">{t(adminDashboardTranslations.overview.logistics)}</h3>
                                </div>
                                <div className="h-80 w-full relative">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={[
                                                    { name: 'Farmers', value: stats?.users?.farmers || 1 },
                                                    { name: 'Buyers', value: stats?.users?.buyers || 1 },
                                                    { name: 'Root Nodes', value: 2 }
                                                ]}
                                                innerRadius={90}
                                                outerRadius={120}
                                                paddingAngle={10}
                                                dataKey="value"
                                            >
                                                <Cell fill="#87A922" stroke="none" />
                                                <Cell fill="#F4C430" stroke="none" />
                                                <Cell fill="#111827" stroke="none" />
                                            </Pie>
                                            <Tooltip />
                                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                        <p className="text-5xl font-black text-text-main tracking-tighter italic">{stats?.users?.total || 0}</p>
                                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none">Total Nodes</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-gray-100 overflow-hidden space-y-10">
                            <div className="flex justify-between items-center">
                                <h3 className="text-3xl font-black italic tracking-tighter uppercase text-text-main">{t(adminDashboardTranslations.overview.validations)}</h3>
                                <button onClick={() => setActiveSection('users')} className="text-xs font-black uppercase tracking-widest text-primary-leaf hover:underline italic">View User Hub Registry →</button>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {users.filter(u => !u.isVerified).slice(0, 4).map(u => (
                                    <div key={u._id} className="bg-bg-light p-6 rounded-[2.5rem] border border-gray-100 flex items-center gap-4 transition-all hover:shadow-lg italic">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-gray-300 shadow-sm uppercase">{u.name?.charAt(0)}</div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-black text-text-main truncate uppercase tracking-tighter">{u.name}</p>
                                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{u.role}</p>
                                        </div>
                                        <button onClick={() => toggleVerify(u._id, u.isVerified)} className="ml-auto p-2 bg-primary-leaf text-white rounded-xl shadow-md hover:scale-110 transition-transform"><UserCheck size={16} /></button>
                                    </div>
                                ))}
                                {users.filter(u => !u.isVerified).length === 0 && (
                                    <div className="col-span-full py-12 text-center text-gray-300 font-black uppercase italic tracking-widest border-2 border-dashed border-gray-50 rounded-[3rem]">No Pending Validations</div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'users' && (
                    <div className="animate-fadeIn space-y-12">
                         <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
                             <h2 className="text-5xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-primary-leaf w-fit pb-2">{t(adminDashboardTranslations.userMasterList)}</h2>
                             <div className="flex gap-4">
                                <button className="px-8 h-14 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl italic">Global Export</button>
                                <button onClick={fetchData} className="p-4 bg-primary-leaf text-white rounded-2xl shadow-xl hover:rotate-180 transition-all duration-700"><Globe size={20} /></button>
                             </div>
                         </div>

                         <div className="grid gap-8">
                            {filteredUsers.map(user => (
                                <div key={user._id} className="bg-white p-10 rounded-[3.5rem] shadow-xl border border-gray-50 hover:shadow-2xl transition-all group flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden italic">
                                    <div className={`absolute left-0 top-0 w-2.5 h-full ${user.role === 'Farmer' ? 'bg-primary-leaf' : 'bg-earth-brown'}`}></div>
                                    <div className="flex items-center gap-8 w-full lg:w-1/3">
                                        <div className="w-24 h-24 rounded-[2.5rem] bg-bg-light flex items-center justify-center text-4xl font-black text-gray-300 shadow-inner group-hover:scale-110 transition-transform uppercase border border-gray-50 italic">
                                            {user.name?.charAt(0)}
                                        </div>
                                        <div className="min-w-0 pr-4">
                                            <h4 className="text-3xl font-black text-text-main tracking-tighter uppercase mb-2 truncate">{user.name}</h4>
                                            <span className={`inline-block px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-sm mb-4 ${user.role === 'Farmer' ? 'bg-primary-leaf/10 text-primary-leaf' : 'bg-earth-brown/10 text-earth-brown'}`}>
                                                {user.role} Nodespace
                                            </span>
                                            <div className="flex flex-wrap gap-4 opacity-60">
                                                <p className="text-[11px] font-bold flex items-center gap-1 uppercase tracking-widest"><Mail size={12} /> {user.email}</p>
                                                <p className="text-[11px] font-bold flex items-center gap-1 uppercase tracking-widest"><Phone size={12} /> {user.phone}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-center gap-12 w-full lg:w-1/3 justify-center text-center lg:border-l lg:border-r border-gray-50 px-10">
                                        <div className="space-y-3">
                                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{t(adminDashboardTranslations.userStatus)}</p>
                                            <div className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border italic flex items-center gap-2 ${user.isActive ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-500 border-red-100'}`}>
                                                <div className={`w-2 h-2 rounded-full ${user.isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div> {user.isActive ? 'LIVE ACCESS' : 'LOCKED'}
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{t(adminDashboardTranslations.safetyStatus)}</p>
                                            <div className={`flex items-center gap-2 font-black text-[10px] uppercase tracking-widest italic ${user.isVerified ? 'text-primary-leaf' : 'text-amber-500'}`}>
                                                {user.isVerified ? <ShieldCheck size={20} /> : <XCircle size={20} />} {user.isVerified ? t(adminDashboardTranslations.verified) : t(adminDashboardTranslations.pendingApproval)}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 w-full lg:w-1/4 justify-end">
                                        <button onClick={() => toggleActive(user._id)} className={`flex-1 lg:flex-none px-6 h-14 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border-2 transition-all shadow-lg active:scale-95 ${user.isActive ? 'border-red-100 text-red-500 hover:bg-red-500 hover:text-white' : 'border-primary-leaf text-primary-leaf hover:bg-primary-leaf hover:text-white'}`}>
                                            {user.isActive ? t(adminDashboardTranslations.deactivate) : t(adminDashboardTranslations.activate)}
                                        </button>
                                        <button onClick={() => toggleVerify(user._id, user.isVerified)} className={`p-4 rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center ${user.isVerified ? 'bg-red-50 text-red-500 hover:bg-red-500 hover:text-white border border-red-100' : 'bg-sun-yellow text-primary-leaf shadow-sun-yellow/30'}`}>
                                            {user.isVerified ? <X size={20} /> : <UserCheck size={20} />}
                                        </button>
                                        <button onClick={() => deleteUser(user._id)} className="p-4 bg-bg-light text-gray-300 hover:bg-red-600 hover:text-white rounded-2xl transition-all border border-gray-100 shadow-md">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                         </div>
                    </div>
                )}

                {activeSection === 'news' && (
                    <div className="animate-fadeIn space-y-12">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
                            <h2 className="text-5xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-primary-leaf w-fit pb-2">Global News Center</h2>
                            <div className="flex gap-4">
                                <button onClick={() => {setEditingNews(null); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });}} className="px-8 h-14 bg-primary-leaf text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl italic shadow-primary-leaf/20">Draft New Broadcast</button>
                                <button onClick={fetchNews} className="p-4 bg-white text-primary-leaf rounded-2xl shadow-xl hover:rotate-180 transition-all duration-700 border border-gray-100"><Globe size={20} /></button>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {news.map((item) => (
                                <div key={item._id} className="bg-white rounded-[3rem] shadow-xl border border-gray-50 overflow-hidden group hover:translate-y-[-5px] transition-all flex flex-col italic">
                                    <div className="h-64 relative overflow-hidden">
                                        <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                                        <div className="absolute top-6 left-6 bg-sun-yellow text-primary-green text-[10px] font-black uppercase px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl shadow-sun-yellow/20">
                                            <Tag size={12} /> {item.category.en}
                                        </div>
                                    </div>
                                    <div className="p-10 flex-grow flex flex-col space-y-6">
                                        <div className="flex items-center gap-2 text-[10px] text-gray-400 font-black uppercase tracking-widest italic">
                                            <Calendar size={14} className="text-primary-leaf" /> {new Date(item.date).toLocaleDateString()}
                                        </div>
                                        <h3 className="text-2xl font-black text-text-main line-clamp-2 leading-tight italic">{item.title.en}</h3>
                                        <p className="text-gray-500 line-clamp-3 text-sm font-bold italic leading-relaxed">{item.excerpt.en}</p>
                                        
                                        <div className="pt-6 mt-auto border-t border-gray-50 flex gap-4">
                                            <button onClick={() => {
                                                setEditingNews(item);
                                                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                                            }} className="flex-1 h-14 bg-bg-light text-text-main rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-primary-leaf hover:text-white transition-all shadow-md group">
                                                Edit Story
                                            </button>
                                            <button onClick={async () => {
                                                if(window.confirm('Purge this news broadcast?')){
                                                    await API.delete(`/news/${item._id}`);
                                                    fetchNews();
                                                }
                                            }} className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-md">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* News Creation/Editing Form */}
                        <div className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-2xl border border-gray-100 italic space-y-12">
                            <div className="flex items-center gap-6">
                                <div className="p-4 bg-primary-leaf/10 text-primary-leaf rounded-[1.5rem]"><Edit3 size={32} /></div>
                                <div>
                                    <h4 className="text-4xl font-black italic tracking-tighter uppercase text-gray-900">{editingNews ? 'Update Broadcast Sequence' : 'Compose News Transmission'}</h4>
                                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest">Universal information dispatch system</p>
                                </div>
                            </div>

                            <form className="space-y-10" onSubmit={async (e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const payload = {
                                    title: { en: formData.get('title_en'), si: formData.get('title_si') },
                                    category: { en: formData.get('category_en'), si: formData.get('category_si') },
                                    excerpt: { en: formData.get('excerpt_en'), si: formData.get('excerpt_si') },
                                    content: { en: formData.get('content_en'), si: formData.get('content_si') },
                                    image: formData.get('image')
                                };

                                try {
                                    if(editingNews) {
                                        await API.put(`/news/${editingNews._id}`, payload);
                                        alert('Broadcast Cycle Updated');
                                    } else {
                                        await API.post('/news', payload);
                                        alert('Broadcast Dispatched Globally');
                                    }
                                    setEditingNews(null);
                                    e.target.reset();
                                    fetchNews();
                                } catch (err) { alert('Transmission Failure'); }
                            }}>
                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="space-y-6">
                                        <p className="text-[10px] text-primary-leaf font-black uppercase tracking-widest italic leading-none">English Master Copy</p>
                                        <input name="title_en" placeholder="Broadcast Headline (EN)" defaultValue={editingNews?.title.en} required className="w-full bg-bg-light rounded-2xl p-6 font-black text-sm outline-none border-2 border-transparent focus:border-primary-leaf transition-all shadow-inner" />
                                        <input name="category_en" placeholder="Category (EN)" defaultValue={editingNews?.category.en} required className="w-full bg-bg-light rounded-2xl p-6 font-black text-sm outline-none border-2 border-transparent focus:border-primary-leaf transition-all shadow-inner" />
                                        <textarea name="excerpt_en" placeholder="Teaser Text (EN)" defaultValue={editingNews?.excerpt.en} required className="w-full bg-bg-light rounded-2xl p-6 font-bold text-sm min-h-[120px] outline-none border-2 border-transparent focus:border-primary-leaf transition-all shadow-inner" />
                                        <textarea name="content_en" placeholder="Full Story Content (EN)" defaultValue={editingNews?.content?.en} className="w-full bg-bg-light rounded-2xl p-6 font-bold text-sm min-h-[200px] outline-none border-2 border-transparent focus:border-primary-leaf transition-all shadow-inner" />
                                    </div>
                                    <div className="space-y-6">
                                        <p className="text-[10px] text-earth-brown font-black uppercase tracking-widest italic leading-none">Sinhala Local Copy</p>
                                        <input name="title_si" placeholder="ප්‍රධාන පුවත (SI)" defaultValue={editingNews?.title.si} required className="w-full bg-bg-light rounded-2xl p-6 font-black text-sm outline-none border-2 border-transparent focus:border-earth-brown transition-all shadow-inner" />
                                        <input name="category_si" placeholder="ප්‍රවර්ගය (SI)" defaultValue={editingNews?.category.si} required className="w-full bg-bg-light rounded-2xl p-6 font-black text-sm outline-none border-2 border-transparent focus:border-earth-brown transition-all shadow-inner" />
                                        <textarea name="excerpt_si" placeholder="හැඳින්වීම (SI)" defaultValue={editingNews?.excerpt.si} required className="w-full bg-bg-light rounded-2xl p-6 font-bold text-sm min-h-[120px] outline-none border-2 border-transparent focus:border-earth-brown transition-all shadow-inner" />
                                        <textarea name="content_si" placeholder="සම්පූර්ණ පුවත (SI)" defaultValue={editingNews?.content?.si} className="w-full bg-bg-light rounded-2xl p-6 font-bold text-sm min-h-[200px] outline-none border-2 border-transparent focus:border-earth-brown transition-all shadow-inner" />
                                    </div>
                                </div>
                                
                                <div className="space-y-6">
                                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest italic leading-none">Visual Identity</p>
                                    <input name="image" placeholder="Image URL (Unsplash or Remote)" defaultValue={editingNews?.image} required className="w-full bg-bg-light rounded-2xl p-6 font-black text-sm outline-none border-2 border-transparent focus:border-sun-yellow transition-all shadow-inner" />
                                </div>

                                <div className="flex gap-6">
                                    <button type="submit" className="flex-1 h-20 bg-primary-leaf text-white rounded-3xl font-black uppercase tracking-[0.3em] text-sm italic shadow-2xl shadow-primary-leaf/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                                        {editingNews ? 'Update Transmission' : 'Dispatch Transmission'}
                                    </button>
                                    {editingNews && (
                                        <button type="button" onClick={() => setEditingNews(null)} className="px-12 h-20 bg-gray-100 text-gray-400 rounded-3xl font-black uppercase tracking-widest text-xs italic hover:bg-gray-200 transition-all">
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {activeSection === 'inventory' && (
                    <div className="animate-fadeIn space-y-12">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
                            <h2 className="text-5xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-sun-yellow w-fit pb-2">{t(adminDashboardTranslations.nationalInventory)}</h2>
                            <div className="flex gap-4">
                                <button className="px-8 h-14 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl italic">Auditor Report</button>
                                <button onClick={fetchData} className="p-4 bg-sun-yellow text-primary-leaf rounded-2xl shadow-xl hover:rotate-180 transition-all duration-700 shadow-sun-yellow/30"><Layout size={20} /></button>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                            {filteredProducts.map(product => (
                                <div key={product._id} className="bg-white rounded-[4rem] shadow-xl border border-gray-50 overflow-hidden group hover:translate-y-[-5px] transition-all flex flex-col italic">
                                    <div className="h-72 relative overflow-hidden m-4 rounded-[3rem]">
                                        <img src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                                        <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                                            <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-2 leading-none">{product.name}</h3>
                                            <span className="bg-sun-yellow text-primary-green px-4 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest">{product.category}</span>
                                        </div>
                                        <div className="absolute top-8 right-8">
                                            <span className={`px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border-b-4 border-black/20 text-white ${product.quantity > 0 ? 'bg-primary-leaf' : 'bg-red-500'}`}>
                                                {product.quantity > 0 ? 'AVAILABLE' : 'DEPLETED'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-10 pt-4 space-y-8 flex-grow flex flex-col">
                                        <div className="flex justify-between items-end border-b border-gray-50 pb-8 border-dashed">
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Market Logic</p>
                                                <p className="text-4xl font-black text-primary-leaf tracking-tighter">LKR {product.price.toLocaleString()}</p>
                                            </div>
                                            <p className="text-xl font-black text-text-main italic underline decoration-sun-yellow decoration-8 underline-offset-4 leading-none">{product.quantity} <span className="text-[10px] text-gray-400 decoration-transparent italic font-black uppercase tracking-[0.2em] ml-1">{product.unit}</span></p>
                                        </div>
                                        <div className="flex items-center gap-4 p-5 bg-bg-light rounded-[2.5rem] border border-gray-100 shadow-inner">
                                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-xl text-gray-300 shadow-md uppercase">{product.farmer?.name?.charAt(0)}</div>
                                            <div className="min-w-0 pr-2">
                                                <p className="text-sm font-black text-text-main uppercase italic truncate leading-none mb-2">{product.farmer?.name}</p>
                                                <p className="text-[9px] text-gray-400 font-black tracking-widest leading-none font-sans">{product.farmer?.phone}</p>
                                            </div>
                                        </div>
                                        <div className="mt-auto grid grid-cols-2 gap-4">
                                            <button onClick={() => openInspection(product)} className="h-16 bg-bg-light text-text-main hover:bg-primary-leaf hover:text-white transition-all rounded-2xl font-black italic shadow-md border border-gray-100 flex items-center justify-center gap-2 flex-grow uppercase text-[10px] tracking-widest">
                                                <Eye size={18} /> Inspect Hub
                                            </button>
                                            <button onClick={() => deleteProduct(product._id)} className="w-16 h-16 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-2xl flex items-center justify-center shadow-md border border-red-100">
                                                <Trash2 size={24} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeSection === 'regional' && (
                    <div className="animate-fadeIn space-y-12">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
                            <h2 className="text-5xl font-black text-text-main uppercase tracking-tighter italic border-b-8 border-primary-leaf w-fit pb-2">{t(adminDashboardTranslations.regionalTitle)}</h2>
                            <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest italic">{t(adminDashboardTranslations.regionalInsights)}</p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Stylized Map View */}
                            <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden group min-h-[600px]">
                                <div className="absolute inset-0 bg-primary-green/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative z-10 w-full h-full flex items-center justify-center">
                                    <div className="relative w-64 h-[450px] bg-gray-50 rounded-[5rem] border-4 border-dashed border-gray-200 flex items-center justify-center group-hover:rotate-3 transition-transform duration-1000">
                                        <Globe className="text-gray-200 opacity-20" size={300} />
                                        
                                        {Object.entries(stats?.regional || {}).map(([district, data], idx) => {
                                            const coords = {
                                                'Matale': {top: '45%', left: '55%'},
                                                'Kandy': {top: '55%', left: '55%'},
                                                'Colombo': {top: '65%', left: '30%'},
                                                'Nuwara Eliya': {top: '62%', left: '58%'},
                                                'Anuradhapura': {top: '25%', left: '45%'},
                                                'Badulla': {top: '65%', left: '70%'},
                                                'Jaffna': {top: '5%', left: '35%'},
                                                'Galle': {top: '85%', left: '40%'}
                                            }[district] || {top: `${Math.random()*80}%`, left: `${Math.random()*80}%`};
                                            
                                            return (
                                                <div key={idx} className="absolute group/pin cursor-pointer" style={coords}>
                                                    <div className={`w-6 h-6 rounded-full animate-ping opacity-75 ${data.count > 5 ? 'bg-red-500' : 'bg-primary-leaf'}`}></div>
                                                    <div className={`absolute inset-0 w-6 h-6 rounded-full shadow-xl ${data.count > 5 ? 'bg-red-500' : 'bg-primary-leaf'}`}></div>
                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-white p-4 rounded-2xl shadow-3xl border border-gray-100 opacity-0 group-hover/pin:opacity-100 transition-all w-48 z-50 pointer-events-none scale-50 group-hover/pin:scale-100">
                                                        <p className="font-black text-xs text-text-main uppercase italic border-b pb-2 mb-2">{district}</p>
                                                        <p className="text-[10px] font-bold text-gray-500 italic">Density: {data.count} Harvests</p>
                                                        <div className="flex flex-wrap gap-1 mt-2">
                                                            {(data.products || []).slice(0,3).map((p, i) => <span key={i} className="px-2 py-0.5 bg-gray-50 text-[8px] font-black uppercase rounded-md">{p}</span>)}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="absolute top-10 right-10 text-right">
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest italic leading-none">Intelligence Layer</p>
                                    <p className="text-2xl font-black text-primary-leaf italic leading-none tracking-tighter">LIVE FEED</p>
                                </div>
                            </div>

                            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-gray-50 space-y-8">
                                <h3 className="text-2xl font-black italic uppercase tracking-tighter text-text-main">District Connectivity Table</h3>
                                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                                    {(stats?.regional ? Object.entries(stats.regional) : []).sort((a,b) => (b[1]?.count || 0) - (a[1]?.count || 0)).map(([district, data], i) => (
                                        <div key={i} className="flex items-center justify-between p-6 bg-bg-light rounded-[2.5rem] border border-gray-100 group hover:bg-white hover:shadow-xl transition-all italic">
                                            <div className="flex items-center gap-6">
                                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary-leaf shadow-sm border border-gray-50 font-black text-xl italic">{i+1}</div>
                                                <div>
                                                    <p className="text-lg font-black text-text-main uppercase tracking-tighter leading-none mb-1">{district}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Production Hubs</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-black text-primary-leaf leading-none italic">{data.count}</p>
                                                <p className="text-[8px] font-black text-gray-300 uppercase italic tracking-widest mt-1">Nodal Score</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeSection === 'settings' && (
                    <div className="animate-fadeIn space-y-12 py-10 max-w-6xl mx-auto">
                        <div className="text-center space-y-6">
                            <div className="w-32 h-32 bg-primary-leaf/10 rounded-full flex items-center justify-center mx-auto ring-8 ring-primary-leaf/5">
                                <ShieldCheck size={64} className="text-primary-leaf" />
                            </div>
                            <h2 className="text-6xl font-black uppercase tracking-tighter italic text-gray-900">{t(adminDashboardTranslations.security.title)}</h2>
                            <p className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px] italic">{t(adminDashboardTranslations.security.subtitle)}</p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-12 mt-16">
                            <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-100 italic space-y-10 flex flex-col">
                                <div className="space-y-4">
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => setBroadcastCategory('General')}
                                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${broadcastCategory === 'General' ? 'bg-primary-leaf text-white shadow-lg' : 'bg-gray-50 text-gray-400'}`}
                                        >
                                            General Signal
                                        </button>
                                        <button 
                                            onClick={() => setBroadcastCategory('Weather')}
                                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${broadcastCategory === 'Weather' ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-50 text-gray-400'}`}
                                        >
                                            Weather Update
                                        </button>
                                    </div>
                                    <h4 className="text-3xl font-black italic tracking-tighter uppercase text-gray-900 flex items-center gap-4">
                                        {broadcastCategory === 'Weather' ? <CloudSun size={28} className="text-blue-400" /> : <Bell size={28} className="text-sun-yellow" />} 
                                        {broadcastCategory === 'Weather' ? 'Weather Terminal' : t(adminDashboardTranslations.security.broadcast)}
                                    </h4>
                                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
                                        {broadcastCategory === 'Weather' ? 'Dispatch weather telemetry to field units' : t(adminDashboardTranslations.security.broadcastSub)}
                                    </p>
                                </div>
                                <div className="space-y-6 flex-grow">
                                    <textarea 
                                        id="admin-broadcast-msg" 
                                        className="w-full bg-bg-light rounded-[2.5rem] p-8 font-bold text-sm min-h-[220px] outline-none border-2 border-transparent focus:border-sun-yellow transition-all shadow-inner italic" 
                                        placeholder="System alert message sequence..."
                                        defaultValue={editingAnnouncement ? editingAnnouncement.message : ''}
                                    ></textarea>
                                    <div className="flex gap-4">
                                        <select 
                                            id="admin-broadcast-role" 
                                            className="bg-bg-light px-8 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none border-2 border-transparent focus:border-sun-yellow transition-all shadow-sm italic"
                                            defaultValue={editingAnnouncement ? editingAnnouncement.targetRole : 'All'}
                                        >
                                            <option value="All">All Hub Nodes</option>
                                            <option value="Farmer">Farmer Terminals</option>
                                            <option value="Buyer">Buyer Terminals</option>
                                        </select>
                                        <select 
                                            id="admin-broadcast-urgency" 
                                            className="bg-bg-light px-8 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none border-2 border-transparent focus:border-sun-yellow transition-all shadow-sm italic font-black"
                                            defaultValue={editingAnnouncement ? editingAnnouncement.urgency : 'Normal'}
                                        >
                                            <option value="Normal" className="text-primary-green">{t(adminDashboardTranslations.security.urgencyNormal)}</option>
                                            <option value="Alert" className="text-sun-yellow">{t(adminDashboardTranslations.security.urgencyAlert)}</option>
                                            <option value="Emergency" className="text-red-500 font-black">{t(adminDashboardTranslations.security.urgencyEmergency)}</option>
                                        </select>
                                        <div className="flex flex-col gap-2 flex-grow">
                                            <button 
                                                onClick={async () => {
                                                    const msg = document.getElementById('admin-broadcast-msg').value;
                                                    const role = document.getElementById('admin-broadcast-role').value;
                                                    const urgency = document.getElementById('admin-broadcast-urgency').value;
                                                    if(!msg) return alert('No signal detected');
                                                    try {
                                                        if (editingAnnouncement) {
                                                            await API.put(`/admin/announcements/${editingAnnouncement._id}`, { message: msg, targetRole: role, urgency, category: broadcastCategory });
                                                            alert('Signal Updated');
                                                        } else {
                                                            await API.post('/admin/announcements', { message: msg, targetRole: role, urgency, category: broadcastCategory });
                                                            alert('Signal Dispatched');
                                                        }
                                                        document.getElementById('admin-broadcast-msg').value = '';
                                                        setEditingAnnouncement(null);
                                                        fetchAnnouncements();
                                                    } catch(err) { alert('Operation Failed'); }
                                                }}
                                                className={`w-full ${editingAnnouncement ? 'bg-primary-leaf text-white' : broadcastCategory === 'Weather' ? 'bg-blue-500 text-white' : 'bg-sun-yellow text-primary-leaf'} py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] italic shadow-xl transition-all`}
                                            >
                                                {editingAnnouncement ? 'Update Signal' : broadcastCategory === 'Weather' ? 'Dispatch Weather' : 'Pulse Signal'}
                                            </button>
                                            {editingAnnouncement && (
                                                <button 
                                                    onClick={() => {
                                                        setEditingAnnouncement(null);
                                                        document.getElementById('admin-broadcast-msg').value = '';
                                                    }}
                                                    className="w-full bg-gray-100 text-gray-500 py-2 rounded-xl font-black uppercase tracking-[0.2em] text-[8px] italic"
                                                >
                                                    Cancel Edit
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-10 border-t border-gray-50">
                                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-6 italic">Active Transmissions</p>
                                    <div className="space-y-4 max-h-72 overflow-y-auto pr-4 custom-scrollbar">
                                        {announcements.filter(a => a.category === (editingAnnouncement?.category || broadcastCategory)).map(a => (
                                            <div key={a._id} className="bg-bg-light p-6 rounded-3xl border border-gray-100 flex justify-between items-center group shadow-sm transition-all hover:shadow-md">
                                                <div className="min-w-0 pr-6">
                                                    <p className="text-[9px] font-black text-primary-leaf uppercase tracking-widest mb-2 italic leading-none">
                                                        {a.category === 'Weather' ? <CloudSun size={10} className="inline mr-2 text-blue-400" /> : <Bell size={10} className="inline mr-2 text-sun-yellow" />}
                                                        {a.targetRole} Node • {new Date(a.createdAt).toLocaleDateString()}
                                                    </p>
                                                    <p className="text-xs font-bold text-gray-600 truncate italic">{a.message}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button 
                                                        onClick={() => {
                                                            setEditingAnnouncement(a);
                                                            setBroadcastCategory(a.category || 'General');
                                                            document.getElementById('admin-broadcast-msg').value = a.message;
                                                            document.getElementById('admin-broadcast-role').value = a.targetRole;
                                                            document.getElementById('admin-broadcast-urgency').value = a.urgency;
                                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                                        }} 
                                                        className="p-3 text-gray-300 hover:text-primary-leaf transition-colors opacity-0 group-hover:opacity-100 transition-all"
                                                    >
                                                        <Edit3 size={16} />
                                                    </button>
                                                    <button onClick={async () => {if(window.confirm('Delete signal?')){await API.delete(`/admin/announcements/${a._id}`); fetchAnnouncements();}}} className="p-3 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 transition-all">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-100 italic flex flex-col justify-between relative overflow-hidden group h-full min-h-[700px]">
                                <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/5 -mr-40 -mt-48 rounded-full group-hover:scale-110 transition-transform duration-[2s]"></div>
                                <div className="space-y-12 relative z-10">
                                    <div className="space-y-3">
                                        <h4 className="text-3xl font-black italic tracking-tighter uppercase text-gray-900">{t(adminDashboardTranslations.security.lockdown)}</h4>
                                        <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] leading-relaxed italic max-w-sm">{t(adminDashboardTranslations.security.lockdownSub)}</p>
                                    </div>
                                    <div className="p-10 bg-red-50/50 rounded-[3rem] border border-red-100 flex items-center justify-between">
                                        <div className="space-y-2">
                                            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest italic leading-none">Status Level</p>
                                            <p className="text-2xl font-black text-red-600 uppercase italic tracking-tighter leading-none">NO RESTRICTIONS</p>
                                        </div>
                                        <div className="w-24 h-12 bg-white rounded-full p-2 shadow-inner border border-red-100 relative cursor-pointer group">
                                            <div className="w-8 h-8 bg-red-100 rounded-full shadow-sm"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6 relative z-10">
                                    <button className="bg-primary-leaf text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs italic shadow-xl shadow-primary-leaf/20 hover:translate-y-[-4px] active:translate-y-0 transition-all flex items-center justify-center gap-3">
                                        <BarChart3 size={20} /> Data Export
                                    </button>
                                    <button className="bg-red-600 text-white py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs italic shadow-xl shadow-red-600/20 hover:translate-y-[-4px] active:translate-y-0 transition-all flex items-center justify-center gap-3">
                                        <ShieldCheck size={20} /> Force Kill
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
