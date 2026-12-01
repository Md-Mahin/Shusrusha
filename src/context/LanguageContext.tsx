import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { BN_TRANSLATIONS, type AppLanguage } from "../utils/translations";

interface LanguageContextValue {
  lang: AppLanguage;
  isBn: boolean;
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
  t: (englishText: string, explicitBangla?: string) => string;
}

const STORAGE_KEY = "shusrusha_lang";

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

function getInitialLanguage(): AppLanguage {
  if (typeof window === "undefined") return "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "bn" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(getInitialLanguage);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Ignore storage errors
      }
    }
  }, [lang]);

  const setLang = (next: AppLanguage) => setLangState(next);
  const toggleLang = () =>
    setLangState((prev) => (prev === "en" ? "bn" : "en"));

  const t = (englishText: string, explicitBangla?: string): string => {
    if (lang === "en") return englishText;
    if (explicitBangla) return explicitBangla;
    return BN_TRANSLATIONS[englishText] ?? englishText;
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isBn: lang === "bn",
        setLang,
        toggleLang,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
