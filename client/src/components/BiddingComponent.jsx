import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { biddingTranslations } from '../translations';
import { Gavel, TrendingUp, User, AlertCircle, CheckCircle } from 'lucide-react';

const socket = io('http://localhost:5001');

const BiddingComponent = ({ productId, initialBid, highestBidder }) => {
    const [currentBid, setCurrentBid] = useState(initialBid);
    const [bidAmount, setBidAmount] = useState(initialBid + 50);
    const [highestBidderName, setHighestBidderName] = useState(highestBidder?.name || '');
    const [highestBidderId, setHighestBidderId] = useState(highestBidder?._id || '');
    const [status, setStatus] = useState(null); // 'success', 'error'
    const { user } = useAuth();
    const { t } = useLanguage();

    useEffect(() => {
        socket.emit('joinProduct', productId);

        socket.on('bidUpdated', (data) => {
            if (data.productId === productId) {
                setCurrentBid(data.newBid);
                setHighestBidderName(data.highestBidderName);
                setHighestBidderId(data.highestBidderId);
                if (bidAmount <= data.newBid) {
                    setBidAmount(data.newBid + 50);
                }
                setStatus({ type: 'success', message: t(biddingTranslations.bidSuccess) });
                setTimeout(() => setStatus(null), 3000);
            }
        });

        return () => {
            socket.off('bidUpdated');
        };
    }, [productId, bidAmount, t]);

    const handlePlaceBid = (e) => {
        e.preventDefault();
        
        if (!user) {
            setStatus({ type: 'error', message: t(biddingTranslations.loginToBidAlert) });
            return;
        }

        const minIncrement = 50;
        if (bidAmount < currentBid + minIncrement) {
            setStatus({ type: 'error', message: `${t(biddingTranslations.bidHigherError)} (Min +${minIncrement} LKR)` });
            return;
        }

        socket.emit('placeBid', {
            productId,
            bidAmount,
            userId: user._id,
            userName: user.name
        });
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Real-time Bid Display */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-gray-50/50 p-8 rounded-[2.5rem] border border-gray-100">
                <div className="text-center md:text-left space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2 justify-center md:justify-start italic mb-1">
                        <TrendingUp size={12} className="text-primary-green" /> {t(biddingTranslations.currentBid)}
                    </p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-primary-leaf italic">LKR</span>
                        <span className="text-6xl font-black text-text-main tracking-tighter leading-none italic">{currentBid.toLocaleString()}</span>
                    </div>
                </div>

                {highestBidderName && (
                    <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-3xl shadow-xl shadow-gray-100/50 border border-gray-50/50 animate-slideRight">
                        <div className="p-3 bg-sun-yellow/10 text-sun-yellow rounded-xl ring-4 ring-sun-yellow/5">
                            <User size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5 italic">{t(biddingTranslations.highestBidder)}</p>
                            <p className="text-lg font-black text-text-main italic leading-none">{highestBidderName}</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Bid Form */}
            <div className="space-y-6">
                {status && (
                    <div className={`p-5 rounded-3xl flex items-center gap-4 animate-shake shadow-xl ${
                        status.type === 'success' ? 'bg-green-50 text-green-700 border-l-8 border-green-500 shadow-green-500/10' : 'bg-red-50 text-red-700 border-l-8 border-red-500 shadow-red-500/10'
                    }`}>
                        <div className="p-2 bg-white rounded-xl shadow-sm shrink-0">
                            {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                        </div>
                        <p className="text-sm font-black italic uppercase tracking-wider">{status.message}</p>
                    </div>
                )}

                <form onSubmit={handlePlaceBid} className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow group">
                        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-gray-300 group-focus-within:text-primary-green transition-colors">
                            <span className="font-black italic text-lg pr-2 border-r border-gray-200">LKR</span>
                        </div>
                        <input 
                            type="number" 
                            value={bidAmount} 
                            onChange={(e) => setBidAmount(Number(e.target.value))}
                            min={currentBid + 1}
                            className="block w-full pl-20 pr-6 py-5 bg-white border-2 border-gray-100 rounded-[1.5rem] text-text-main font-black focus:outline-none focus:border-primary-leaf focus:ring-4 focus:ring-primary-leaf/5 transition-all text-2xl shadow-inner italic"
                            placeholder="Enter amount"
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={!user}
                        className="btn-primary h-20 px-10 text-xl uppercase tracking-[0.2em] shadow-2xl relative overflow-hidden group/btn disabled:grayscale disabled:opacity-50 transition-all italic bg-primary-green text-white"
                    >
                        <div className="relative z-10 flex items-center gap-3">
                            <Gavel size={24} />
                            {user ? t(biddingTranslations.placeBid) : t(biddingTranslations.loginToBid)}
                        </div>
                    </button>
                </form>
                
                {!user && (
                    <p className="flex items-center gap-2 text-xs font-black text-red-400 uppercase tracking-widest italic justify-center animate-pulse">
                        <AlertCircle size={14} /> {t(biddingTranslations.loginToBid)}
                    </p>
                )}

                {user && user._id === highestBidderId && currentBid > initialBid && (
                    <div className="pt-6 animate-bounce">
                        <button 
                            onClick={() => window.dispatchEvent(new CustomEvent('checkoutWithBid', { detail: { price: currentBid } }))}
                            className="w-full h-24 bg-primary-leaf text-white rounded-[2.5rem] font-black uppercase tracking-[0.3em] shadow-2xl hover:bg-primary-green transition-all shadow-primary-leaf/30 italic flex items-center justify-center gap-4 group"
                        >
                            <CheckCircle size={32} className="group-hover:rotate-12 transition-transform" />
                            Checkout (LKR {currentBid.toLocaleString()})
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BiddingComponent;
