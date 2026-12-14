// Le tue skill principali: una voce per ogni tasto della tastiera 3D.
// Gli identificativi (l'enum `SkillNames`), le categorie e l'ordine dei tasti
// stanno in `skill-keys.ts`; qui ci sono i testi e il colore di ciascun tasto.
import {
    SKILL_CATEGORIES,
    SKILL_KEYS,
    SkillNames,
    type SkillCategory,
} from "./skill-keys";

export { SkillNames };

export type Skill = {
    /** Posizione (da 1) sulla tastiera, nell'ordine di `SKILL_KEYS`. */
    id: number;
    /** Identificativo stabile del tasto: coincide col valore di `SkillNames`. */
    name: string;
    label: string;
    shortDescription: string;
    shortDescriptionEn: string;
    /** Colore del tasto: quello della sua categoria. */
    color: string;
    category: SkillCategory;
};

// Descrizioni brevi (compaiono al passaggio del mouse o al tocco su un tasto).
// Devono reggere a un colloquio: dove una tecnologia viene da un corso o da una
// parte del progetto scritta da altri, lo dicono.
const DESCRIZIONI: Record<SkillNames, string> = {
    // Linguaggi
    [SkillNames.JAVA]: "Il linguaggio dei miei progetti più grandi: microservizi e app desktop ☕",
    [SkillNames.TS]: "JavaScript con la rete di sicurezza: Angular, Next.js e quasi tutto il mio frontend 🛡️",
    [SkillNames.JS]: "La base del web: lo uso soprattutto attraverso TypeScript, ma sotto c'è sempre lui ⚡",
    [SkillNames.KOTLIN]: "Il linguaggio dell'app Android di Tripify: login, token e schermate di profilo 🤖",
    [SkillNames.SQL]: "Query e schemi per PostgreSQL e SQLite, dai corsi di basi di dati ai miei progetti 🗃️",
    [SkillNames.C]: "Studiato agli esami all'Unical: puntatori, memoria e come ragiona un computer ⚙️",
    [SkillNames.CPP]: "Dagli esami universitari: lo conosco da studente, non l'ho usato nei miei progetti 🧠",
    [SkillNames.PYTHON]: "Le basi dai corsi universitari, e ora la tesi: gli agenti di Gotcha sono in Python 🐍",

    // Backend
    [SkillNames.SPRING_BOOT]: "Il cuore dei miei backend: i microservizi di Tripify e il trading simulato di MoneyMind 🍃",
    [SkillNames.SPRING_SECURITY]: "In Tripify: il servizio di autenticazione valida i token JWT come resource server 🔐",
    [SkillNames.JWT]: "I token di accesso di Tripify: li verifica il backend e li rinnova l'app Android 🎟️",
    [SkillNames.OAUTH2]: "Il login di Tripify con Keycloak e Google, anche nell'app Android 🔑",
    [SkillNames.KEYCLOAK]: "Il server di identità di Tripify: il tema di login personalizzato l'ho fatto io 🎨",
    [SkillNames.REST]: "Le API dei miei backend Spring Boot, dal gateway di Tripify a MoneyMind 🔌",
    [SkillNames.MICROSERVICES]: "Tripify: sei servizi, un database ciascuno, un solo gateway davanti. Lavoro di squadra 🧩",
    [SkillNames.WEBSOCKET]: "La chat live di Tripify è opera di un compagno di team: io l'ho studiata da vicino 💬",
    [SkillNames.RABBITMQ]: "Le notifiche di Tripify viaggiano su RabbitMQ: parte di un compagno, io l'ho studiata 🐇",

    // Frontend
    [SkillNames.ANGULAR]: "Il framework dei miei siti: SSR, signal e componenti standalone, da Ohimà ai case study 🅰️",
    [SkillNames.REACT]: "La libreria sotto Next.js: ci è costruito questo portfolio, con componenti e hook ⚛️",
    [SkillNames.NEXTJS]: "Il framework di questo portfolio: App Router, metadata, SEO e rendering sul server 🚀",
    [SkillNames.TAILWIND]: "Le utility class con cui era stilizzato il mio portfolio precedente, tema chiaro e scuro compresi 🌪️",
    [SkillNames.THREEJS]: "Il 3D nel browser: il configuratore di Ottone e la bottiglia con shader di Piccantomane 🎲",
    [SkillNames.GSAP]: "Animazioni guidate dallo scroll: quelle che muovono le sezioni di questo portfolio 🎞️",

    // Mobile
    [SkillNames.COMPOSE]: "L'interfaccia dell'app Android di Tripify: profilo, documenti, pagamenti, organizzatori 📱",
    [SkillNames.MVVM]: "Come è organizzata l'app Android di Tripify: schermate, ViewModel e dati ben separati 🏗️",

    // Desktop
    [SkillNames.JAVAFX]: "Le app desktop di Wave.ly e Bullone&Co: schermate FXML, controller e temi in CSS 🖥️",
    [SkillNames.SWING]: "Il toolkit grafico storico di Java: lo conosco in teoria, le mie app usano JavaFX 🪟",

    // Database
    [SkillNames.POSTGRES]: "Il database relazionale di Tripify (uno per servizio) e di MoneyMind 🐘",
    [SkillNames.SQLITE]: "Il database leggero di Wave.ly e Bullone&Co: account, playlist e magazzino in un file 🪶",

    // Strumenti e deploy
    [SkillNames.GIT]: "Branch, merge e conflitti risolti nei miei progetti di gruppo da 3-4 persone 🌿",
    [SkillNames.GITHUB]: "Dove vivono i miei repository, le collaborazioni di gruppo e questo stesso portfolio 🐙",
    [SkillNames.DOCKER]: "Tripify gira con Docker Compose: ogni servizio nel suo container, tutto con un comando 🐳",
    [SkillNames.MAVEN]: "Gestisce build e dipendenze dei servizi Spring Boot di Tripify 📦",
    [SkillNames.VERCEL]: "Ci pubblico i miei siti Angular e Next.js, da Ohimà a questo portfolio ▲",
    [SkillNames.RENDER]: "Ci ho messo online il backend della prima versione di Ohimà (scritto da un collega) ☁️",
    [SkillNames.NEON]: "Il PostgreSQL serverless che ospitava i dati della prima versione di Ohimà ⚡",
    [SkillNames.CLOUDFLARE]: "Il tunnel che espone in HTTPS lo stack Docker di Tripify verso l'esterno 🚇",
};

const DESCRIPTIONS_EN: Record<SkillNames, string> = {
    [SkillNames.JAVA]: "The language of my biggest projects: microservices and desktop apps ☕",
    [SkillNames.TS]: "JavaScript with a safety net: Angular, Next.js and nearly all my frontend 🛡️",
    [SkillNames.JS]: "The base of the web: I mostly use it through TypeScript, but it's always underneath ⚡",
    [SkillNames.KOTLIN]: "The language of Tripify's Android app: sign-in, tokens and profile screens 🤖",
    [SkillNames.SQL]: "Queries and schemas for PostgreSQL and SQLite, from database courses to my projects 🗃️",
    [SkillNames.C]: "Studied for exams at Unical: pointers, memory and how a computer thinks ⚙️",
    [SkillNames.CPP]: "From university exams: I know it as a student, I haven't used it in my projects 🧠",
    [SkillNames.PYTHON]: "The basics from university courses, and now my thesis: Gotcha's agents are in Python 🐍",

    [SkillNames.SPRING_BOOT]: "The heart of my backends: Tripify's microservices and MoneyMind's trading simulator 🍃",
    [SkillNames.SPRING_SECURITY]: "In Tripify: the auth service validates JWTs as a resource server 🔐",
    [SkillNames.JWT]: "Tripify's access tokens: checked by the backend, refreshed by the Android app 🎟️",
    [SkillNames.OAUTH2]: "Tripify's sign-in with Keycloak and Google, in the Android app too 🔑",
    [SkillNames.KEYCLOAK]: "Tripify's identity server: I made the custom login theme 🎨",
    [SkillNames.REST]: "The APIs of my Spring Boot backends, from Tripify's gateway to MoneyMind 🔌",
    [SkillNames.MICROSERVICES]: "Tripify: six services, one database each, a single gateway in front. Team work 🧩",
    [SkillNames.WEBSOCKET]: "Tripify's live chat was built by a teammate: I studied it up close 💬",
    [SkillNames.RABBITMQ]: "Tripify's notifications travel over RabbitMQ: a teammate's part, I studied it 🐇",

    [SkillNames.ANGULAR]: "The framework of my websites: SSR, signals and standalone components, from Ohimà to the case studies 🅰️",
    [SkillNames.REACT]: "The library under Next.js: this portfolio is built on it, with components and hooks ⚛️",
    [SkillNames.NEXTJS]: "The framework of this portfolio: App Router, metadata, SEO and server rendering 🚀",
    [SkillNames.TAILWIND]: "The utility classes that styled my previous portfolio, light and dark themes included 🌪️",
    [SkillNames.THREEJS]: "3D in the browser: Ottone's configurator and Piccantomane's shader bottle 🎲",
    [SkillNames.GSAP]: "Scroll-driven animation: what moves the sections of this portfolio 🎞️",

    [SkillNames.COMPOSE]: "The UI of Tripify's Android app: profile, documents, payments, organisers 📱",
    [SkillNames.MVVM]: "How Tripify's Android app is organised: screens, ViewModels and data kept apart 🏗️",

    [SkillNames.JAVAFX]: "The desktop apps Wave.ly and Bullone&Co: FXML screens, controllers and CSS themes 🖥️",
    [SkillNames.SWING]: "Java's classic UI toolkit: I know it in theory, my apps use JavaFX 🪟",

    [SkillNames.POSTGRES]: "The relational database of Tripify (one per service) and MoneyMind 🐘",
    [SkillNames.SQLITE]: "The lightweight database of Wave.ly and Bullone&Co: accounts, playlists and stock in one file 🪶",

    [SkillNames.GIT]: "Branches, merges and conflicts solved in my 3-4 person team projects 🌿",
    [SkillNames.GITHUB]: "Where my repositories, team collaborations and this very portfolio live 🐙",
    [SkillNames.DOCKER]: "Tripify runs on Docker Compose: each service in its container, all with one command 🐳",
    [SkillNames.MAVEN]: "Handles builds and dependencies for Tripify's Spring Boot services 📦",
    [SkillNames.VERCEL]: "Where I publish my Angular and Next.js sites, from Ohimà to this portfolio ▲",
    [SkillNames.RENDER]: "Where I put the backend of Ohimà's first version online (written by a colleague) ☁️",
    [SkillNames.NEON]: "The serverless PostgreSQL that held the data of Ohimà's first version ⚡",
    [SkillNames.CLOUDFLARE]: "The tunnel that exposes Tripify's Docker stack over HTTPS 🚇",
};

/** Tutte le 37 tecnologie, nell'ordine di lettura della tastiera. */
export const SKILLS = Object.fromEntries(
    SKILL_KEYS.map((key, i): [SkillNames, Skill] => [
        key.id,
        {
            id: i + 1,
            name: key.id,
            label: key.label,
            shortDescription: DESCRIZIONI[key.id],
            shortDescriptionEn: DESCRIPTIONS_EN[key.id],
            color: SKILL_CATEGORIES[key.category].color,
            category: key.category,
        },
    ]),
) as Record<SkillNames, Skill>;

export type Experience = {
    id: number;
    startDate: string;
    endDate: string;
    title: string;
    company: string;
    description: string[];
    skills: SkillNames[];
    /** Distingue formazione ed esperienza lavorativa nella timeline. */
    kind: "education" | "work";
    /** Mostra il pallino "in corso" sulla timeline. */
    current?: boolean;
};

export const EXPERIENCE: Experience[] = [
    {
        id: 1,
        startDate: "Sep 2023",
        endDate: "In corso",
        title: "Laurea Triennale in Informatica",
        company: "Università della Calabria (Unical) - DEMACS",
        kind: "education",
        current: true,
        description: [
            "Percorso di studi fortemente orientato al problem-solving e alla progettazione di sistemi complessi.",
            "Solide basi teoriche in ingegneria del software, algoritmi, basi di dati, architetture di rete e intelligenza artificiale.",
            "Forte imprinting laboratoriale, affiancando la teoria matematica allo sviluppo pratico di codice.",
        ],
        skills: [
            SkillNames.JAVA,
            SkillNames.C,
            SkillNames.CPP,
            SkillNames.PYTHON,
            SkillNames.SQL,
            SkillNames.GIT,
            SkillNames.GITHUB,
        ],
    },
    {
        id: 4,
        startDate: "Apr 2026",
        endDate: "In corso",
        title: "Full-Stack Developer (Freelance)",
        company: "Lavoro in proprio",
        kind: "work",
        current: true,
        description: [
            "Progetto, sviluppo e metto online siti web, negozi online e piccoli gestionali per chi ha un'attività: dalla prima chiacchierata alla pubblicazione, con interfacce su misura e backend che reggono il lavoro di tutti i giorni.",
            "Per ogni cliente scelgo lo strumento giusto (Angular o Next.js davanti, Spring Boot o servizi già pronti dietro) e lascio pannelli o fogli semplici per aggiornare i contenuti senza toccare il codice. Tra i lavori consegnati: Ohimà Che Pizza! e ApeBee Store.",
        ],
        skills: [
            SkillNames.TS,
            SkillNames.ANGULAR,
            SkillNames.NEXTJS,
            SkillNames.SPRING_BOOT,
            SkillNames.VERCEL,
        ],
    },
    {
        id: 2,
        startDate: "Giu 2026",
        endDate: "Giu 2026",
        title: "Technical Assistant",
        company: "Medical Convention",
        kind: "work",
        description: [
            "Assistenza tecnica e gestione infrastruttura informatica durante convention di medici professionisti.",
            "Gestione dei trasferimenti live delle slide in tempo reale tramite TeamViewer.",
        ],
        skills: [],
    },
    {
        id: 3,
        startDate: "2017",
        endDate: "2022",
        title: "Diploma Conduzione del Mezzo Navale",
        company: "Istituto Tecnico Nautico 'Mario Ciliberto'",
        kind: "education",
        description: [
            "Studio approfondito di materie tecnico-scientifiche (matematica, fisica, navigazione elettronica).",
            "Forma mentis analitica basata su logica e precisione, sviluppata tramite la gestione di strumenti navali complessi sotto pressione.",
        ],
        skills: [],
    },
];

/** La timeline in inglese, per id. */
export const EXPERIENCE_EN: Record<number, Pick<Experience, "startDate" | "endDate" | "title" | "company" | "description">> = {
    1: {
        startDate: "Sep 2023",
        endDate: "Present",
        title: "Bachelor's degree in Computer Science",
        company: "University of Calabria (Unical) - DEMACS",
        description: [
            "A course built around problem-solving and designing complex systems.",
            "Solid theory in software engineering, algorithms, databases, network architecture and artificial intelligence.",
            "A strong lab focus, pairing mathematical theory with hands-on coding.",
        ],
    },
    4: {
        startDate: "Apr 2026",
        endDate: "Present",
        title: "Full-Stack Developer (Freelance)",
        company: "Self-employed",
        description: [
            "I design, build and launch websites, online shops and small management tools for businesses: from the first chat to going live, with tailored interfaces and backends that hold up to everyday work.",
            "For each client I pick the right tool (Angular or Next.js up front, Spring Boot or ready-made services behind) and leave simple panels or sheets to update content without touching code. Delivered work includes Ohimà Che Pizza! and ApeBee Store.",
        ],
    },
    2: {
        startDate: "Jun 2026",
        endDate: "Jun 2026",
        title: "Technical Assistant",
        company: "Medical Convention",
        description: [
            "Technical support and IT infrastructure management during conventions for medical professionals.",
            "Handled live slide transfers in real time via TeamViewer.",
        ],
    },
    3: {
        startDate: "2017",
        endDate: "2022",
        title: "Diploma in Ship Operation",
        company: "Nautical Technical Institute 'Mario Ciliberto'",
        description: [
            "In-depth study of technical and scientific subjects (maths, physics, electronic navigation).",
            "An analytical mindset based on logic and precision, built by handling complex ship instruments under pressure.",
        ],
    },
};

export const themeDisclaimers = {
    it: {
        light: [
            "Attenzione: la modalità chiara emette una quantità pericolosa di lumen!",
            "Cautela: modalità chiara attivata! Non provateci a casa.",
            "Solo i professionisti possono gestire tutta questa luce. Indossa gli occhiali da sole!",
            "Preparati! La modalità chiara sta per illuminare tutto più del tuo futuro.",
            "Passaggio alla modalità chiara... Sei sicuro che i tuoi occhi siano pronti?",
        ],
        dark: [
            "Modalità chiara? Pensavo fossi impazzito... ben tornato nel lato oscuro!",
            "Passaggio alla modalità scura... Com'era la vita dal lato luminoso?",
            "Modalità scura attivata! Grazie dal profondo del mio cuore, e anche dai miei occhi.",
            "Benvenuto di nuovo nell'ombra. Riposati la vista.",
            "Modalità scura ON! Finalmente qualcuno che apprezza la vera eleganza.",
        ],
    },
    en: {
        light: [
            "Warning: light mode emits a dangerous amount of lumens!",
            "Careful: light mode on! Don't try this at home.",
            "Only professionals can handle this much light. Grab your sunglasses!",
            "Brace yourself! Light mode is about to shine brighter than your future.",
            "Switching to light mode... are you sure your eyes are ready?",
        ],
        dark: [
            "Light mode? I thought you'd lost it... welcome back to the dark side!",
            "Switching to dark mode... how was life on the bright side?",
            "Dark mode on! Thank you from the bottom of my heart, and my eyes.",
            "Welcome back to the shadows. Rest your eyes.",
            "Dark mode ON! Finally, someone who appreciates real elegance.",
        ],
    },
};
