/**
 * I servizi che offro, in un solo posto: li usano la sezione Servizi e il modulo
 * di contatto, che si precompila con il servizio scelto.
 *
 * Niente prezzi qui, nemmeno come promemoria: questo file finisce nel JavaScript
 * scaricato dal browser, quindi una cifra non mostrata si leggerebbe comunque.
 */
export type Service = {
    name: string;
    description: string;
    features: string[];
    /** Le stesse voci in inglese (il nome italiano resta la chiave usata dal form). */
    en: { name: string; description: string; features: string[] };
    isPopular?: boolean;
};

export const services: Service[] = [
    {
        name: "Landing Page",
        en: { name: "Landing Page", description: "A single high-impact page, perfect for events, promotions or service launches.", features: ["Scrolling sections", "Contact form", "Clear buttons to call or write to you"] },
        description:
            "Una singola pagina d'impatto, perfetta per eventi, promozioni o lancio di servizi.",
        features: ["Sezioni a scorrimento", "Modulo di contatto", "Pulsanti chiari per chiamarti o scriverti"],
    },
    {
        name: "Sito Vetrina",
        en: { name: "Showcase Website", description: "Ideal for freelancers and small businesses that want to be found online.", features: ["Up to 5/6 pages", "Looks right on phones", "Ready to be found on Google"] },
        description:
            "Ideale per liberi professionisti e piccole attività che vogliono farsi trovare online.",
        features: ["Fino a 5/6 pagine", "Perfetto anche da telefono", "Pronto per farsi trovare su Google"],
        isPopular: true,
    },
    {
        name: "Sito Aziendale",
        en: { name: "Company Website", description: "A solid structure for SMEs and firms, with advanced features.", features: ["Up to 15 pages", "More than one language", "Newsletter and customer contacts"] },
        description:
            "Struttura solida per PMI e studi associati, con funzionalità avanzate.",
        features: ["Fino a 15 pagine", "Più lingue", "Newsletter e contatti dei clienti"],
    },
    {
        name: "E-Commerce Base",
        en: { name: "Basic E-commerce", description: "For those starting to sell online with an essential catalogue and secure payments.", features: ["Up to ~50 products", "Cart and payments", "Order management panel"] },
        description:
            "Per chi inizia a vendere online con un catalogo essenziale e pagamenti sicuri.",
        features: ["Fino a ~50 prodotti", "Carrello e pagamenti", "Pannello gestione ordini"],
    },
    {
        name: "E-Commerce Avanzato",
        en: { name: "Advanced E-commerce", description: "A complete solution for established shops or businesses with complex catalogues.", features: ["Complex product variants", "Advanced search filters", "Invoicing integration"] },
        description:
            "Soluzione completa per negozi affermati o attività con cataloghi complessi.",
        features: [
            "Gestione varianti complesse",
            "Filtri di ricerca avanzati",
            "Integrazione fatturazione",
        ],
    },
    {
        name: "Web App / Portali",
        en: { name: "Web Apps / Portals", description: "Bookings, customer areas or management tools built around your work.", features: ["Private user area", "Features made for how you work", "Data stored safely"] },
        description:
            "Prenotazioni, aree clienti o gestionali costruiti intorno al tuo lavoro.",
        features: ["Area riservata utenti", "Funzioni su misura per come lavori", "Dati conservati al sicuro"],
    },
    {
        name: "App Mobile",
        en: { name: "Mobile App", description: "A custom Android app, from the first sketch to publishing on the store.", features: ["Everything behind the scenes included", "Publishing on Google Play", "Push notifications"] },
        description:
            "App Android su misura, dal primo disegno alla pubblicazione sullo store.",
        features: ["Tutto quello che sta dietro, incluso", "Pubblicazione su Google Play", "Notifiche push"],
    },
];

/**
 * A quale voce del menu "Di cosa hai bisogno?" del form corrisponde un servizio.
 * Le voci del form sono volutamente meno dei servizi: a dire quale serve di
 * preciso ci pensa il messaggio precompilato, che lo nomina per intero.
 */
export function subjectForService(name: string): string {
    switch (name) {
        case "Landing Page":
        case "Sito Vetrina":
        case "Sito Aziendale":
            return "Sito vetrina / Landing page";
        case "E-Commerce Base":
        case "E-Commerce Avanzato":
            return "E-commerce";
        case "Web App / Portali":
            return "Web app / Portale su misura";
        case "App Mobile":
            return "App mobile";
        default:
            return "Altro";
    }
}

export function serviceByName(name: string): Service | undefined {
    return services.find((s) => s.name === name);
}
