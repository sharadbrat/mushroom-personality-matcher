import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { GROUP_RU, TRAIT_RU, UI_TEXT, type Lang } from './i18n';

const STORAGE_KEY = 'shroomarium-lang';

function loadLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    /* storage unavailable: use English */
  }
  return 'en';
}

interface LanguageValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof UI_TEXT)[Lang];
  traitLabel: (trait: string) => string;
  groupLabel: (label: string) => string;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* the choice just won't persist */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang,
      t: UI_TEXT[lang],
      traitLabel: (trait) => (lang === 'ru' ? TRAIT_RU[trait] ?? trait : trait),
      groupLabel: (label) => (lang === 'ru' ? GROUP_RU[label] ?? label : label),
    }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
