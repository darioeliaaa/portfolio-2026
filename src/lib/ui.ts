"use client";

export type Theme = "light" | "dark";

export const getTheme = (): Theme =>
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

/** Colore del fondo nei due temi: deve combaciare con --bg in base.css. */
const THEME_BG: Record<Theme, string> = { light: "#f1f1f1", dark: "#0e0e0e" };

/**
 * Le barre del browser sul telefono (ora e batteria in alto, indirizzo in basso) prendono
 * il colore dai meta "theme-color", che di serie seguono il tema del telefono e non quello
 * scelto sul sito. Qui li allineiamo al tema del sito.
 */
export function syncThemeColor(theme: Theme = getTheme()) {
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
        m.content = THEME_BG[theme];
    });
}

/** Cambia tema, lo ricorda e avvisa chi disegna (la scena 3D legge i colori dal tema). */
export function setTheme(theme: Theme) {
    document.documentElement.setAttribute("data-theme", theme);
    syncThemeColor(theme);
    try {
        localStorage.setItem("tema", theme);
    } catch {}
    window.dispatchEvent(new CustomEvent<Theme>("tema", { detail: theme }));
}

export type ToastMessage = { title: string; description?: string };

/** Mostra un messaggio breve in basso a destra. */
export function toast(message: ToastMessage) {
    window.dispatchEvent(new CustomEvent<ToastMessage>("toast", { detail: message }));
}

/** Precompila il modulo contatti (usato dai bottoni in Servizi). */
export function prefillContact(serviceName: string) {
    window.dispatchEvent(new CustomEvent<string>("preventivo", { detail: serviceName }));
}
