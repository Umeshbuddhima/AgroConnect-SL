import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Default to 'English' or saved preference
    const [language, setLanguage] = useState(localStorage.getItem('agro_sl_lang') || 'en');

    useEffect(() => {
        localStorage.setItem('agro_sl_lang', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'si' : 'en'));
    };

    const t = (translations) => {
        return translations[language] || translations['en'];
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
