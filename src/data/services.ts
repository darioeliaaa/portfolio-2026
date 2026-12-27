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
        en: { name: "Landing Page", description: "A single high-impact page, perfect for events, promotions or service launches.", features: ["Scrolling sections", "Contact form", "Clear calls to action"] },
        description:
            "Una singola pagina d'impatto, perfetta per eventi, promozioni o lancio di servizi.",
        features: ["Sezioni a scorrimento", "Modulo di contatto", "Call-to-action chiare"],
    },
    {
        name: "Sito Vetrina",
        en: { name: "Showcase Website", description: "Ideal for freelancers and small businesses that want to be found online.", features: ["Up to 5/6 pages", "Responsive design", "Basic SEO"] },
        description:
            "Ideale per liberi professionisti e piccole attività che vogliono farsi trovare online.",
        features: ["Fino a 5/6 pagine", "Design responsivo", "Ottimizzazione SEO base"],
        isPopular: true,
    },
    {
        name: "Sito Aziendale",
        en: { name: "Company Website", description: "A solid structure for SMEs and firms, with advanced features.", features: ["Up to 15 pages", "Multilingual support", "Newsletter/CRM integration"] },
        description:
            "Struttura solida per PMI e studi associati, con funzionalità avanzate.",
        features: ["Fino a 15 pagine", "Supporto multilingua", "Integrazione newsletter/CRM"],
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
        en: { name: "Web Apps / Portals", description: "Custom collaborative platforms, booking apps or tailored dashboards.", features: ["Private user area", "Custom backend logic", "Dedicated database"] },
        description:
            "Piattaforme collaborative su misura, app per prenotazioni o dashboard personalizzate.",
        features: ["Area riservata utenti", "Logiche di backend custom", "Database dedicato"],
    },
    {
        name: "App Mobile",
        en: { name: "Mobile App", description: "A custom native Android app, from the backend to publishing on the store.", features: ["Dedicated backend included", "Publishing on Google Play", "Push notifications"] },
        description:
            "App nativa Android su misura, dal backend fino alla pubblicazione sullo store.",
        features: ["Backend dedicato incluso", "Pubblicazione su Google Play", "Notifiche push"],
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
