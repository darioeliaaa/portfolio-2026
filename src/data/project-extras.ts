/**
 * Il di più delle pagine progetto, in italiano e in inglese: la scheda (anno, squadra,
 * la mia parte), i numeri chiave, lo schema di come è fatto e qualche pezzo di codice.
 *
 * Il codice è copiato dai repository veri, senza ritocchi se non i tagli segnati con "…".
 * Prima di aggiungerne altro: solo file scritti da me, mai segreti o chiavi.
 */

export type Bi = { it: string; en: string };

export type ArchNode = { name: string; note?: Bi; mine?: boolean };
export type ArchLayer = { label: Bi; nodes: ArchNode[] };

export type CodeSample = { title: Bi; intro: Bi; file: string; lang: string; code: string };

export type ProjectExtras = {
    year?: Bi;
    team?: Bi;
    mine?: Bi;
    stats?: { value: string; label: Bi }[];
    arch?: { intro: Bi; layers: ArchLayer[] };
    code?: CodeSample[];
};

import * as CODE from "./project-code";

const TRIPIFY_ROLES = `public class JwtRoleConverter implements Converter<Jwt, Collection<GrantedAuthority>> {

    @Override
    public Collection<GrantedAuthority> convert(Jwt jwt) {
        Map<String, Object> realmAccess = jwt.getClaimAsMap("realm_access");
        if (realmAccess == null || !(realmAccess.get("roles") instanceof List<?> roles)) {
            return List.of();
        }
        return roles.stream()
                .map(role -> (GrantedAuthority) new SimpleGrantedAuthority(role.toString()))
                .collect(Collectors.toList());
    }
}`;

const TRIPIFY_REFRESH = `class AuthInterceptor(private val tokenManager: TokenManager) : Interceptor {

    override fun intercept(chain: Interceptor.Chain): Response {
        val token = runBlocking { tokenManager.tokenFlow.first() }

        val requestBuilder = chain.request().newBuilder()
        if (!token.isNullOrEmpty()) {
            requestBuilder.addHeader("Authorization", "Bearer $token")
        }

        val response = chain.proceed(requestBuilder.build())

        if (response.code == 401) {
            when (val result = runBlocking { tokenManager.refreshAccessToken(token) }) {
                is TokenManager.RefreshResult.Success -> {
                    response.close()
                    return chain.proceed(
                        chain.request().newBuilder()
                            .header("Authorization", "Bearer \${result.accessToken}")
                            .build()
                    )
                }
                TokenManager.RefreshResult.InvalidGrant -> {
                    if (!token.isNullOrEmpty()) {
                        runBlocking { tokenManager.clearTokens() }
                        response.close()
                        return chain.proceed(
                            chain.request().newBuilder().removeHeader("Authorization").build()
                        )
                    }
                }
                TokenManager.RefreshResult.TransientError -> {
                }
            }
        }

        return response
    }
}`;

const APEBEE_PHOTO = `export const FOTO_MAX_LATO = 1600;
// limite dei dati mandati al server (base64 della foto JPG): circa 1,5 MB di foto
export const FOTO_MAX_DATI = 2_000_000;
// sopra questa dimensione il file non lo apro nemmeno (il telefono potrebbe bloccarsi)
const FILE_MAX = 40 * 1024 * 1024;

export async function preparaFoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/") || file.size > FILE_MAX) throw new Error("formato");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const lato = Math.max(img.naturalWidth, img.naturalHeight);
    if (!lato) throw new Error("formato");
    const scala = Math.min(1, FOTO_MAX_LATO / lato);
    const w = Math.max(1, Math.round(img.naturalWidth * scala));
    const h = Math.max(1, Math.round(img.naturalHeight * scala));
    const tela = document.createElement("canvas");
    tela.width = w;
    tela.height = h;
    const ctx = tela.getContext("2d");
    if (!ctx) throw new Error("formato");
    // sfondo bianco: un PNG trasparente in JPG verrebbe nero
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    for (const qualita of [0.82, 0.7, 0.55]) {
      const dati = tela.toDataURL("image/jpeg", qualita);
      if (dati.startsWith("data:image/jpeg;base64,") && dati.length <= FOTO_MAX_DATI) return dati;
    }
    throw new Error("grande");
  } finally {
    URL.revokeObjectURL(url);
  }
}`;

export const PROJECT_EXTRAS: Record<string, ProjectExtras> = {
    gotcha: {
        year: { it: "2026, in corso", en: "2026, in progress" },
        team: { it: "Da solo · tesi triennale, Unical", en: "Solo · bachelor's thesis, Unical" },
        mine: { it: "Tutto: agenti, sandbox, backend e dashboard", en: "All of it: agents, sandbox, backend and dashboard" },
        stats: [
            { value: "9", label: { it: "agenti AI", en: "AI agents" } },
            { value: "1", label: { it: "test che fallisce per ogni bug segnalato", en: "failing test behind every reported bug" } },
            { value: "0", label: { it: "accessi alla rete dalla sandbox", en: "network access from the sandbox" } },
            { value: "0 €", label: { it: "di costi: piani gratuiti e modelli locali", en: "running cost: free tiers and local models" } },
        ],
        arch: {
            intro: {
                it: "Un solo motore di revisione, usato in due modi: da una GitHub Action a ogni pull request e a mano dalla dashboard. Il codice da provare gira sempre in un container senza rete.",
                en: "One review engine, used two ways: by a GitHub Action on every pull request and by hand from the dashboard. The code under test always runs in a container with no network.",
            },
            layers: [
                {
                    label: { it: "Avvio", en: "Trigger" },
                    nodes: [
                        { name: "GitHub Action", note: { it: "a ogni pull request", en: "on every pull request" } },
                        { name: "Dashboard React", note: { it: "avvio a mano, storico, statistiche", en: "manual runs, history, stats" } },
                    ],
                },
                {
                    label: { it: "Motore", en: "Engine" },
                    nodes: [
                        { name: "Flow CrewAI", note: { it: "router tra i rami, limiti fissi", en: "branch router, hard limits" } },
                        { name: "Coordinatore", note: { it: "piano della revisione", en: "review plan" } },
                        { name: "Analista + specialisti", note: { it: "sospetti", en: "suspects" } },
                        { name: "Tester", note: { it: "un test per sospetto", en: "one test per suspect" } },
                        { name: "Giudice", note: { it: "dimostrato o scartato", en: "proven or dropped" } },
                        { name: "Redattore", note: { it: "commenti sulla PR", en: "PR comments" } },
                    ],
                },
                {
                    label: { it: "Esecuzione", en: "Execution" },
                    nodes: [
                        { name: "Sandbox Docker", note: { it: "senza rete, limiti di tempo e memoria", en: "no network, time and memory limits" } },
                        { name: "pytest · Bandit · Ruff" },
                    ],
                },
                {
                    label: { it: "Modelli e dati", en: "Models and data" },
                    nodes: [
                        { name: "OpenRouter · Groq · Gemini · Mistral", note: { it: "un modello per agente", en: "one model per agent" } },
                        { name: "Ollama", note: { it: "in locale, per sviluppare", en: "local, for development" } },
                        { name: "FastAPI + SQLite", note: { it: "registro delle decisioni", en: "decision log" } },
                    ],
                },
            ],
        },
    },

    apebee: {
        year: { it: "2026", en: "2026" },
        team: { it: "Da solo, per un cliente", en: "Solo, for a client" },
        mine: { it: "Tutto: sito, collegamento al foglio, script degli ordini", en: "All of it: site, spreadsheet link, order scripts" },
        stats: [
            { value: "1", label: { it: "foglio Google per gestire tutto il negozio", en: "Google Sheet runs the whole shop" } },
            { value: "5′", label: { it: "e le pagine si aggiornano dal foglio", en: "until pages refresh from the sheet" } },
            { value: "2", label: { it: "lingue, con indirizzi tradotti", en: "languages, with translated URLs" } },
            { value: "1600 px", label: { it: "lato massimo delle foto, ridotte nel browser", en: "max photo side, resized in the browser" } },
        ],
        arch: {
            intro: {
                it: "Il cliente lavora solo sul foglio Google. Il sito lo legge in sola lettura; ordini e recensioni fanno il giro inverso passando da un'API che controlla i dati.",
                en: "The client only works in the Google Sheet. The site reads it read-only; orders and reviews go the other way through an API that validates the data.",
            },
            layers: [
                {
                    label: { it: "Sito", en: "Site" },
                    nodes: [
                        { name: "Next.js su Vercel", note: { it: "pagine generate, aggiornate ogni 5 minuti", en: "prebuilt pages, refreshed every 5 minutes" } },
                        { name: "Carrello e ordine", note: { it: "Italia, Europa, mondo, a mano", en: "Italy, Europe, worldwide, in person" } },
                    ],
                },
                {
                    label: { it: "Controllo", en: "Checks" },
                    nodes: [{ name: "API del sito", note: { it: "valida i dati, blocca i bot", en: "validates data, blocks bots" } }],
                },
                {
                    label: { it: "Google", en: "Google" },
                    nodes: [
                        { name: "Google Sheets", note: { it: "catalogo, prezzi, preordini, banner", en: "catalogue, prices, pre-orders, banners" } },
                        { name: "Apps Script", note: { it: "scrive gli ordini e manda le email", en: "writes orders, sends emails" } },
                        { name: "Google Drive", note: { it: "foto delle recensioni", en: "review photos" } },
                    ],
                },
            ],
        },
        code: [
            {
                title: { it: "Una foto da 10 MB che diventa leggera", en: "A 10 MB photo made light" },
                intro: {
                    it: "Le recensioni hanno una foto. Prima di mandarla la rimpicciolisco nel browser: lato lungo 1600 px, in JPG, abbassando la qualità finché i dati non stanno sotto il limite. Lo sfondo bianco evita che un PNG trasparente diventi nero.",
                    en: "Reviews come with a photo. Before sending it I shrink it in the browser: 1600 px on the long side, as a JPG, lowering the quality until the data fits the limit. The white background stops a transparent PNG from turning black.",
                },
                file: "src/lib/fotoRecensione.ts",
                lang: "TypeScript",
                code: APEBEE_PHOTO,
            },
        ],
    },

    tripify: {
        year: { it: "Aprile – settembre 2026", en: "April – September 2026" },
        team: { it: "Gruppo di 4 · Enterprise Applications, Unical", en: "Team of 4 · Enterprise Applications course, Unical" },
        mine: {
            it: "Servizio di autenticazione e profilo, API gateway con rate limiting, tema di login, recensioni, e nell'app Android token e schermate di profilo e organizzatori, con i test JUnit",
            en: "Auth and profile service, API gateway with rate limiting, login theme, reviews, and in the Android app tokens plus profile and organiser screens, with JUnit tests",
        },
        stats: [
            { value: "6", label: { it: "microservizi Spring Boot", en: "Spring Boot microservices" } },
            { value: "6", label: { it: "database PostgreSQL, uno per servizio", en: "PostgreSQL databases, one per service" } },
            { value: "128", label: { it: "commit miei, su 343 del gruppo", en: "of the team's 343 commits are mine" } },
            { value: "4", label: { it: "persone nel team", en: "people on the team" } },
        ],
        arch: {
            intro: {
                it: "Ogni servizio ha il suo database e controlla da solo il token dell'utente, con le chiavi pubbliche di Keycloak. Evidenziata, la mia parte.",
                en: "Each service owns its database and checks the user's token on its own, with Keycloak's public keys. Highlighted: my part.",
            },
            layers: [
                {
                    label: { it: "Client", en: "Client" },
                    nodes: [{ name: "App Android", note: { it: "Kotlin · Compose · MVVM", en: "Kotlin · Compose · MVVM" }, mine: true }],
                },
                {
                    label: { it: "Ingresso", en: "Entry" },
                    nodes: [
                        { name: "API Gateway", note: { it: "instradamento, rate limiting", en: "routing, rate limiting" }, mine: true },
                        { name: "Keycloak", note: { it: "OAuth2 · login Google · tema mio", en: "OAuth2 · Google sign-in · my theme" }, mine: true },
                    ],
                },
                {
                    label: { it: "Servizi", en: "Services" },
                    nodes: [
                        { name: "user-auth", note: { it: "profilo, documenti e pagamenti mascherati", en: "profile, masked documents and payments" }, mine: true },
                        { name: "catalog", note: { it: "voli, hotel, attività", en: "flights, hotels, activities" } },
                        { name: "booking", note: { it: "carrello, checkout", en: "cart, checkout" } },
                        { name: "itinerary", note: { it: "liste di viaggio", en: "trip lists" } },
                        { name: "communication", note: { it: "chat e notifiche · le recensioni sono mie", en: "chat and notifications · reviews are mine" } },
                    ],
                },
                {
                    label: { it: "Infrastruttura", en: "Infrastructure" },
                    nodes: [
                        { name: "PostgreSQL ×6" },
                        { name: "RabbitMQ", note: { it: "eventi", en: "events" } },
                        { name: "Cloudflare Tunnel", note: { it: "HTTPS verso l'esterno", en: "public HTTPS" } },
                    ],
                },
            ],
        },
        code: [
            {
                title: { it: "I ruoli di Keycloak dentro Spring Security", en: "Keycloak roles inside Spring Security" },
                intro: {
                    it: "Keycloak mette i ruoli dell'utente nel claim realm_access del token. Spring Security di suo non li vede: questo convertitore li legge e li trasforma in permessi, così il servizio sa chi è un organizzatore e chi un viaggiatore.",
                    en: "Keycloak puts the user's roles in the token's realm_access claim. Spring Security can't see them on its own: this converter reads them and turns them into authorities, so the service knows who is an organiser and who is a traveller.",
                },
                file: "user-auth-service/…/config/JwtRoleConverter.java",
                lang: "Java",
                code: TRIPIFY_ROLES,
            },
            {
                title: { it: "Il token scade, l'app non se ne accorge", en: "The token expires, the app doesn't notice" },
                intro: {
                    it: "Ogni chiamata dell'app parte con il token. Se il server risponde 401, l'interceptor prova a rinnovarlo e ripete la richiesta; se il rinnovo è rifiutato cancella i token, se è solo un problema di rete non butta fuori l'utente.",
                    en: "Every call from the app carries the token. If the server answers 401, the interceptor tries to refresh it and retries the request; if the refresh is rejected it clears the tokens, and if it's just a network hiccup it doesn't log the user out.",
                },
                file: "app/…/data/AuthInterceptor.kt",
                lang: "Kotlin",
                code: TRIPIFY_REFRESH,
            },
        ],
    },

    moneymind: {
        year: { it: "2025 – 2026", en: "2025 – 2026" },
        team: { it: "Gruppo di 4 · progetto universitario, Unical", en: "Team of 4 · university project, Unical" },
        mine: {
            it: "Il simulatore di compravendita, la cache delle notizie, gran parte del frontend Angular e il nuovo design",
            en: "The trading simulator, the news cache, most of the Angular frontend and the redesign",
        },
        stats: [
            { value: "469", label: { it: "commit miei, su 740 in tutto", en: "of the 740 commits are mine" } },
            { value: "4", label: { it: "persone nel team", en: "people on the team" } },
            { value: "30′", label: { it: "di cache sulle notizie, per stare nel piano gratuito", en: "news cache, to stay on the free tier" } },
            { value: "1", label: { it: "transazione per ogni acquisto o vendita", en: "transaction per buy or sell" } },
        ],
        arch: {
            intro: { it: "Il browser parla solo con il backend Spring Boot, che tiene portafogli e transazioni su PostgreSQL e chiede prezzi e notizie a due servizi esterni. Evidenziata, la mia parte.", en: "The browser only talks to the Spring Boot backend, which keeps portfolios and transactions in PostgreSQL and asks two outside services for prices and news. Highlighted, my part." },
            layers: [
                { label: { it: "Frontend", en: "Frontend" }, nodes: [{ name: "Angular", note: { it: "portafoglio, mercati, notizie", en: "portfolio, markets, news" }, mine: true }] },
                { label: { it: "Backend", en: "Backend" }, nodes: [{ name: "Simulatore", note: { it: "compra e vendi in una transazione", en: "buy and sell in one transaction" }, mine: true }, { name: "Cache notizie", note: { it: "svuotata ogni 30 minuti", en: "cleared every 30 minutes" }, mine: true }, { name: "Utenti e wallet" }] },
                { label: { it: "Dati e servizi", en: "Data and services" }, nodes: [{ name: "PostgreSQL" }, { name: "Finnhub", note: { it: "prezzi dei titoli", en: "stock prices" } }, { name: "NewsAPI", note: { it: "notizie di borsa", en: "market news" } }] },
            ],
        },
        code: [
            {
                title: { it: "Notizie fresche senza finire i crediti", en: "Fresh news without burning the credits" },
                intro: { it: "Il piano gratuito dell'API delle notizie ha poche chiamate al giorno. Le notizie restano in cache e ogni 30 minuti la cache si svuota: la prima richiesta dopo le riscarica, le altre le leggono dalla memoria.", en: "The news API's free plan allows few calls a day. News stays cached and every 30 minutes the cache is cleared: the first request after that downloads it again, the rest read it from memory." },
                file: "backend/…/scheduler/NewsCacheScheduler.java",
                lang: "Java",
                code: CODE.MONEYMIND_CACHE,
            },
        ],
    },

    portfolio: {
        year: { it: "2026", en: "2026" },
        team: { it: "Da solo", en: "Solo" },
        mine: { it: "Tutto, dal MacBook in 3D al form contatti", en: "All of it, from the 3D MacBook to the contact form" },
        stats: [
            { value: "14", label: { it: "progetti, ognuno con la sua pagina", en: "projects, each with its own page" } },
            { value: "37", label: { it: "tecnologie collegate ai progetti", en: "technologies linked to the projects" } },
            { value: "2", label: { it: "lingue, italiano e inglese", en: "languages, Italian and English" } },
        ],
        arch: {
            intro: { it: "Un sito Next.js con le pagine pronte dal server. I dati di progetti e competenze stanno in file TypeScript, e da lì si calcolano anche i collegamenti tra i due.", en: "A Next.js site with pages ready from the server. Project and skill data live in TypeScript files, and the links between the two are computed from them." },
            layers: [
                { label: { it: "Pagine", en: "Pages" }, nodes: [{ name: "Next.js su Vercel", note: { it: "home, progetti, CV", en: "home, projects, résumé" }, mine: true }] },
                { label: { it: "Esperienza", en: "Experience" }, nodes: [{ name: "Three.js", note: { it: "il MacBook che saluta", en: "the waving MacBook" }, mine: true }, { name: "GSAP e Lenis", note: { it: "scroll e transizioni", en: "scrolling and transitions" }, mine: true }] },
                { label: { it: "Dati", en: "Data" }, nodes: [{ name: "Progetti e competenze", note: { it: "file TypeScript, in due lingue", en: "TypeScript files, in two languages" }, mine: true }, { name: "Form contatti", note: { it: "API che manda l'email", en: "API that sends the email" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Ogni tecnologia sa dove l'ho usata", en: "Every technology knows where I used it" },
                intro: { it: "Il numero accanto a ogni competenza non è scritto a mano: lo calcola questa funzione leggendo lo stack di ogni progetto, più qualche nome scritto diverso e le tecnologie che compaiono solo nel testo.", en: "The number next to each skill isn't typed by hand: this function works it out from each project's stack, plus a few names spelled differently and technologies that only appear in the write-up." },
                file: "src/data/skill-projects.ts",
                lang: "TypeScript",
                code: CODE.PORTFOLIO_SKILLS,
            },
        ],
    },

    ohima: {
        year: { it: "2026, lo seguo ancora", en: "2026, still maintained" },
        team: { it: "Da solo, per un cliente", en: "Solo, for a client" },
        mine: { it: "Tutto: il sito, le pizze disegnate dal codice e il gestionale dietro", en: "All of it: the site, the pizzas drawn in code and the admin backend behind it" },
        stats: [
            { value: "47", label: { it: "voci nel menu, in 6 categorie", en: "menu items, in 6 categories" } },
            { value: "38", label: { it: "ingredienti che il sito sa disegnare", en: "toppings the site can draw" } },
            { value: "0", label: { it: "foto delle pizze: le disegna il codice dagli ingredienti", en: "pizza photos: code draws them from the toppings" } },
            { value: "1", label: { it: "gestionale pensato per più locali", en: "admin backend built for more than one venue" } },
        ],
        arch: {
            intro: { it: "Il sito che vedi legge il menu e disegna ogni pizza dai suoi ingredienti. Dietro c'è un gestionale in Spring Boot pensato per più attività (menu, ordini, prenotazioni, orari): questo locale per ora non lo usa.", en: "The site you see reads the menu and draws every pizza from its toppings. Behind it sits a Spring Boot admin backend built for several businesses (menu, orders, bookings, opening hours): this venue doesn't use it yet." },
            layers: [
                { label: { it: "Sito", en: "Site" }, nodes: [{ name: "Angular su Vercel", note: { it: "menu, storia, dove trovarci", en: "menu, story, how to find us" }, mine: true }, { name: "Disegno delle pizze", note: { it: "SVG generato dagli ingredienti", en: "SVG generated from the toppings" }, mine: true }] },
                { label: { it: "Gestionale", en: "Admin" }, nodes: [{ name: "Spring Boot su Render", note: { it: "menu, ordini, prenotazioni, orari", en: "menu, orders, bookings, hours" }, mine: true }, { name: "JWT e passkey", note: { it: "accesso del proprietario", en: "owner sign-in" }, mine: true }] },
                { label: { it: "Dati", en: "Data" }, nodes: [{ name: "PostgreSQL su Neon", note: { it: "un database per più locali", en: "one database for several venues" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Ogni pizza disegnata dai suoi ingredienti", en: "Every pizza drawn from its toppings" },
                intro: { it: "Non ci sono foto: il sito legge la descrizione dal menu, riconosce gli ingredienti e li sparge sulla pizza. Le posizioni sono casuali ma partono da un seme fisso, così la stessa pizza esce sempre uguale.", en: "There are no photos: the site reads the description from the menu, recognises the toppings and scatters them on the pizza. Positions are random but start from a fixed seed, so the same pizza always comes out the same." },
                file: "frontend/src/app/utils/pizza-drawing.ts",
                lang: "TypeScript",
                code: CODE.OHIMA_PIZZA,
            },
        ],
    },

    wavely: {
        year: { it: "Anno accademico 2024/25", en: "Academic year 2024/25" },
        team: { it: "Gruppo di 3 · progetto d'esame, Unical", en: "Team of 3 · exam project, Unical" },
        mine: { it: "Tutti full-stack; miei la home, il profilo e le impostazioni con l'equalizzatore, dal database all'interfaccia", en: "Everyone full-stack; mine were the home, the profile and the settings with the equaliser, from database to UI" },
        stats: [
            { value: "654", label: { it: "commit miei, su 1657 del gruppo", en: "of the team's 1657 commits are mine" } },
            { value: "3", label: { it: "persone nel gruppo", en: "people on the team" } },
            { value: "10", label: { it: "bande dell'equalizzatore, da −12 a +12 dB", en: "equaliser bands, from −12 to +12 dB" } },
            { value: "5", label: { it: "preset, salvati per ogni utente", en: "presets, saved per user" } },
        ],
        arch: {
            intro: { it: "Un'app desktop in un solo processo: le pagine JavaFX parlano con il lettore e con il database SQLite sul computer. Evidenziata, la mia parte.", en: "A single-process desktop app: the JavaFX pages talk to the player and to the SQLite database on the computer. Highlighted, my part." },
            layers: [
                { label: { it: "Interfaccia", en: "UI" }, nodes: [{ name: "Home", note: { it: "consigli e ascolti recenti", en: "picks and recent plays" }, mine: true }, { name: "Profilo", note: { it: "account e statistiche", en: "account and stats" }, mine: true }, { name: "Impostazioni", note: { it: "equalizzatore, colore, scorciatoie", en: "equaliser, colour, shortcuts" }, mine: true }, { name: "Ricerca e libreria", note: { it: "brani, album, artisti", en: "tracks, albums, artists" } }] },
                { label: { it: "Logica", en: "Logic" }, nodes: [{ name: "Player", note: { it: "coda, spettro, equalizzatore", en: "queue, spectrum, equaliser" } }, { name: "Sessione utente", note: { it: "preferenze e accesso", en: "preferences and sign-in" }, mine: true }] },
                { label: { it: "Dati", en: "Data" }, nodes: [{ name: "SQLite", note: { it: "utenti, playlist, preferiti, impostazioni", en: "users, playlists, favourites, settings" }, mine: true }, { name: "BCrypt", note: { it: "password e codice di recupero", en: "password and recovery code" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Dieci cursori che cambiano il suono", en: "Ten sliders that change the sound" },
                intro: { it: "Ogni cursore delle impostazioni passa il suo valore al lettore, che lo tiene tra −12 e +12 dB e lo applica subito al brano che sta suonando. Alla fine del trascinamento il valore si salva per quell'utente.", en: "Each slider in the settings hands its value to the player, which clamps it between −12 and +12 dB and applies it straight away to the track that's playing. When you let go, the value is saved for that user." },
                file: "Esame/src/main/java/com/example/esame/Player.java",
                lang: "Java",
                code: CODE.WAVELY_EQ,
            },
        ],
    },

    bulloneco: {
        year: { it: "2025", en: "2025" },
        team: { it: "Gruppo di 2 · progetto d'esame, Unical", en: "Team of 2 · exam project, Unical" },
        mine: { it: "Tutto, dal database all'interfaccia", en: "All of it, from the database to the UI" },
        stats: [
            { value: "355", label: { it: "commit miei, su 360", en: "of the 360 commits are mine" } },
            { value: "3", label: { it: "design pattern: Strategy, Factory, Composite", en: "design patterns: Strategy, Factory, Composite" } },
            { value: "4", label: { it: "livelli separati, dai dati all'interfaccia", en: "separate layers, from data to UI" } },
            { value: "2", label: { it: "ruoli: cliente e amministratore", en: "roles: customer and admin" } },
        ],
        arch: {
            intro: { it: "Quattro livelli che si parlano solo verso il basso: le schermate chiamano i servizi, i servizi usano il modello e i DAO, i DAO parlano con SQLite.", en: "Four layers that only talk downwards: screens call services, services use the model and the DAOs, the DAOs talk to SQLite." },
            layers: [
                { label: { it: "Interfaccia", en: "UI" }, nodes: [{ name: "Area cliente", note: { it: "catalogo, cassetta, prenotazioni", en: "catalogue, cart, bookings" }, mine: true }, { name: "Area amministratore", note: { it: "bancone, catalogo, report", en: "counter, catalogue, reports" }, mine: true }] },
                { label: { it: "Servizi", en: "Services" }, nodes: [{ name: "Catalogo e prenotazioni", mine: true }, { name: "Report del magazzino", note: { it: "valore calcolato con una Strategy", en: "value computed with a Strategy" }, mine: true }] },
                { label: { it: "Modello", en: "Model" }, nodes: [{ name: "Articoli singoli e composti", note: { it: "Composite e Factory", en: "Composite and Factory" }, mine: true }] },
                { label: { it: "Dati", en: "Data" }, nodes: [{ name: "DAO", mine: true }, { name: "SQLite", note: { it: "articoli, utenti, prenotazioni, richieste", en: "items, users, bookings, requests" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Quanto vale il magazzino, in due modi", en: "What the stock is worth, two ways" },
                intro: { it: "Il report chiede il valore a una strategia che si può cambiare mentre l'app gira: quella standard moltiplica prezzo e quantità, questa toglie il 10% per ogni anno passato sullo scaffale, fino a un massimo del 70%.", en: "The report asks a strategy for the value, and the strategy can be swapped while the app runs: the standard one multiplies price by quantity, this one takes off 10% for every year on the shelf, up to 70%." },
                file: "domain/strategy/DiscountedValuation.java",
                lang: "Java",
                code: CODE.BULLONE_STRATEGY,
            },
        ],
    },

    ottone: {
        year: { it: "Settembre 2026", en: "September 2026" },
        team: { it: "Da solo · case study", en: "Solo · case study" },
        mine: { it: "Tutto: idea, design e codice", en: "All of it: idea, design and code" },
        stats: [
            { value: "15", label: { it: "pagine generate in anticipo", en: "prerendered pages" } },
            { value: "0", label: { it: "fotografie: ogni telaio è disegnato dalle sue quote", en: "photos: every frame is drawn from its measurements" } },
            { value: "1", label: { it: "funzione di geometria per il 3D e per il profilo in SVG", en: "geometry function for both the 3D and the SVG profile" } },
            { value: "1", label: { it: "Web Worker per calcolare la taglia", en: "Web Worker to work out the size" } },
        ],
        arch: {
            intro: { it: "Tutto parte dalle quote del telaista: una sola funzione le trasforma in punti, e da lì escono sia il telaio in 3D sia il disegno del catalogo.", en: "Everything starts from the frame builder's measurements: a single function turns them into points, and both the 3D frame and the catalogue drawing come from there." },
            layers: [
                { label: { it: "Pagine", en: "Pages" }, nodes: [{ name: "Angular con SSR", note: { it: "15 pagine generate in anticipo", en: "15 prerendered pages" }, mine: true }, { name: "Configurazione nell'URL", note: { it: "il link riapre il telaio com'era", en: "the link reopens the frame as it was" }, mine: true }] },
                { label: { it: "Disegno", en: "Drawing" }, nodes: [{ name: "Geometria", note: { it: "quote → punti dei giunti", en: "measurements → joint points" }, mine: true }, { name: "Three.js", note: { it: "telaio 3D e vista esplosa", en: "3D frame and exploded view" }, mine: true }, { name: "SVG", note: { it: "profilo nel catalogo", en: "catalogue profile" }, mine: true }] },
                { label: { it: "Browser", en: "Browser" }, nodes: [{ name: "Web Worker", note: { it: "taglia consigliata", en: "recommended size" }, mine: true }, { name: "IndexedDB", note: { it: "carrello con le configurazioni", en: "cart with full configurations" }, mine: true }, { name: "pdf-lib", note: { it: "proforma per i rivenditori", en: "pro forma for dealers" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Dalle quote ai punti del telaio", en: "From measurements to frame points" },
                intro: { it: "Stack, reach, angoli e carro sono i numeri che un telaista scrive sul foglio. Questa funzione li trasforma nei punti dei giunti: cambia la taglia e il telaio cambia forma davvero, non si limita a ingrandirsi.", en: "Stack, reach, angles and chainstay are the numbers a frame builder writes down. This function turns them into joint points: change the size and the frame really changes shape, it doesn't just scale up." },
                file: "src/app/data/geometry.ts",
                lang: "TypeScript",
                code: CODE.OTTONE_GEOMETRY,
            },
        ],
    },

    piccantomane: {
        year: { it: "Settembre 2026", en: "September 2026" },
        team: { it: "Da solo · case study", en: "Solo · case study" },
        mine: { it: "Tutto: idea, design e codice", en: "All of it: idea, design and code" },
        stats: [
            { value: "12", label: { it: "salse, su 4 linee", en: "sauces, across 4 lines" } },
            { value: "20", label: { it: "pagine generate in anticipo", en: "prerendered pages" } },
            { value: "0", label: { it: "fotografie: bottiglie e grafici sono disegnati", en: "photos: bottles and charts are drawn" } },
            { value: "1", label: { it: "shader del fuoco scritto a mano", en: "hand-written fire shader" } },
        ],
        arch: {
            intro: { it: "Un negozio con il 3D dentro: le pagine sono generate in anticipo, la bottiglia e il fuoco girano nel browser, il carrello resta sul dispositivo.", en: "A shop with real 3D in it: pages are prerendered, the bottle and the fire run in the browser, the cart stays on the device." },
            layers: [
                { label: { it: "Pagine", en: "Pages" }, nodes: [{ name: "Angular con SSR", note: { it: "20 pagine generate in anticipo", en: "20 prerendered pages" }, mine: true }, { name: "Catalogo e checkout", note: { it: "filtri, form con validazione", en: "filters, validated forms" }, mine: true }, { name: "Pannello ordini", note: { it: "per il negoziante", en: "for the shop owner" }, mine: true }] },
                { label: { it: "Grafica", en: "Graphics" }, nodes: [{ name: "Three.js", note: { it: "bottiglia costruita dal profilo", en: "bottle built from a profile" }, mine: true }, { name: "GLSL", note: { it: "sfondo a fuoco", en: "fire background" }, mine: true }, { name: "SVG", note: { it: "manometro Scoville e diamante", en: "Scoville gauge and diamond" }, mine: true }] },
                { label: { it: "Browser", en: "Browser" }, nodes: [{ name: "localStorage", note: { it: "carrello, letto dopo l'idratazione", en: "cart, read after hydration" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Una scala logaritmica per la piccantezza", en: "A logarithmic scale for heat" },
                intro: { it: "I gradi Scoville vanno da qualche migliaio a oltre due milioni. Su una scala lineare la salsa più dolce e la più forte finirebbero quasi sullo stesso punto, quindi l'ago si muove sul logaritmo.", en: "Scoville units run from a few thousand to over two million. On a linear scale the mildest and hottest sauce would land almost on the same spot, so the needle moves on the logarithm." },
                file: "src/app/components/heat-gauge/heat-gauge.ts",
                lang: "TypeScript",
                code: CODE.PICCANTOMANE_GAUGE,
            },
        ],
    },

    sidero: {
        year: { it: "Settembre 2026", en: "September 2026" },
        team: { it: "Da solo · case study", en: "Solo · case study" },
        mine: { it: "Tutto: idea, design e codice", en: "All of it: idea, design and code" },
        stats: [
            { value: "30", label: { it: "indirizzi, da 10 componenti", en: "URLs, from 10 components" } },
            { value: "2", label: { it: "lingue, con indirizzi diversi", en: "languages, with their own URLs" } },
            { value: "6", label: { it: "parcelle sulla mappa disegnata", en: "plots on the hand-drawn map" } },
            { value: "0", label: { it: "fotografie", en: "photos" } },
        ],
        arch: {
            intro: { it: "Due alberi di pagine, uno per lingua, sopra gli stessi componenti. Un solo servizio scrive title, canonical e hreflang per tutte le 30 pagine.", en: "Two page trees, one per language, on top of the same components. A single service writes the title, canonical and hreflang for all 30 pages." },
            layers: [
                { label: { it: "Pagine", en: "Pages" }, nodes: [{ name: "/it/…", note: { it: "per ristoranti e enoteche", en: "for restaurants and wine shops" }, mine: true }, { name: "/en/…", note: { it: "per importatori", en: "for importers" }, mine: true }] },
                { label: { it: "Componenti", en: "Components" }, nodes: [{ name: "Schede vino", note: { it: "colore preso dal vino", en: "colour taken from the wine" }, mine: true }, { name: "SVG", note: { it: "parcelle, suolo, anno in vigna", en: "plots, soil, vineyard year" }, mine: true }, { name: "Form B2B", note: { it: "dati pronti per un CRM", en: "data ready for a CRM" }, mine: true }] },
                { label: { it: "SEO", en: "SEO" }, nodes: [{ name: "SeoService", note: { it: "title, canonical, hreflang", en: "title, canonical, hreflang" }, mine: true }, { name: "Build", note: { it: "sitemap e robots dalle pagine vere", en: "sitemap and robots from the real pages" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Ogni pagina dichiara la sua gemella", en: "Every page points to its twin" },
                intro: { it: "Senza hreflang Google vede /it/vini e /en/wines come due pagine in concorrenza e ne sceglie una. Qui ogni pagina scrive sé stessa, la versione nell'altra lingua e un x-default che porta all'italiano.", en: "Without hreflang Google sees /it/vini and /en/wines as two competing pages and picks one. Here every page declares itself, its version in the other language and an x-default pointing to Italian." },
                file: "src/app/seo/seo.service.ts",
                lang: "TypeScript",
                code: CODE.SIDERO_SEO,
            },
        ],
    },

    pelaggi: {
        year: { it: "Luglio – ottobre 2026", en: "July – October 2026" },
        team: { it: "Da solo · case study", en: "Solo · case study" },
        mine: { it: "Tutto: idea, design e codice", en: "All of it: idea, design and code" },
        stats: [
            { value: "4", label: { it: "pagine, tutte generate in anticipo", en: "pages, all prerendered" } },
            { value: "3", label: { it: "varietà di olio nella scheda di assaggio", en: "oil varieties in the tasting card" } },
            { value: "3", label: { it: "tipi di richiesta nel form: ordine, visita, molitura", en: "request types in the form: order, visit, milling" } },
            { value: "0", label: { it: "immagini da scaricare: illustrazioni in SVG", en: "images to download: SVG illustrations" } },
        ],
        arch: {
            intro: { it: "Un sito vetrina dove conta la ricerca locale: pagine pronte dal server, e un form che arriva già compilato dai bottoni del sito.", en: "A showcase site where local search matters: pages ready from the server, and a form that arrives prefilled from the site's buttons." },
            layers: [
                { label: { it: "Pagine", en: "Pages" }, nodes: [{ name: "Angular con SSR", note: { it: "Home, Frantoio, Chi siamo, Contatti", en: "Home, Mill, About, Contact" }, mine: true }] },
                { label: { it: "Parti interattive", en: "Interactive parts" }, nodes: [{ name: "Scheda di assaggio", note: { it: "fruttato, amaro, piccante", en: "fruity, bitter, peppery" }, mine: true }, { name: "Calendario dell'uliveto", note: { it: "si apre sul mese corrente", en: "opens on the current month" }, mine: true }, { name: "Form contatti", note: { it: "campi che cambiano con la richiesta", en: "fields that change with the request" }, mine: true }] },
                { label: { it: "SEO", en: "SEO" }, nodes: [{ name: "Title e description", note: { it: "attorno a \"olio a Strongoli\"", en: "built around \"olive oil in Strongoli\"" }, mine: true }, { name: "Open Graph", note: { it: "anteprima su WhatsApp", en: "WhatsApp preview" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Il form arriva già compilato", en: "The form arrives prefilled" },
                intro: { it: "I bottoni \"Ordina\" e \"Prenota\" portano al form con la richiesta nell'indirizzo. Il form la legge e la imposta, ma solo se è una delle scelte previste: un parametro inventato viene ignorato.", en: "The \"Order\" and \"Book\" buttons lead to the form with the request in the URL. The form reads it and sets it, but only if it's one of the allowed choices: a made-up parameter is ignored." },
                file: "src/app/pages/contatti/contatti.ts",
                lang: "TypeScript",
                code: CODE.PELAGGI_PREFILL,
            },
        ],
    },

    trediciTattoo: {
        year: { it: "Settembre 2026", en: "September 2026" },
        team: { it: "Da solo · case study", en: "Solo · case study" },
        mine: { it: "Tutto: idea, design e codice", en: "All of it: idea, design and code" },
        stats: [
            { value: "6", label: { it: "pagine, caricate solo quando servono", en: "pages, loaded only when needed" } },
            { value: "12", label: { it: "disegni flash disponibili", en: "flash designs available" } },
            { value: "3", label: { it: "stili nel filtro della galleria", en: "styles in the gallery filter" } },
            { value: "1", label: { it: "colore d'accento, il viola da stencil", en: "accent colour, stencil purple" } },
        ],
        arch: {
            intro: { it: "Sei pagine generate in anticipo, ognuna caricata solo quando ci arrivi. I dati dello studio sono anche in formato leggibile da Google.", en: "Six prerendered pages, each loaded only when you reach it. The studio's details are also in a format Google can read." },
            layers: [
                { label: { it: "Pagine", en: "Pages" }, nodes: [{ name: "Angular con SSR", note: { it: "6 pagine, caricate a richiesta", en: "6 pages, lazy-loaded" }, mine: true }] },
                { label: { it: "Parti interattive", en: "Interactive parts" }, nodes: [{ name: "Galleria", note: { it: "filtro per stile con un signal", en: "style filter with a signal" }, mine: true }, { name: "Prenotazione", note: { it: "form con immagine di riferimento", en: "form with a reference image" }, mine: true }] },
                { label: { it: "SEO", en: "SEO" }, nodes: [{ name: "schema.org", note: { it: "TattooParlor, indirizzo e orari", en: "TattooParlor, address and hours" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Il filtro della galleria", en: "The gallery filter" },
                intro: { it: "Lo stile scelto è un signal: quando cambia, Angular ridisegna solo le card interessate. Nessuna manipolazione diretta della pagina.", en: "The chosen style is a signal: when it changes, Angular re-renders only the affected cards. No direct DOM manipulation." },
                file: "src/app/pages/galleria/galleria.ts",
                lang: "TypeScript",
                code: CODE.TREDICI_FILTER,
            },
        ],
    },

    unaNotteDiStelle: {
        year: { it: "Settembre 2026", en: "September 2026" },
        team: { it: "Da solo · case study", en: "Solo · case study" },
        mine: { it: "Tutto: idea, design e codice", en: "All of it: idea, design and code" },
        stats: [
            { value: "1", label: { it: "pagina sola, come una carta del cielo", en: "page, laid out like a star chart" } },
            { value: "24", label: { it: "tacche sul quadrante del countdown", en: "ticks on the countdown dial" } },
            { value: "0", label: { it: "librerie grafiche: il cielo è un canvas disegnato a mano", en: "graphics libraries: the sky is a hand-drawn canvas" } },
            { value: "1", label: { it: "form di iscrizione alla serata", en: "sign-up form for the night" } },
        ],
        arch: {
            intro: { it: "Una pagina sola, generata in anticipo, con tre animazioni fatte a mano sopra: il cielo, la costellazione che segue lo scroll e il countdown.", en: "A single prerendered page with three hand-made animations on top: the sky, the constellation that follows the scroll and the countdown." },
            layers: [
                { label: { it: "Pagina", en: "Page" }, nodes: [{ name: "Angular con SSR", note: { it: "HTML vero per i motori di ricerca", en: "real HTML for search engines" }, mine: true }] },
                { label: { it: "Animazioni", en: "Animations" }, nodes: [{ name: "Canvas 2D", note: { it: "stelle e stelle cadenti", en: "stars and shooting stars" }, mine: true }, { name: "SVG", note: { it: "costellazione che si scrive", en: "constellation that draws itself" }, mine: true }, { name: "Countdown", note: { it: "quadrante a tacche", en: "tick dial" }, mine: true }] },
                { label: { it: "Form", en: "Form" }, nodes: [{ name: "Reactive Form", note: { it: "iscrizione con validazione", en: "validated sign-up" }, mine: true }] },
            ],
        },
        code: [
            {
                title: { it: "Un countdown giusto anche dal server", en: "A countdown that's right from the server" },
                intro: { it: "Il primo calcolo usa solo la data, niente pagina, quindi gira anche quando il server genera l'HTML: chi apre il sito vede subito i numeri veri invece di 00:00. Il timer che li aggiorna parte solo nel browser.", en: "The first calculation only uses the date, no DOM, so it also runs when the server generates the HTML: visitors see the real numbers straight away instead of 00:00. The timer that updates them only starts in the browser." },
                file: "src/app/components/countdown/countdown.ts",
                lang: "TypeScript",
                code: CODE.NOTTE_COUNTDOWN,
            },
        ],
    },
};
