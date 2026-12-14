"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/**
 * Italiano e inglese. La lingua scelta resta in localStorage ("lingua") e lo script
 * di avvio in layout.tsx la mette su <html data-lang> prima del primo disegno.
 * Se è inglese la pagina resta nascosta finché React non ha cambiato i testi
 * (vedi html[data-lang="en"]:not(.lang-ready) in base.css), così non si vede
 * l'italiano per un attimo.
 */
export type Lang = "it" | "en";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "it", setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = useState<Lang>("it");

    useEffect(() => {
        const d = document.documentElement;
        if (d.getAttribute("data-lang") === "en") setLangState("en");
        // al frame dopo i testi sono già quelli giusti
        requestAnimationFrame(() => d.classList.add("lang-ready"));
    }, []);

    useEffect(() => {
        const d = document.documentElement;
        d.lang = lang;
        d.setAttribute("data-lang", lang);
    }, [lang]);

    const setLang = useCallback((l: Lang) => {
        setLangState(l);
        try {
            localStorage.setItem("lingua", l);
        } catch {}
    }, []);

    return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** `t("Ciao", "Hi")`: il testo nella lingua scelta, scritto accanto all'altro. */
export function useT() {
    const { lang } = useLang();
    return useCallback(<T,>(it: T, en: T): T => (lang === "en" ? en : it), [lang]);
}
