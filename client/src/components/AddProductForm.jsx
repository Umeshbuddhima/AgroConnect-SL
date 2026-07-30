import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Package, Tag, Layers, Info, Image as ImageIcon, CheckCircle, AlertCircle, ShoppingBasket, Scale, Coins, LayoutGrid, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { productFormTranslations, shopPageTranslations } from '../translations';

const AddProductForm = ({ initialData, onProductAdded }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        category: 'Vegetables',
        price: '',
        unit: 'kg',
        quantity: '',
        description: '',
        image: '',
        expiryDate: '',
        isBiddable: false
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                expiryDate: initialData.expiryDate ? new Date(initialData.expiryDate).toISOString().split('T')[0] : ''
            });
        }
    }, [initialData]);

    const categories = ['Vegetables', 'Fruits', 'Grains', 'Tuber crops', 'Spices'];

    const validate = () => {
        if (formData.name.trim().length < 3) {
            alert(t(productFormTranslations.validateName));
            return false;
        }
        if (parseFloat(formData.price) <= 0) {
            alert(t(productFormTranslations.validatePrice));
            return false;
        }
        if (parseInt(formData.quantity) <= 0) {
            alert(t(productFormTranslations.validateQuantity));
            return false;
        }
        if (formData.description.trim().length < 20) {
            alert(t(productFormTranslations.validateDesc));
            return false;
        }
        if (!formData.expiryDate) {
            alert(t(productFormTranslations.validateExpiry));
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validate()) return;

        try {
            if (initialData) {
                await API.put(`/products/${initialData._id}`, formData);
                alert(t(productFormTranslations.updateSuccess));
            } else {
                await API.post('/products', formData);
                alert(t(productFormTranslations.addSuccess));
            }
            onProductAdded();
        } catch (error) {
            alert(initialData ? 'යාවත්කාලීන කිරීම අසාර්ථක විය.' : 'එක් කිරීමට නොහැකි විය.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-12 rounded-[4rem] shadow-2xl border-l-[16px] border-primary-green space-y-12 animate-slideIn">
            <div className="flex items-center gap-6 border-b border-gray-100 pb-8">
                <div className="p-5 bg-primary-green text-white rounded-[2rem] shadow-2xl shadow-primary-green/20">
                    <ShoppingBasket size={48} />
                </div>
                <div>
                    <h2 className="text-4xl font-black text-primary-green uppercase italic tracking-tighter">
                        {initialData ? t(productFormTranslations.editTitle) : t(productFormTranslations.formTitle)}
                    </h2>
                    <p className="text-lg font-bold text-gray-400 italic mt-1">{t(productFormTranslations.formSubtitle)}</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                        <Tag size={14} className="text-primary-leaf" /> {t(productFormTranslations.productName)}
                    </label>
                    <input 
                        type="text" 
                        placeholder={t(productFormTranslations.namePlaceholder)}
                        className="w-full px-8 py-6 bg-bg-light border-2 border-transparent rounded-[2.5rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl transition-all shadow-inner italic"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                    />
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                        <LayoutGrid size={14} className="text-earth-brown" /> {t(productFormTranslations.category)}
                    </label>
                    <select 
                        className="w-full px-8 py-6 bg-bg-light border-2 border-transparent rounded-[2.5rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl transition-all shadow-inner italic appearance-none"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                        <option value="Vegetables">{t(shopPageTranslations.vegetables)}</option>
                        <option value="Fruits">{t(shopPageTranslations.fruits)}</option>
                        <option value="Grains">{t(shopPageTranslations.grains)}</option>
                        <option value="Tuber crops">{t(shopPageTranslations.tuberCrops)}</option>
                        <option value="Spices">{t(shopPageTranslations.spices)}</option>
                    </select>
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                        <Calendar size={14} className="text-primary-leaf" /> {t(productFormTranslations.expiryDate)}
                    </label>
                    <input 
                        type="date" 
                        className="w-full px-8 py-6 bg-bg-light border-2 border-transparent rounded-[2.5rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl transition-all shadow-inner italic"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                        required
                    />
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                        <Coins size={14} className="text-sun-yellow" /> {t(productFormTranslations.unitPrice)}
                    </label>
                    <div className="relative">
                        <input 
                            type="number" 
                            placeholder="0.00"
                            className="w-full pl-20 pr-8 py-6 bg-bg-light border-2 border-transparent rounded-[2.5rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl transition-all shadow-inner italic"
                            value={formData.price}
                            onChange={(e) => setFormData({...formData, price: e.target.value})}
                            required
                        />
                        <span className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-300 font-black text-sm uppercase">LKR</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                            <Scale size={14} className="text-primary-green" /> {t(productFormTranslations.quantity)}
                        </label>
                        <input 
                            type="number" 
                            className="w-full px-8 py-6 bg-bg-light border-2 border-transparent rounded-[2.5rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl transition-all shadow-inner italic"
                            value={formData.quantity}
                            onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                            required
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                            {t(productFormTranslations.unit)}
                        </label>
                        <select 
                            className="w-full px-8 py-6 bg-bg-light border-2 border-transparent rounded-[2.5rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl transition-all shadow-inner italic"
                            value={formData.unit}
                            onChange={(e) => setFormData({...formData, unit: e.target.value})}
                        >
                            <option value="kg">kg</option>
                            <option value="Bundle">Bundle</option>
                            <option value="Pcs">Pcs</option>
                            <option value="Litre">Litre</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                    <Info size={14} className="text-primary-leaf" /> {t(productFormTranslations.description)}
                </label>
                <textarea 
                    placeholder={t(productFormTranslations.descPlaceholder)}
                    className="w-full px-8 py-6 bg-bg-light border-2 border-transparent rounded-[3rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl min-h-[200px] transition-all shadow-inner italic"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    required
                />
            </div>

            <div className="space-y-4">
                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2 ml-4">
                    <ImageIcon size={14} className="text-earth-brown" /> {t(productFormTranslations.imageUrl)}
                </label>
                <input 
                    type="text" 
                    placeholder="https://..."
                    className="w-full px-8 py-6 bg-bg-light border-2 border-transparent rounded-[2.5rem] focus:ring-8 focus:ring-primary-leaf/10 focus:border-primary-leaf outline-none font-black text-xl transition-all shadow-inner italic"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                />
            </div>

            <div className="flex items-center gap-6 p-8 bg-bg-light rounded-[3rem] border-2 border-dashed border-gray-200 group hover:border-primary-leaf transition-colors cursor-pointer" onClick={() => setFormData({...formData, isBiddable: !formData.isBiddable})}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${formData.isBiddable ? 'bg-primary-green text-white shadow-2xl scale-110 rotate-3' : 'bg-white text-gray-300 shadow-inner'}`}>
                    <CheckCircle size={32} />
                </div>
                <div className="flex-1">
                    <p className="text-xl font-black text-text-main italic uppercase tracking-tighter">{t(productFormTranslations.enableBidding)}</p>
                    <p className="text-xs font-bold text-gray-400 italic">{t(productFormTranslations.biddingNote)}</p>
                </div>
            </div>

            <button type="submit" className="w-full btn-premium-lg h-24 text-2xl uppercase tracking-[0.4em] italic shadow-2xl hover:scale-105 transition-all shadow-primary-green/30">
                {initialData ? t(productFormTranslations.updateBtn) : t(productFormTranslations.submitBtn)}
            </button>
        </form>
    );
};

export default AddProductForm;
