import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Gavel, Calendar, MapPin, Phone, UserCheck, ShieldCheck, Tag, Loader2, ArrowLeft, CheckCircle, TrendingUp, XCircle, ArrowRight, Clock } from 'lucide-react';
import API from '../services/api';
import BiddingComponent from '../components/BiddingComponent';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { productDetailTranslations } from '../translations';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { t } = useLanguage();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [orderLoading, setOrderLoading] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [checkoutStep, setCheckoutStep] = useState('METHOD'); // METHOD, ADDRESS, CARD, SUCCESS
    const [showCheckout, setShowCheckout] = useState(false);
    const [finalPrice, setFinalPrice] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [shippingAddress, setShippingAddress] = useState({ street: '', city: '', district: '' });
    const [shippingPhone, setShippingPhone] = useState('');
    const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await API.get(`/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                setLoading(false);
            }
        };
        fetchProduct();

        const handleBidCheckout = (e) => {
            setFinalPrice(e.detail.price);
            setCheckoutStep('METHOD');
            setShowCheckout(true);
        };
        window.addEventListener('checkoutWithBid', handleBidCheckout);
        return () => window.removeEventListener('checkoutWithBid', handleBidCheckout);
    }, [id]);

    const handleBuyNow = () => {
        if (!user) return navigate('/login');
        if (user.role !== 'Buyer') return alert(t(productDetailTranslations.buyerOnly));
        setFinalPrice(product.price);
        setCheckoutStep('METHOD');
        setShowCheckout(true);
    };

    const handleMethodSelection = (method) => {
        setPaymentMethod(method);
        if (method === 'Cash on Delivery') {
            setCheckoutStep('ADDRESS');
        } else {
            setCheckoutStep('CARD');
        }
    };

    const handlePlaceOrder = async () => {
        setOrderLoading(true);
        try {
            await API.post('/orders', {
                productId: product._id,
                quantity: quantity,
                totalPrice: finalPrice * quantity,
                farmerId: product.farmer?._id,
                paymentMethod: paymentMethod,
                shippingAddress: shippingAddress,
                shippingPhone: shippingPhone,
                paymentStatus: paymentMethod === 'Bank Transfer' ? 'Paid' : 'Pending'
            });
            setCheckoutStep('SUCCESS');
        } catch (error) {
            alert(t(productDetailTranslations.orderFailed));
            setOrderLoading(false);
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 animate-pulse">
            <div className="relative">
                <div className="absolute inset-0 bg-primary-green/20 blur-2xl rounded-full"></div>
                <Loader2 className="animate-spin text-primary-green relative z-10" size={64} />
            </div>
            <p className="text-2xl font-black text-gray-400 italic uppercase tracking-widest">{t(productDetailTranslations.loading)}</p>
        </div>
    );

    if (!product) return (
        <div className="max-w-4xl mx-auto text-center py-32 bg-white rounded-[4rem] shadow-2xl border border-gray-100 animate-fadeIn mt-24">
            <XCircle className="mx-auto text-red-100 mb-8" size={120} />
            <h1 className="text-5xl font-black text-text-main italic tracking-tighter uppercase">{t(productDetailTranslations.notFound)}</h1>
            <p className="text-xl text-gray-400 font-bold mt-4 uppercase tracking-widest leading-relaxed">
                {t(productDetailTranslations.soldMoved)}
            </p>
            <Link to="/shop" className="inline-flex mt-12 btn-primary px-12 h-20 text-xl uppercase tracking-widest gap-4 italic shadow-2xl hover:scale-105 transition-all">
                <ArrowLeft size={28} /> {t(productDetailTranslations.returnBtn)}
            </Link>
        </div>
    );

    return (
        <div className="space-y-12 pt-24 pb-12 animate-fadeIn">
            {/* Top Navigation */}
            <div className="flex items-center">
                <Link to="/shop" className="group flex items-center gap-4 bg-white/50 backdrop-blur-md border border-gray-100 px-6 py-3 rounded-2xl font-black text-primary-green uppercase text-xs tracking-[0.3em] hover:bg-primary-green hover:text-white hover:shadow-xl transition-all italic shadow-sm">
                    <div className="p-2 bg-primary-green/10 rounded-xl group-hover:bg-white/20 transition-colors">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    </div>
                    {t(productDetailTranslations.backToMarket)}
                </Link>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Image Section */}
                <div className="space-y-8 relative group">
                    <div className="absolute -inset-10 bg-gradient-to-tr from-primary-green/5 to-sun-yellow/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="aspect-square bg-gray-50 rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white relative z-10 group-hover:-rotate-1 transition-transform duration-700">
                        <img 
                            src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80'} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            alt={product.name}
                        />
                    </div>
                </div>

                {/* Content Section */}
                <div className="space-y-10">
                    <header className="space-y-6">
                        <div className="flex flex-wrap items-center gap-4">
                            <span className="bg-sun-yellow text-primary-green px-5 py-2 rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-sun-yellow/10 flex items-center gap-2 tracking-widest italic">
                                <Tag size={14} /> {product.category}
                            </span>
                            {product.status === 'Sold Out' ? (
                                <span className="bg-red-500 text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-red-500/20 flex items-center gap-2 tracking-widest italic">
                                    <XCircle size={14} /> SOLD OUT
                                </span>
                            ) : product.isBiddable && (
                                <span className="bg-primary-green text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-primary-green/10 animate-bounce flex items-center gap-2 tracking-widest italic">
                                    <Gavel size={14} /> {t(productDetailTranslations.liveAuction)}
                                </span>
                            )}
                        </div>
                        <h1 className="text-6xl font-black text-text-main tracking-tighter leading-none italic uppercase">{product.name}</h1>
                        <p className="text-xl text-gray-400 font-bold italic leading-relaxed border-l-8 border-primary-leaf pl-6 py-2">
                            "{product.description || t(productDetailTranslations.premiumQuality)}"
                        </p>
                    </header>

                    {/* Price & Auction Section */}
                    <div className="bg-white p-10 rounded-[3.5rem] shadow-2xl border-b-[12px] border-sun-yellow relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                            <TrendingUp size={120} />
                        </div>
                        {product.isBiddable ? (
                            <BiddingComponent 
                                productId={product._id} 
                                initialBid={product.currentBid || product.price} 
                                highestBidder={product.highestBidder} 
                            />
                        ) : (
                            <div className="flex flex-col items-center justify-center py-6 relative z-10">
                                <p className="text-xs uppercase font-black text-gray-400 tracking-[0.4em] mb-2">{t(productDetailTranslations.purchasePrice)}</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-black text-primary-leaf italic">LKR</span>
                                    <span className="text-7xl font-black text-text-main tracking-tighter leading-none italic">{product.price}</span>
                                </div>
                                <p className="text-xl font-bold text-gray-400 mt-4 uppercase tracking-widest italic">Per {product.unit}</p>
                            </div>
                        )}
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-[2.5rem] flex items-center gap-5 shadow-xl border border-gray-50 group hover:-translate-y-2 transition-transform">
                            <div className="p-4 bg-primary-leaf/10 text-primary-leaf rounded-2xl group-hover:bg-primary-leaf group-hover:text-white transition-colors shadow-lg">
                                <Calendar size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{t(productDetailTranslations.expiryDate)}</p>
                                <p className="text-lg font-black text-text-main italic">{new Date(product.expiryDate).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-[2.5rem] flex items-center gap-5 shadow-xl border border-gray-50 group hover:-translate-y-2 transition-transform">
                            <div className="p-4 bg-primary-leaf/10 text-primary-leaf rounded-2xl group-hover:bg-primary-leaf group-hover:text-white transition-colors shadow-lg">
                                <ShoppingBag size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{t(productDetailTranslations.quantityLeft)}</p>
                                <p className="text-lg font-black text-text-main italic">{product.quantity} {product.unit}</p>
                            </div>
                        </div>
                    </div>

                    {/* Farmer Details */}
                    <article className="bg-earth-brown text-white p-10 rounded-[3.5rem] overflow-hidden relative group shadow-2xl">
                        <div className="relative z-10 flex items-center gap-8">
                            <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center text-primary-green shadow-2xl flex-shrink-0 group-hover:rotate-12 transition-transform">
                                <UserCheck size={48} />
                            </div>
                            <div className="flex-grow space-y-3">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-3xl font-black italic tracking-tighter">{product.farmer?.name || t(productDetailTranslations.verifiedFarmer)}</h3>
                                    <ShieldCheck className="text-sun-yellow animate-pulse" size={28} />
                                </div>
                                <p className="flex items-center gap-3 text-lg font-bold opacity-80 italic tracking-wide">
                                    <MapPin size={20} className="text-sun-yellow" /> {product.farmer?.location || 'Matale District, SL'}
                                </p>
                            </div>
                            <div className="hidden md:block flex-shrink-0">
                                <div className="p-6 bg-white/10 rounded-[2rem] border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
                                    <Phone size={36} className="text-sun-yellow" />
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-20 -right-20 opacity-5 group-hover:scale-110 transition-transform">
                            <UserCheck size={300} />
                        </div>
                    </article>

                    {/* Action Button for non-biddable */}
                    {!product.isBiddable && (
                        <div className="space-y-8 pt-4">
                            <div className="flex flex-col sm:flex-row items-center gap-6 bg-bg-light p-8 rounded-[3rem] border-2 border-dashed border-gray-200">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] italic text-center sm:text-left">{t(productDetailTranslations.orderQuantity)} ({product.unit}):</label>
                                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-inner">
                                    <button 
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-xl font-black text-2xl text-gray-400 hover:bg-primary-leaf hover:text-white transition-all shadow-sm"
                                    >-</button>
                                    <input 
                                        type="number" 
                                        min="1" 
                                        max={product.quantity} 
                                        className="w-24 bg-transparent border-0 text-center font-black text-3xl text-text-main outline-none"
                                        value={quantity}
                                        onChange={(e) => setQuantity(Math.min(product.quantity, Math.max(1, Number(e.target.value))))}
                                    />
                                    <button 
                                        onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                                        className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-xl font-black text-2xl text-gray-400 hover:bg-primary-leaf hover:text-white transition-all shadow-sm"
                                    >+</button>
                                </div>
                            </div>
                            <button 
                                onClick={handleBuyNow}
                                disabled={orderLoading || product.status === 'Sold Out'}
                                className="w-full btn-premium-lg h-24 text-2xl uppercase tracking-[0.3em] shadow-2xl relative overflow-hidden group/btn active:scale-95 transition-all shadow-primary-green/30 italic disabled:grayscale disabled:opacity-50"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                                <div className="relative z-10 flex items-center gap-4">
                                    {orderLoading ? <Loader2 className="animate-spin" size={32} /> : product.status === 'Sold Out' ? <XCircle size={32} /> : <ShoppingBag size={32} />}
                                    {orderLoading ? t(productDetailTranslations.processing) : product.status === 'Sold Out' ? 'SOLD OUT' : t(productDetailTranslations.placeOrderBtn)}
                                </div>
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {showCheckout && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 animate-fadeIn">
                    <div className="absolute inset-0 bg-text-main/60 backdrop-blur-xl" onClick={() => !orderLoading && setShowCheckout(false)}></div>
                    <div className="bg-white w-full max-w-2xl rounded-[4rem] shadow-3xl relative z-10 overflow-hidden animate-slideUp border-[12px] border-sun-yellow ring-1 ring-gray-100">
                        
                        {/* 1. Method Selection */}
                        {checkoutStep === 'METHOD' && (
                            <div className="p-12 space-y-10">
                                <div className="space-y-4 text-center">
                                    <h2 className="text-4xl font-black text-primary-green italic uppercase tracking-tighter">Finalize Your <span className="underline decoration-sun-yellow decoration-8 underline-offset-8">Order</span></h2>
                                    <p className="text-gray-400 font-black uppercase text-[10px] tracking-[0.4em] italic leading-relaxed">Securing national food supply starts with your trust.</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6 pb-6">
                                    <button 
                                        onClick={() => handleMethodSelection('Cash on Delivery')}
                                        className="p-8 rounded-[2.5rem] bg-gray-50 border-2 border-transparent hover:border-primary-leaf hover:bg-white transition-all text-left group shadow-lg"
                                    >
                                        <div className="p-4 bg-primary-leaf/10 text-primary-leaf rounded-2xl mb-6 w-fit group-hover:bg-primary-leaf group-hover:text-white transition-colors">
                                            <Tag size={32} />
                                        </div>
                                        <p className="text-lg font-black text-text-main italic leading-none">Cash on Delivery</p>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Arrives in 2-3 Days</p>
                                    </button>
                                    <button 
                                        onClick={() => handleMethodSelection('Bank Transfer')}
                                        className="p-8 rounded-[2.5rem] bg-gray-50 border-2 border-transparent hover:border-sun-yellow hover:bg-white transition-all text-left group shadow-lg"
                                    >
                                        <div className="p-4 bg-sun-yellow/10 text-sun-yellow rounded-2xl mb-6 w-fit group-hover:bg-sun-yellow group-hover:text-white transition-colors">
                                            <ShieldCheck size={32} />
                                        </div>
                                        <p className="text-lg font-black text-text-main italic leading-none">Bank Transfer</p>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2 italic">Secure Card Payment</p>
                                    </button>
                                </div>
                                <button onClick={() => setShowCheckout(false)} className="w-full text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] hover:text-red-500 transition-all italic">Discard Transaction</button>
                            </div>
                        )}

                        {/* 2. Address Form */}
                        {checkoutStep === 'ADDRESS' && (
                            <div className="p-12 space-y-10 animate-slideRight">
                                <div className="space-y-4">
                                    <h2 className="text-4xl font-black text-primary-green italic tracking-tighter uppercase leading-none">Shipping <span className="text-text-main">Details</span></h2>
                                    <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest italic">{t(productDetailTranslations.confirmAddress)}</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="group space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4">{t(productDetailTranslations.street)}</label>
                                        <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black focus:outline-none focus:border-primary-leaf transition-all shadow-inner italic" placeholder="Main Street, House No." value={shippingAddress.street} onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})} />
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="group space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{t(productDetailTranslations.city)}</label>
                                            <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black focus:outline-none focus:border-primary-leaf transition-all shadow-inner italic" placeholder="e.g. Matale" value={shippingAddress.city} onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} />
                                        </div>
                                        <div className="group space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{t(productDetailTranslations.district)}</label>
                                            <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black focus:outline-none focus:border-primary-leaf transition-all shadow-inner italic" placeholder="e.g. Matale District" value={shippingAddress.district} onChange={(e) => setShippingAddress({...shippingAddress, district: e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="group space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Phone Number</label>
                                            <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black focus:outline-none focus:border-primary-leaf transition-all shadow-inner italic" placeholder="07x xxxxxxx" value={shippingPhone} onChange={(e) => setShippingPhone(e.target.value)} />
                                        </div>
                                        <div className="group space-y-2 opacity-50">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Email (Profile)</label>
                                            <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black outline-none italic" value={user?.email} readOnly />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <button onClick={() => setCheckoutStep('METHOD')} className="flex-1 py-8 bg-gray-50 text-gray-400 rounded-3xl font-black uppercase text-xs tracking-[0.3em] hover:bg-gray-100 transition-all italic">Back</button>
                                    <button onClick={handlePlaceOrder} disabled={!shippingAddress.street || !shippingAddress.city || !shippingPhone || orderLoading} className="flex-[2] btn-premium-lg h-20 text-xl shadow-2xl shadow-primary-green/20">
                                        {orderLoading ? <Loader2 className="animate-spin" /> : 'Confirm Order'}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* 3. Card Selection (Simulation) */}
                        {checkoutStep === 'CARD' && (
                            <div className="p-12 space-y-10 animate-slideRight">
                                <div className="space-y-4">
                                    <h2 className="text-4xl font-black text-sun-yellow italic tracking-tighter uppercase leading-none">Credit <span className="text-text-main">Vault</span></h2>
                                    <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest italic leading-relaxed">Enter your card details for instant payment processing.</p>
                                </div>
                                <div className="space-y-6">
                                    <div className="group space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4">Card Number</label>
                                        <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black focus:outline-none focus:border-sun-yellow transition-all shadow-inner italic" placeholder="4242 4242 4242 4242" value={cardDetails.number} onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})} />
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="group space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4">Expiry MM/YY</label>
                                            <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black focus:outline-none focus:border-sun-yellow transition-all shadow-inner italic" placeholder="12/26" value={cardDetails.expiry} onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})} />
                                        </div>
                                        <div className="group space-y-2">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-4">CVC / CVV</label>
                                            <input type="text" className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] font-black focus:outline-none focus:border-sun-yellow transition-all shadow-inner italic" placeholder="123" value={cardDetails.cvc} onChange={(e) => setCardDetails({...cardDetails, cvc: e.target.value})} />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <button onClick={() => setCheckoutStep('METHOD')} className="flex-1 py-8 bg-gray-50 text-gray-400 rounded-3xl font-black uppercase text-xs tracking-[0.3em] hover:bg-gray-100 transition-all italic">Back</button>
                                    <button onClick={() => setCheckoutStep('ADDRESS')} disabled={!cardDetails.number || orderLoading} className="flex-[2] btn-primary bg-sun-yellow text-primary-green h-20 text-xl shadow-2xl shadow-sun-yellow/20">
                                        Proceed to Address
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* 4. Success State */}
                        {checkoutStep === 'SUCCESS' && (
                            <div className="p-12 space-y-12 text-center animate-fadeIn py-20">
                                <div className="relative inline-block">
                                    <div className="absolute inset-0 bg-primary-green/10 blur-3xl rounded-full"></div>
                                    <div className="w-32 h-32 bg-primary-green text-white rounded-[3rem] shadow-3xl shadow-primary-green/20 flex items-center justify-center relative z-10 animate-bounce">
                                        <CheckCircle size={64} />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h2 className="text-5xl font-black text-text-main italic tracking-tighter uppercase leading-tight">Order <span className="text-primary-green underline decoration-sun-yellow decoration-8">Successful!</span></h2>
                                    <p className="text-xl text-gray-400 font-bold max-w-sm mx-auto italic leading-relaxed uppercase tracking-[0.1em]">
                                        {paymentMethod === 'Bank Transfer' ? 'Your payment is confirmed. ' : 'Please keep the cash ready. '} 
                                        Your harvest will be delivered to your doorstep within 48-72 hours.
                                    </p>
                                </div>
                                <Link to="/buyer-dashboard" className="inline-flex btn-primary px-12 h-20 text-xl uppercase tracking-widest gap-4 italic shadow-2xl hover:scale-105 transition-all">
                                    Go to My Dashboard <ArrowRight size={28} />
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetail;
