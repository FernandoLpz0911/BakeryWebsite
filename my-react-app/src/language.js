import { createContext, useContext } from 'react';
import en from './text/en.js';
import es from './text/es.js';

export const TEXT = { en, es };

export const LanguageContext = createContext(null);

/** The page text in the chosen language, as { language, setLanguage, text }. */
export const useLanguage = () => useContext(LanguageContext);
