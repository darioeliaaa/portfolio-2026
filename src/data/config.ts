/**
 * Single source of truth for identity, copy and links.
 *
 * ⚠️ Da compilare prima del deploy:
 *   - `email`  → lasciata vuota di proposito: appena la inserisci compare
 *                automaticamente nella sezione Contatti e nel footer.
 *   - `site`   → l'URL di produzione (serve per OG image, sitemap e canonical).
 */
const config = {
    title: "Dario Elia | Full-Stack Developer",
    role: "Junior Full-Stack Developer",
    /** Ruoli che ruotano sotto il nome nella hero. */
    roles: [
        "Junior Full-Stack Developer",
        "Studente di Informatica @ Unical",
        "Creative Frontend & Web 3D",
        "Java · Spring Boot · Angular",
        "Kotlin · App Android native",
    ],
    rolesEn: [
        "Junior Full-Stack Developer",
        "Computer Science student @ Unical",
        "Creative Frontend & Web 3D",
        "Java · Spring Boot · Angular",
        "Kotlin · Native Android apps",
    ],
    /** Frase breve sotto i ruoli, nella hero. */
    tagline:
        "Costruisco interfacce fuori dagli schemi e backend che reggono il peso. Dal primo pixel al deploy.",
    taglineEn: "I build interfaces that break the mould and backends that carry the weight. From the first pixel to deploy.",
    description: {
        long: "Ciao, sono Dario. Ho 23 anni e sono uno sviluppatore con il pallino per le interfacce fuori dagli schemi. Studio Informatica all'Università della Calabria (Unical) e costruisco applicazioni intere, dal database all'interfaccia: Java e Spring Boot per il backend, Angular e Next.js per il web, Kotlin per le app Android, fino alla sperimentazione con il web 3D. Mi piace trasformare concetti complessi in codice elegante ed esperienze digitali immersive.",
        longEn: "Hi, I'm Dario. I'm 23 and a developer with a soft spot for interfaces that break the mould. I study Computer Science at the University of Calabria (Unical) and build whole applications, from the database to the interface: Java and Spring Boot for the backend, Angular and Next.js for the web, Kotlin for Android apps, all the way to experiments with 3D on the web. I like turning complex ideas into elegant code and immersive digital experiences.",
        short:
            "Sviluppatore full-stack junior e studente di Informatica all'Unical. Java, Spring Boot, Angular e Kotlin: backend, web e app Android, con una passione per le interfacce creative.",
        /**
         * Quella che leggono Google (sotto il titolo nei risultati) e le anteprime
         * di WhatsApp, Telegram e LinkedIn. Sotto i 160 caratteri, così non viene tagliata.
         */
        meta: "Dario Elia, sviluppatore full-stack junior e studente di Informatica all'Unical: siti web, app Android e backend Java. Progetti, CV e contatti.",
    },
    keywords: [
        "Dario Elia",
        "portfolio",
        "sviluppatore full-stack junior",
        "full-stack developer",
        "junior developer",
        "sviluppatore web",
        "sviluppatore Java",
        "sviluppatore Android",
        "sviluppatore app",
        "siti web Calabria",
        "app mobile Calabria",
        "Unical",
        "Java",
        "Spring Boot",
        "Spring Security",
        "Keycloak",
        "microservizi",
        "Angular",
        "TypeScript",
        "Next.js",
        "Kotlin",
        "Jetpack Compose",
        "Android",
        "PostgreSQL",
        "Docker",
        "web 3D",
        "creative frontend",
    ],
    author: "Dario Elia",
    location: "Calabria, Italia",
    locationEn: "Calabria, Italy",
    /** Mostrato come badge "disponibile" nella hero. Metti a false quando sei pieno. */
    available: true,
    availabilityLabel: "Disponibile per nuovi progetti",
    availabilityLabelEn: "Available for new projects",
    /** ⚠️ Inserisci qui la tua email pubblica per attivarne la visualizzazione. */
    email: "",
    /**
     * Numero WhatsApp per chi ha un'attività, con prefisso e senza "+" né spazi
     * (es. "393331234567"). Vuoto = niente bottone.
     */
    whatsapp: "393274559191",
    /**
     * Link Calendly per una call conoscitiva telefonica. Vuoto = niente
     * bottone: mai un link morto pubblicato per errore.
     */
    calendly: "https://calendly.com/darioelia61/30min",
    /**
     * Dove arrivano i messaggi del form contatti (src/app/api/contact/route.ts,
     * sovrascrivibile con la variabile CONTACT_TO_EMAIL). È anche il contatto
     * del titolare nell'informativa /privacy, l'unica pagina che lo mostra:
     * home, contatti e CV mostrano solo `email` qui sopra.
     */
    contactEmail: "darioelia61@gmail.com",
    /**
     * Foto profilo per la sezione "Chi sono". Lascia vuoto per mostrare il
     * monogramma disegnato; metti una tua foto in /public/assets e indicala qui
     * (es. "/assets/dario.jpg") per sostituirlo.
     */
    avatar: "/assets/dario.jpg",
    /**
     * Dominio vero e proprio — quello che finisce, letteralmente, dentro le
     * anteprime social: è il testo che l'immagine OG stampa in basso, ed è il
     * valore di og:url/canonical/sitemap. Era rimasto sull'URL provvisorio di
     * Vercel da prima che darioelia.it fosse collegato: chiunque condivideva
     * il sito vedeva la card con scritto "dario-portfolio-phi.vercel.app"
     * invece del dominio vero.
     */
    site: "https://www.darioelia.it",

    /**
     * Il CV vero e proprio, quello che viene scaricato dalla pagina /cv.
     * È il PDF autentico messo in /public: la pagina /cv ne è la versione
     * web (stessi contenuti, leggibile e indicizzabile), ma il file che
     * finisce in mano a un recruiter è ESATTAMENTE questo.
     *
     * Per aggiornarlo: sostituisci public/Dario_Elia_CV.pdf con la nuova
     * versione (stesso nome, così il link non cambia mai) e allinea i
     * contenuti di src/app/cv/cv-data.ts.
     */
    cv: {
        href: "/Dario_Elia_CV.pdf",
        /** Nome con cui il file viene salvato sul computer di chi scarica. */
        filename: "Dario_Elia_CV_2026.pdf",
    },

    // for github stars button
    githubUsername: "darioeliaaa",
    githubRepo: "portfolio-2026",

    /**
     * L'immagine di anteprima social è GENERATA da src/app/opengraph-image.tsx
     * a partire da questi dati: non serve nessun PNG statico da tenere
     * aggiornato a mano.
     */
    get ogImg() {
        return this.site + "/opengraph-image";
    },
    social: {
        twitter: "",
        linkedin: "https://www.linkedin.com/in/darioeliaaa/",
        instagram: "https://www.instagram.com/darioeliaaa/",
        facebook: "",
        github: "https://github.com/darioeliaaa",
    },
};

/**
 * Se Google può indicizzare questa versione. Su Vercel solo la produzione
 * (darioelia.it); le anteprime dei branch no. In locale sì, per poterlo provare.
 */
const indexable = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

export { config, indexable };
