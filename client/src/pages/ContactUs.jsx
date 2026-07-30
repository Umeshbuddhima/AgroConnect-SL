import React from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contactTranslations } from '../translations';

const ContactInfoCard = ({ icon, title, items, colorClass }) => (
    <div className="flex items-start gap-6 group p-8 bg-white rounded-[2.5rem] border border-gray-50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
        <div className={`absolute -top-4 -right-4 w-32 h-32 opacity-5 rounded-full blur-2xl ${colorClass}`}></div>
        <div className={`p-5 rounded-2xl transition-all duration-500 group-hover:rotate-12 ${colorClass} text-white shadow-xl relative z-10`}>
            {icon}
        </div>
        <div className="space-y-3 relative z-10">
            <h3 className="font-black text-2xl text-text-main italic tracking-tighter">{title}</h3>
            <div className="space-y-1">
                {items.map((item, i) => (
                    <p key={i} className="text-lg text-gray-500 font-bold italic leading-relaxed">{item}</p>
                ))}
            </div>
        </div>
    </div>
);

const ContactUs = () => {
    const { t } = useLanguage();
    const [formData, setFormData] = React.useState({
        name: '',
        phone: '',
        email: '',
        subject: t(contactTranslations.option1),
        message: ''
    });
    const [status, setStatus] = React.useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic Validation
        if (formData.name.trim().length < 3) {
            alert(t(contactTranslations.fullNamePlaceholder));
            return;
        }
        if (formData.phone.trim().length < 10) {
            alert(t(contactTranslations.phonePlaceholder));
            return;
        }
        if (formData.message.trim().length < 10) {
             alert(t(contactTranslations.messagePlaceholder));
             return;
        }

        // Simulate API call
        setStatus('loading');
        setTimeout(() => {
            setStatus('success');
            alert(t(contactTranslations.sendSuccess));
            setFormData({
                name: '',
                phone: '',
                email: '',
                subject: t(contactTranslations.option1),
                message: ''
            });
            setStatus(null);
        }, 1500);
    };

    return (
        <div className="space-y-24 py-10 animate-fadeIn max-w-7xl mx-auto px-6">
            {/* Hero Header */}
            <header className="text-center space-y-8 max-w-4xl mx-auto relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-green/5 blur-3xl rounded-full"></div>
                <div className="inline-flex items-center gap-3 bg-bg-light px-8 py-3 rounded-full border border-gray-100 shadow-xl">
                    <MessageCircle className="text-primary-green animate-pulse" size={24} />
                    <span className="text-sm font-black uppercase tracking-[0.3em] text-primary-green italic">{t(contactTranslations.getInTouch)}</span>
                </div>
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-8xl font-black text-text-main tracking-tight uppercase italic leading-none">
                        Connect with <span className="text-primary-green underline decoration-sun-yellow decoration-8 underline-offset-8">Our Team</span>
                    </h1>
                    <p className="text-xl text-gray-400 font-black uppercase tracking-widest max-w-2xl mx-auto italic leading-relaxed">
                        {t(contactTranslations.contactSubtitle)}
                    </p>
                </div>
            </header>

            <div className="grid lg:grid-cols-12 gap-16 items-start">
                {/* Left Column: Contact Details */}
                <div className="lg:col-span-12 xl:col-span-5 grid md:grid-cols-1 gap-8">
                    <ContactInfoCard 
                        icon={<Phone size={32} />} 
                        title={t(contactTranslations.phoneNumber)} 
                        items={[
                            <>+94 71 250 4162 <span className="text-xs font-black text-primary-leaf uppercase tracking-widest ml-2 bg-primary-leaf/5 px-3 py-1 rounded-lg">Farmer Support</span></>,
                            <>+94 11 234 5678 <span className="text-xs font-black text-primary-leaf uppercase tracking-widest ml-2 bg-primary-leaf/5 px-3 py-1 rounded-lg">National Inquiries</span></>
                        ]}
                        colorClass="bg-primary-green"
                    />
                    <ContactInfoCard 
                        icon={<Mail size={32} />} 
                        title={t(contactTranslations.emailSupport)} 
                        items={["support@agrosl.lk", "admin@agrosl.lk"]}
                        colorClass="bg-sun-yellow"
                    />
                    <ContactInfoCard 
                        icon={<MapPin size={32} />} 
                        title={t(contactTranslations.mainOffice)} 
                        items={[t(contactTranslations.address)]}
                        colorClass="bg-earth-brown"
                    />
                    <ContactInfoCard 
                        icon={<Clock size={32} />} 
                        title={t(contactTranslations.workingHours)} 
                        items={[t(contactTranslations.weekdays), t(contactTranslations.saturdays)]}
                        colorClass="bg-primary-leaf"
                    />

                    {/* Trust Banner */}
                    <div className="bg-gradient-agro rounded-[3rem] p-12 text-white space-y-8 shadow-2xl relative overflow-hidden group">
                        <div className="relative z-10 space-y-4">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="text-sun-yellow" size={28} />
                                <h4 className="text-2xl font-black italic tracking-tighter">100% Secure Support</h4>
                            </div>
                            <p className="text-lg font-bold italic opacity-80 leading-relaxed uppercase tracking-widest">
                                Your data and privacy are our top priority. All communications are encrypted.
                            </p>
                        </div>
                        <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:scale-110 transition-transform">
                            <Zap size={200} />
                        </div>
                    </div>
                </div>

                {/* Right Column: Contact Form */}
                <div className="lg:col-span-12 xl:col-span-7">
                    <div className="bg-white p-12 rounded-[4rem] shadow-3xl border border-gray-50 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.02] group-hover:scale-110 transition-transform">
                            <Send size={200} />
                        </div>
                        
                        <form className="space-y-10 relative z-10" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <h2 className="text-4xl font-black text-text-main italic tracking-tighter uppercase leading-none">{t(contactTranslations.sendMessage)}</h2>
                                <div className="w-20 h-2 bg-sun-yellow rounded-full"></div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="group space-y-3">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-2">{t(contactTranslations.fullName)}</label>
                                    <input 
                                        type="text" 
                                        className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-primary-leaf focus:outline-none transition-all font-black text-text-main text-lg shadow-inner" 
                                        placeholder={t(contactTranslations.fullNamePlaceholder)} 
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        required 
                                    />
                                </div>
                                <div className="group space-y-3">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-2">{t(contactTranslations.phoneNumber)}</label>
                                    <input 
                                        type="tel" 
                                        className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-primary-leaf focus:outline-none transition-all font-black text-text-main text-lg shadow-inner" 
                                        placeholder={t(contactTranslations.phonePlaceholder)} 
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        required 
                                    />
                                </div>
                            </div>

                            <div className="group space-y-3">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-2">{t(contactTranslations.emailAddress)}</label>
                                <input 
                                    type="email" 
                                    className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-primary-leaf focus:outline-none transition-all font-black text-text-main text-lg shadow-inner" 
                                    placeholder="info@agro.sl" 
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>

                            <div className="group space-y-3">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-2">{t(contactTranslations.helpDropdown)}</label>
                                <select 
                                    className="w-full p-6 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-primary-leaf focus:outline-none transition-all font-black text-text-main text-lg shadow-inner appearance-none cursor-pointer"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                >
                                    <option>{t(contactTranslations.option1)}</option>
                                    <option>{t(contactTranslations.option2)}</option>
                                    <option>{t(contactTranslations.option3)}</option>
                                    <option>{t(contactTranslations.option4)}</option>
                                    <option>{t(contactTranslations.option5)}</option>
                                </select>
                            </div>

                            <div className="group space-y-3">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] ml-2">{t(contactTranslations.messageDetails)}</label>
                                <textarea 
                                    rows="5" 
                                    className="w-full p-8 bg-gray-50 border-2 border-transparent rounded-[3rem] focus:bg-white focus:border-primary-leaf focus:outline-none transition-all font-bold text-gray-500 text-lg shadow-inner italic leading-relaxed" 
                                    placeholder={t(contactTranslations.messagePlaceholder)} 
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="w-full h-24 btn-primary bg-primary-green text-white text-2xl uppercase tracking-[0.3em] gap-6 italic shadow-2xl hover:scale-[1.02] transition-all relative overflow-hidden group/btn">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                                <Send size={28} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                                {status === 'loading' ? 'Sending...' : t(contactTranslations.btnSend)}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
