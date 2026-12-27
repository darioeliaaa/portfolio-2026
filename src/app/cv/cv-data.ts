/**
 * Contenuti del curriculum, in un posto solo: li usano la pagina /cv e il PDF
 * (public/Dario_Elia_CV.pdf), che si rigenera con `npm run cv`.
 * Versione di dicembre 2026.
 */

/** Pezzo di testo in linea: una stringa semplice oppure un link. */
export type Part = string | { label: string; href: string };

export type Bullet = {
    text: string;
    /** Etichetta in grassetto davanti al testo (es. "La mia parte:"). */
    label?: string;
};

export type Entry = {
    title: string;
    when: string;
    meta?: Part[];
    bullets?: Bullet[];
    tags?: string[];
};

export type Card = {
    title: string;
    titleLink?: { label: string; href: string };
    meta?: Part[];
    text: Part[];
    mine?: { label: string; text: string };
};

export const ROLE_LINE = "Sviluppatore full-stack junior · Java · Angular · Kotlin";

export const PROFILE =
    "Studente di Informatica all'Università della Calabria, laurea triennale prevista in primavera 2027. In un team di quattro ho sviluppato il servizio di autenticazione e l'API gateway di un sistema a microservizi Spring Boot, e parte della sua app Android. Come freelance ho messo online un e-commerce in Next.js e il sito di una pizzeria in Angular. Tesi in corso: un revisore di codice con agenti AI. Cerco un lavoro part-time come sviluppatore junior, a Rende/Cosenza o da remoto.";

export const EXPERIENCE_CV: Entry[] = [
    {
        title: "Sviluppatore full-stack freelance",
        when: "Apr 2026 – in corso",
        meta: [
            "Lavoro in proprio · ",
            { label: "apebeestore.com", href: "https://www.apebeestore.com" },
            " · ",
            { label: "ohimachepizza.it", href: "https://www.ohimachepizza.it" },
        ],
        bullets: [
            {
                text: "Progetto, sviluppo e metto online siti e negozi online per chi ha un'attività, dalla prima chiacchierata alla pubblicazione.",
            },
            {
                label: "ApeBee Store:",
                text: "e-commerce in Next.js e TypeScript, in italiano e inglese, che il cliente gestisce da un foglio Google. L'API ricontrolla ogni ordine con il catalogo, limita gli invii ripetuti e blocca i bot.",
            },
            {
                label: "Ohimà Che Pizza!:",
                text: "sito in Angular, solo frontend, con ricerca per ingrediente e pizze disegnate dal codice. L'idea iniziale, con un collega, era un backend Spring Boot condiviso tra più attività, ognuna con il proprio id: non è andata in porto.",
            },
        ],
        tags: ["Next.js", "React", "Angular", "TypeScript", "Google Sheets API", "Vercel"],
    },
    {
        title: "Assistente tecnico · Convention medica",
        when: "Giugno 2026",
        bullets: [
            {
                text: "Assistenza tecnica e gestione dell'infrastruttura informatica durante una convention di medici; trasferimento in tempo reale delle slide tra i relatori."
            }
        ]
    },
    {
        title: "Operaio parquettista · zona di Crotone",
        when: "Set 2022 – Mag 2023",
        bullets: [{ text: "Posa di parquet, tra il diploma e l'inizio dell'università." }],
    },
];

export const MAIN_PROJECTS: Entry[] = [
    {
        title: "Tripify · prenotazione viaggi a microservizi",
        when: "Apr – Set 2026",
        meta: [
            "Gruppo di 4, 128 commit miei su 343 · Enterprise Applications, Unical · ",
            { label: "repository del gruppo", href: "https://github.com/Matteoiazz/Enterprise-Project" }
        ],
        bullets: [
            {
                text: "Backend a microservizi Spring Boot (gateway, autenticazione, catalogo, prenotazioni, chat e notifiche, itinerari), ciascuno con il proprio database PostgreSQL; pattern Saga per i checkout falliti; stack Docker Compose esposto in HTTPS con Cloudflare Tunnel."
            },
            {
                text: "servizio di autenticazione e profilo (Keycloak, OAuth2/OIDC con login Google; documenti di viaggio e metodi di pagamento con dati mascherati), API gateway con rate limiting, tema di login personalizzato, sistema di recensioni con voti e risposte, gestione dei token e schermate di profilo e organizzatori dell'app Android. 137 dei 311 test del progetto sono miei.",
                label: "La mia parte:"
            }
        ],
        tags: [
            "Java",
            "Spring Boot",
            "Keycloak",
            "RabbitMQ",
            "Docker",
            "Kotlin",
            "Jetpack Compose",
            "PostgreSQL"
        ]
    },
    {
        title: "MoneyMind · budget e simulatore di trading",
        when: "Nov 2025 – Gen 2026",
        meta: [
            "Gruppo di 4, avviato da me: 469 commit miei su 740 · Unical · ",
            { label: "codice su GitHub", href: "https://github.com/darioeliaaa/PROG-WEB" }
        ],
        bullets: [
            {
                text: "Budget personale, wallet condivisi tra utenti e simulatore di compravendita di azioni, ETF e crypto con quotazioni reali (Finnhub)."
            },
            {
                text: "frontend Angular (dashboard, grafici Chart.js), acquisto e vendita simulati con prezzo medio di carico in un'unica transazione, vista portafoglio e cache delle notizie con refresh ogni 30 minuti per rispettare i limiti di NewsAPI.",
                label: "La mia parte:"
            }
        ],
        tags: [
            "Angular",
            "TypeScript",
            "Chart.js",
            "Spring Boot",
            "Spring Data JPA",
            "PostgreSQL"
        ]
    },
    {
        title: "Gotcha · revisore di codice con agenti AI",
        when: "Nov 2026 – in corso",
        meta: ["Tesi triennale, Unical · progetto individuale"],
        bullets: [
            {
                text: "Sistema di agenti AI che segnala un bug solo quando un test, eseguito davvero, lo dimostra. L'obiettivo è ridurre i falsi allarmi.",
            },
            {
                label: "A che punto è:",
                text: "tre agenti (Analista, Tester e Giudice) lavorano insieme da riga di comando, con i test eseguiti in una sandbox Docker senza rete. Il progetto completo prevede nove agenti, i commenti sulle pull request di GitHub e una dashboard.",
            },
        ],
        tags: ["Python", "CrewAI", "Docker", "pytest", "Ollama", "OpenRouter"],
    },
];

export const UNI_PROJECTS: Card[] = [
    {
        title: "Wave.ly · music player desktop",
        meta: ["Gruppo di 3 (654 commit miei su 1657) · Java, JavaFX, SQLite · 2024/25"],
        text: ["Applicazione desktop con libreria, playlist, coda di riproduzione e profili utente con password cifrate."],
        mine: {
            label: "La mia parte:",
            text: "home, profilo e impostazioni con equalizzatore a 10 bande, dal database all'interfaccia.",
        },
    },
    {
        title: "Bullone&Co · gestionale di magazzino",
        meta: ["Gruppo di 2 (355 commit miei su 360) · Java, JavaFX, SQLite · 2025"],
        text: [
            "Gestionale desktop per una ferramenta, con architettura a livelli e pattern Strategy, Factory e Composite.",
        ],
        mine: { label: "La mia parte:", text: "tutto lo sviluppo, dal database all'interfaccia." },
    },
];

export const CASE_NOTE = "Progetti miei, non incarichi commissionati: ognuno parte da un'idea di prodotto e da un'identità grafica diversa. Tutti online.";

export const CASE_STUDIES: Card[] = [
    {
        title: "Ottone · telai su misura",
        meta: [
            {
                label: "ottone-telai.vercel.app",
                href: "https://ottone-telai.vercel.app"
            },
            " · Angular, Three.js, SSR"
        ],
        text: [
            "E-commerce con configuratore 3D: una sola funzione di geometria disegna il telaio e ne calcola le quote. Vista esplosa, taglia consigliata calcolata in un Web Worker, carrello su IndexedDB e proforma PDF generata nel browser."
        ]
    },
    {
        title: "Sìdero · cantina in Cirò",
        meta: [
            {
                label: "sidero-cantina.vercel.app",
                href: "https://sidero-cantina.vercel.app"
            },
            " · Angular, SSR"
        ],
        text: [
            "Sito aziendale bilingue italiano e inglese con contenuti diversi per mercato, URL distinti per lingua con hreflang, 30 pagine prerenderizzate, sitemap e robots.txt generati dalla build."
        ]
    },
];

/** Gli altri case study, in una riga: ognuno è raccontato per intero sul sito. */
export const CASE_MORE: Part[] = [
    "Altri quattro siti in Angular con SSR: ",
    { label: "Piccantomane", href: "https://piccantemane.vercel.app" },
    " (e-commerce con bottiglia 3D e shader GLSL), ",
    { label: "TREDICI", href: "https://tredici-tattoo.vercel.app" },
    " (studio di tatuaggi), ",
    { label: "Una Notte di Stelle", href: "https://una-notte-di-stelle.vercel.app" },
    " (evento, animazioni su canvas) e ",
    { label: "Azienda Agricola", href: "https://sito-pelaggi.vercel.app" },
    " (SEO locale).",
];

export const PORTFOLIO_CARD: Card = {
    title: "darioelia.it · portfolio personale",
    titleLink: {
        label: "darioelia.it",
        href: "https://www.darioelia.it"
    },
    meta: ["Next.js, TypeScript, Three.js, GSAP"],
    text: [
        "Rifatto da zero a ottobre 2026: MacBook in 3D costruito in codice con Three.js, italiano e inglese, una pagina per ogni progetto e form contatti con validazione lato server. La prima versione partiva dal template open source di Naresh Khatri. Codice su ",
        {
            label: "github.com/darioeliaaa",
            href: "https://github.com/darioeliaaa"
        },
        "."
    ]
};

export const SKILL_GROUPS: { title: string; skills: string }[] = [
    { title: "Linguaggi", skills: "Java, TypeScript, JavaScript, Kotlin, Python, SQL, HTML, CSS. C e C++ (corsi universitari)" },
    {
        title: "Backend",
        skills: "Spring Boot, Spring Security, Spring Data JPA, JWT, OAuth2/OIDC con Keycloak, API REST, microservizi. Studiati nei progetti di gruppo: RabbitMQ, WebSocket",
    },
    { title: "Frontend", skills: "Angular (SSR, signal), React, Next.js, Tailwind CSS, Three.js, GSAP" },
    { title: "Agenti AI", skills: "CrewAI, modelli linguistici in locale (Ollama) e via API (OpenRouter)" },
    { title: "Mobile e desktop", skills: "Kotlin, Jetpack Compose, MVVM, JavaFX" },
    { title: "Database", skills: "PostgreSQL, SQLite" },
    { title: "Test", skills: "JUnit, pytest" },
    { title: "Strumenti e deploy", skills: "Git/GitHub, Docker e Compose, Maven, Vercel, Cloudflare Tunnel" },
];

export const EDUCATION_CV: { title: string; org: string; when: string }[] = [
    {
        title: "Laurea triennale in Informatica",
        org: "Università della Calabria (Unical), DEMACS",
        when: "Set 2023 – laurea prevista in primavera 2027",
    },
    {
        title: "Diploma di Conduzione del Mezzo Navale",
        org: "Istituto Tecnico Nautico \"M. Ciliberto\"",
        when: "2017 – 2022",
    },
    {
        title: "Basic Training per l'imbarco",
        org: "IMAT, 5 certificati",
        when: "2022",
    },
];

export const LANGUAGES: { name: string; level: string }[] = [
    { name: "Italiano", level: "Madrelingua" },
    { name: "Inglese", level: "B2 (autovalutazione)" },
];

export const AVAILABILITY = "Part-time, a Rende/Cosenza o da remoto. Patente B, automunito.";

export const GDPR = "Autorizzo il trattamento dei miei dati personali presenti nel curriculum vitae ai sensi del Decreto Legislativo 30 giugno 2003, n. 196 e del GDPR (Regolamento UE 2016/679).";
