import { useEffect, useState } from 'react';
import { LanguageContext, TEXT } from './language';

// The saved choice first, then the browser's language. Storage can be blocked.
function firstLanguage() {
  let saved;
  try {
    saved = localStorage.getItem('language');
  } catch {
    saved = null;
  }
  if (saved in TEXT) return saved;
  return navigator.language.startsWith('es') ? 'es' : 'en';
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(firstLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const choose = (next) => {
    setLanguage(next);
    try {
      localStorage.setItem('language', next);
    } catch {
      // It still changes for this visit.
    }
  };

  return (
    <LanguageContext value={{ language, setLanguage: choose, text: TEXT[language] }}>
      {children}
    </LanguageContext>
  );
}
