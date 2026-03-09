import translations, { Language } from '@/constants/translations';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type LanguageContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    isRTL: boolean;
};

const LanguageContext = createContext<LanguageContextType>({
    language: 'en',
    setLanguage: () => { },
    t: (key: string) => key,
    isRTL: false,
});

const LANG_KEY = 'app_language';

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguageState] = useState<Language>('en');

    useEffect(() => {
        const loadLang = async () => {
            try {
                const saved = await AsyncStorage.getItem(LANG_KEY);
                if (saved === 'en' || saved === 'ar' || saved === 'fr') {
                    setLanguageState(saved as Language);
                }
            } catch (e) {
                console.log('Error loading language:', e);
            }
        };
        loadLang();
    }, []);

    const setLanguage = async (lang: Language) => {
        try {
            setLanguageState(lang);
            await AsyncStorage.setItem(LANG_KEY, lang);
        } catch (e) {
            console.log('Error saving language:', e);
        }
    };

    const t = (key: string): string => {
        return translations[language]?.[key] || translations['en']?.[key] || key;
    };

    const isRTL = language === 'ar';

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
