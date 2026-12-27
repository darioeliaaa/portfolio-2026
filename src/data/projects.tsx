// Tutti i progetti del portfolio, divisi in tre gruppi selezionabili:
// universitari, lavori (consegnati e online davvero) e dimostrativi (case study miei).
// Testi portati dal portfolio precedente.
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { PROJECTS_EN } from "./projects-en";

export type ProjectGroup = "universitari" | "lavori" | "dimostrativi";

export const PROJECT_GROUPS: { id: ProjectGroup; label: string; note: string }[] = [
    { id: "universitari", label: "Universitari", note: "Progetti nati all'Unical, quasi tutti di gruppo: per ognuno dico qual è la mia parte." },
    { id: "lavori", label: "Lavori", note: "Cose che ho progettato, sviluppato e messo online davvero." },
    { id: "dimostrativi", label: "Dimostrativi", note: "Case study nati per mia iniziativa, non su commissione: li costruisco per mettere alla prova un'idea di design o una tecnologia. Nessun cliente dietro, dati e contatti sono segnaposto." },
];

export type Project = {
    id: string;
    group: ProjectGroup;
    /** Frase breve per la card (è anche la prima riga della scheda). */
    lead: string;
    category: string;
    title: string;
    src: string;
    skills: { frontend: string[]; backend: string[] };
    content: ReactNode;
    github?: string;
    live: string;
};

export const projects: Project[] = [
    {
        id: "gotcha",
        group: "universitari",
        lead: "Un revisore di codice fatto di agenti AI che segnala un bug solo quando riesce a dimostrarlo con un test.",
        category: "Tesi di laurea · Code Review Multi-Agente",
        title: "Gotcha",
        src: "/assets/projects-screenshots/gotcha/gotcha-wip.webp",
        // Ancora niente sito né codice pubblico: il repository diventa pubblico a fine tesi.
        live: "#",
        skills: {
            frontend: ["React", "Vite", "Tailwind"],
            backend: ["Python", "CrewAI", "OpenRouter", "Ollama", "FastAPI", "Docker", "pytest", "Bandit", "Ruff", "GitHub Actions"],
        },
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Un revisore di codice fatto di agenti AI che segnala un bug solo quando riesce a dimostrarlo con
                        un test.
                    </p>
                    <p>
                        <strong>Stato: work in progress.</strong>{" "}Gotcha è il progetto della mia tesi triennale,
                        avviato a novembre 2026. Qui racconto come sarà il sistema completo; in fondo c&apos;è a che punto
                        sono. Il codice sarà pubblico a fine tesi, le schermate arriveranno con la dashboard.
                    </p>
                    <p>
                        È un sistema di agenti AI che revisiona le pull request su GitHub come farebbe un collega:
                        legge le modifiche, cerca i bug e lascia i commenti sulle righe giuste. La differenza è che
                        non si fida delle sue impressioni. Prima di segnalare un bug lo deve dimostrare.
                    </p>

                    <h3>Il problema</h3>
                    <p>
                        Gli strumenti AI di revisione più semplici leggono il codice e commentano, ma segnalano spesso
                        problemi che non esistono. Se su venti commenti quindici sono falsi allarmi, dopo un po&apos;
                        nessuno li legge più, e anche quelli giusti si perdono. Trovare bug possibili è facile: il
                        difficile è dimostrare quelli veri.
                    </p>

                    <h3>L&apos;idea: niente segnalazione senza prova</h3>
                    <p>
                        Per ogni bug sospetto un agente scrive un test che dovrebbe fallire se il bug c&apos;è davvero,
                        e lo esegue in un container Docker isolato, senza accesso alla rete. Se il test fallisce, il
                        bug è dimostrato e arriva allo sviluppatore insieme alla sua prova: il nome del test, il file,
                        la riga e l&apos;output. Se il test non fallisce, la segnalazione viene scartata prima di
                        arrivare a chiunque. Il risultato sono meno commenti, ma ognuno si può verificare in un minuto.
                    </p>
                    <p>
                        Il nome viene da qui: <em>gotcha</em> vuol dire &quot;beccato&quot;, e gli sviluppatori
                        chiamano <em>gotchas</em> proprio i bug subdoli. Lo slogan è{" "}
                        <strong>Gotcha. Here&apos;s the proof.</strong>
                    </p>

                    <h3>Come funziona una revisione</h3>
                    <ol>
                        <li><strong>Si apre una pull request</strong>{" "}e parte da sola una GitHub Action, senza bisogno di un server mio. In alternativa la avvio a mano dalla dashboard, incollando il link della PR.</li>
                        <li><strong>Il Coordinatore</strong>{" "}legge la modifica e prepara un piano: quali specialisti servono, su quali file concentrarsi, quanti sospetti approfondire.</li>
                        <li><strong>L&apos;Analista e gli specialisti</strong>{" "}cercano bug, casi limite e vulnerabilità, e producono una lista di sospetti.</li>
                        <li><strong>Il Tester</strong>{" "}scrive un test per ogni sospetto e lo esegue nella sandbox. Se il test non parte per colpa sua, lo corregge e riprova.</li>
                        <li><strong>Il Giudice</strong>{" "}guarda le prove e decide: bug dimostrato, scartato, oppure prova insufficiente, e in quel caso rimanda indietro il sospetto.</li>
                        <li><strong>Il Correttore</strong>{" "}decide se il bug è abbastanza piccolo da proporre una correzione.</li>
                        <li><strong>Il Redattore</strong>{" "}scrive i commenti in italiano sulla PR, ognuno con la sua prova, e un riassunto delle decisioni prese.</li>
                    </ol>

                    <h3>I nove agenti</h3>
                    <p>
                        Sei di loro prendono decisioni autonome che cambiano il percorso della revisione. I primi
                        quattro sono il nucleo e li costruisco per primi.
                    </p>
                    <ul>
                        <li><strong>Coordinatore:</strong>{" "}decide quali specialisti attivare e dove concentrarsi. Il suo piano sceglie la strada che prende tutta la revisione.</li>
                        <li><strong>Analista:</strong>{" "}sceglie da solo quali file e funzioni aprire, quando ha abbastanza contesto e cosa segnalare.</li>
                        <li><strong>Tester:</strong>{" "}scrive ed esegue i test in sandbox, li corregge se sono sbagliati e stabilisce se il bug è dimostrato, non riproducibile o non testabile.</li>
                        <li><strong>Giudice:</strong>{" "}tiene, scarta o rimanda indietro ogni segnalazione, ne decide la gravità e se chiedere modifiche alla PR.</li>
                        <li><strong>Sicurezza:</strong>{" "}usa Bandit e distingue le vulnerabilità vere dai falsi allarmi; per quelle dubbie chiede una prova al Tester.</li>
                        <li><strong>Correttore:</strong>{" "}decide se un bug è abbastanza piccolo da correggerlo, e scrive il motivo in tutti e due i casi.</li>
                        <li><strong>Qualità:</strong>{" "}leggibilità, duplicazioni e complessità, filtrando gli avvisi di Ruff che contano davvero.</li>
                        <li><strong>Redattore:</strong>{" "}raggruppa e scrive i commenti sulla PR, in italiano e con la prova accanto.</li>
                        <li><strong>Documentazione:</strong>{" "}controlla che commenti e README siano ancora allineati al codice.</li>
                    </ul>

                    <h3>Agenti che decidono davvero</h3>
                    <p>
                        Una catena di prompt in fila non è un sistema di agenti. Il mio criterio è questo: un agente
                        fa una scelta vera quando il suo risultato cambia cosa succede dopo, cioè che strada prende il
                        sistema, che strumento usa o se ripetere un passaggio. In CrewAI lo ottengo così:
                    </p>
                    <ul>
                        <li><strong>Scelta degli strumenti:</strong>{" "}ogni agente ragiona, agisce e osserva il risultato, e decide da solo cosa chiamare e quando fermarsi.</li>
                        <li><strong>Decisioni che guidano il flusso:</strong>{" "}il piano del Coordinatore e il verdetto del Giudice escono come dati strutturati (Pydantic), e un router del Flow sceglie il ramo da seguire.</li>
                        <li><strong>Cicli:</strong>{" "}il Giudice può rimandare indietro un sospetto, il Tester può riprovare un test.</li>
                        <li><strong>Delega:</strong>{" "}un agente può chiedere aiuto a un altro, per esempio Sicurezza che chiede una prova al Tester.</li>
                    </ul>
                    <p>
                        Perché l&apos;autonomia non giri all&apos;infinito, nel codice restano solo dei limiti fissi:
                        giri massimi per ciclo, tentativi per ogni test e chiamate al modello per revisione.
                    </p>

                    <h3>Correzioni, solo per i bug piccoli</h3>
                    <p>
                        Quando un bug è piccolo, Gotcha propone anche la correzione. &quot;Piccolo&quot; vuol dire che
                        sta in poche righe di una sola funzione e non cambia come la funzione viene usata dal resto del
                        codice. Lo decide l&apos;agente, ma due condizioni le controlla il codice rilanciando i test in
                        sandbox: il test che dimostrava il bug ora deve passare, e tutti i test già esistenti devono
                        continuare a passare. Se una delle due fallisce, la correzione non esce, anche se l&apos;agente
                        era convinto.
                    </p>
                    <p>
                        La correzione non viene mai applicata da sola: compare sulla PR come{" "}
                        <em>suggested change</em> di GitHub, e chi ha scritto il codice la accetta con un clic oppure
                        la ignora.
                    </p>

                    <h3>Il registro delle decisioni</h3>
                    <p>
                        Ogni scelta autonoma degli agenti viene registrata con il suo motivo, anche quando decidono di
                        non fare niente: il piano del Coordinatore, i sospetti scartati, i verdetti del Giudice, le
                        correzioni proposte e quelle rinunciate (&quot;tocca tre file&quot;, &quot;con la correzione
                        falliscono due test&quot;). Lo scrive il codice del Flow, non un agente, così non può essere
                        dimenticato. Sulla PR ne arriva un riassunto, nella dashboard c&apos;è per intero.
                    </p>

                    <h3>Architettura</h3>
                    <ul>
                        <li><strong>Un solo motore di revisione</strong>{" "}(un Flow di CrewAI con i suoi agenti), usato in due modi: in automatico dentro la GitHub Action a ogni PR, e a mano dalla dashboard.</li>
                        <li><strong>Sandbox Docker</strong>{" "}senza rete, con limiti di tempo e memoria, perché il Tester esegue codice che non è mio. Lo stesso container gira sul Mac e su GitHub Actions.</li>
                        <li><strong>Un modello per agente:</strong>{" "}ogni agente può usare un servizio diverso (OpenRouter, Groq, Gemini, Mistral) per distribuire i limiti dei piani gratuiti, scelto da un unico file di configurazione. Per sviluppare uso Ollama in locale, con un modello da 8 miliardi di parametri.</li>
                        <li><strong>Backend FastAPI</strong>{" "}e <strong>dashboard React</strong>{" "}con storico delle revisioni, revisione in diretta, statistiche (compresi i commenti accettati o rifiutati dagli sviluppatori) e avvio manuale.</li>
                        <li><strong>Tutto gratuito:</strong>{" "}modelli con piani free o locali, GitHub Actions, SQLite. Si avvia con un solo comando grazie a Docker Compose.</li>
                    </ul>

                    <h3>A che punto sono</h3>
                    <p>
                        I primi tre agenti lavorano già insieme da riga di comando, su piccoli progetti Python di prova:
                        l&apos;Analista cerca i sospetti, il Tester scrive un test e lo esegue nella sandbox Docker senza
                        rete, il Giudice decide se la prova vale.
                    </p>
                    <p>
                        Ci sono arrivato partendo da un esperimento, che ha confermato il punto di partenza: ho fatto valutare lo stesso testo a tre versioni
                        di un agente controllore, tre volte ciascuna, cambiando solo le istruzioni. Cambiare il
                        carattere dell&apos;agente da &quot;critico&quot; a &quot;entusiasta&quot; non sposta il
                        giudizio; dargli criteri precisi lo abbassa di poco, e il modello non li applica in modo
                        coerente. Un controllore fatto solo di istruzioni non è affidabile. Per questo in Gotcha il
                        controllo passa dai test, che danno una risposta verificabile.
                    </p>
                    <p>
                        Il prossimo traguardo è far scegliere agli agenti la strada della revisione, che oggi è fissa
                        nel codice. Poi arrivano gli altri agenti uno alla volta, la GitHub Action e la dashboard.
                    </p>

                    <h3>Limiti dichiarati</h3>
                    <p>
                        Gotcha usa modelli linguistici con piani gratuiti, che possono conservare i dati inviati: per
                        questo lo provo solo su codice di esempio o già pubblico, mai su codice privato. Per ora è
                        pensato per progetti Python.
                    </p>
                </div>
            );
        },
    },
    {
        id: "apebee",
        group: "lavori",
        lead: "Negozio online di Beyblade X e carte collezionabili importati dal Giappone, che il cliente gestisce da un foglio Google.",
        category: "E-Commerce",
        title: "ApeBee Store",
        src: "/assets/projects-screenshots/apebee/apebee.webp",
        live: "https://www.apebeestore.com",
        github: "https://github.com/darioeliaaa/APEBEESTORE-sito",
        skills: {
            frontend: ["Next.js", "React", "TypeScript", "Vercel"],
            backend: ["Google Sheets API", "Google Apps Script", "Google Drive"],
        },
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Negozio online di Beyblade X e carte collezionabili importati dal Giappone, che il cliente
                        gestisce da un foglio Google.
                    </p>
                    <p>
                        Ho realizzato l&apos;e-commerce di ApeBee Store, un negozio che importa Beyblade X Takara Tomy e
                        giochi di carte dal Giappone. Il punto di partenza era semplice: chi gestisce il negozio non
                        doveva imparare un pannello nuovo. Per questo tutto parte da un foglio Google: prodotti, prezzi,
                        foto, preordini, banner e recensioni si cambiano lì e il sito si aggiorna da solo.
                    </p>

                    <h3>Cosa fa il sito</h3>
                    <ul>
                        <li><strong>Catalogo:</strong>{" "}prodotti divisi per linea, con filtri, ordinamento, ricerca e una scheda per ogni prodotto.</li>
                        <li><strong>Ordini:</strong>{" "}carrello e ordine con consegna in Italia, in Europa, nel resto del mondo o a mano. L&apos;ordine arriva nel foglio, il cliente riceve un&apos;email con il link al riepilogo e la conversazione continua su WhatsApp.</li>
                        <li><strong>Preordini:</strong>{" "}pagina dedicata con data d&apos;uscita, per le novità ancora da uscire.</li>
                        <li><strong>Riscatti:</strong>{" "}i codici premio dell&apos;app si riscattano direttamente nell&apos;ordine.</li>
                        <li><strong>Recensioni:</strong>{" "}i clienti lasciano la recensione con una foto. La foto viene rimpicciolita nel browser e salvata su Google Drive, e la recensione compare solo dopo l&apos;approvazione.</li>
                        <li><strong>Due lingue:</strong>{" "}italiano e inglese, con gli indirizzi tradotti (<code>/catalogo</code> → <code>/en/catalogue</code>).</li>
                        <li><strong>Tema chiaro e scuro.</strong></li>
                    </ul>

                    <h3>Architettura e stack</h3>
                    <ul>
                        <li><strong>Frontend:</strong>{" "}Next.js (App Router) con pagine generate in anticipo e aggiornate ogni 5 minuti, così il sito è veloce ma mostra sempre i dati del foglio. Online su Vercel con dominio personalizzato.</li>
                        <li><strong>Dati:</strong>{" "}il catalogo si legge dal foglio Google con un account di servizio in sola lettura. Una pagina di controllo protetta segnala le righe scritte male prima che finiscano sul sito.</li>
                        <li><strong>Ordini e recensioni:</strong>{" "}passano da un&apos;API del sito che controlla i dati e blocca i bot, poi arrivano a uno script Google Apps Script che li scrive nel foglio e manda le email.</li>
                        <li><strong>SEO:</strong>{" "}dati strutturati per prodotti, negozio e FAQ, sitemap con le due lingue, hreflang e anteprime per i social.</li>
                        <li><strong>Controlli sul server:</strong>{" "}ogni ordine viene ricontrollato con il catalogo del momento, e c&apos;è un limite agli invii ripetuti dallo stesso indirizzo.</li>
                    </ul>
                </div>
            );
        },
    },
    {
        id: "ohima",
        group: "lavori",
        lead: "Il sito di una pizzeria vera, dove ogni pizza del menu è disegnata dal codice a partire dai suoi ingredienti.",
        category: "Sito web per una pizzeria",
        title: "Ohimà Che Pizza!",
        src: "/assets/projects-screenshots/ohimachepizza/home.webp",
        live: "https://www.ohimachepizza.it",
        github: "https://github.com/darioeliaaa/ohima-che-pizza",
        skills: {
            frontend: ["Angular", "TypeScript", "HTML/CSS", "Vercel"],
            backend: [],
        },
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Il sito di una pizzeria vera, dove ogni pizza del menu è disegnata dal codice a partire dai suoi
                        ingredienti.
                    </p>
                    <p>
                        Ohimà Che Pizza! è un cliente vero, e il sito è online su ohimachepizza.it. Chi lo apre trova
                        quello che cerca da una pizzeria: cosa si mangia, quanto costa e dove si trova.
                    </p>

                    <h3>Cosa trova chi lo visita</h3>
                    <ul>
                        <li><strong>Una pizza che nasce mentre scorri:</strong>{" "}la sezione resta ferma sullo schermo e la pizza si prepara davanti a te, dall&apos;impasto al forno.</li>
                        <li><strong>Il menu completo:</strong>{" "}diviso in sei categorie, con una ricerca per ingrediente che funziona anche se scrivi senza accenti.</li>
                        <li><strong>Le pizze disegnate:</strong>{" "}al posto delle foto c&apos;è un disegno generato dagli ingredienti scritti nel menu.</li>
                        <li><strong>Una versione pensata per il telefono:</strong>{" "}con la sua barra di navigazione in basso, a portata di pollice.</li>
                    </ul>

                    <h3>Com&apos;è fatto</h3>
                    <p>
                        È tutto front-end: Angular e TypeScript, pubblicato su Vercel. Il menu sta in un file del sito,
                        quindi non ci sono server o database da mantenere.
                    </p>
                </div>
            );
        },
    },
    {
        id: "moneymind",
        group: "universitari",
        lead: "Un'app per tenere in ordine i soldi di ogni giorno e provare a investire senza rischiare, con quotazioni reali.",
        category: "Finanza Personale & Trading",
        title: "MoneyMind",
        src: "/assets/projects-screenshots/moneyMind/home.webp",
        skills: {
            frontend: [
                "Angular",
                "TypeScript",
                "HTML/CSS",
            ],
            backend: [
                "Java",
                "Spring Boot",
                "PostgreSQL",
            ],
        },
        live: "#",
        github: "https://github.com/darioeliaaa/PROG-WEB",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Un&apos;app per tenere in ordine i soldi di ogni giorno e provare a investire senza rischiare, con quotazioni reali.
                    </p>
                    <p>
                        Progetto universitario di gruppo, in quattro: l&apos;ho avviato io a
                        novembre 2025 e ho firmato 469 dei 740 commit. Ho scritto il simulatore di
                        compravendita con il prezzo medio di carico, la cache delle notizie e gran
                        parte del frontend Angular; accesso, quotazioni e trasferimenti tra wallet
                        li hanno fatti i miei compagni. A ottobre 2026 ho ridisegnato da capo tutta
                        l&apos;interfaccia, senza toccare le funzionalità. Le schermate mostrano dati
                        dimostrativi, non conti reali.
                    </p>

                    <h3>Il nuovo design: la stampa di sicurezza</h3>
                    <ul>
                        <li><strong>L&apos;identità viene dalle banconote:</strong> rosette guilloché sulle schede dei saldi, filo iridescente e microtesto. Le rosette non sono immagini: sono curve polari sovrapposte, calcolate in codice e disegnate in SVG.</li>
                        <li><strong>Un sistema di variabili CSS:</strong> carta verde-grigia, inchiostro scuro, un gradiente iridescente solo dove conta (saldi, wallet, accesso) e due colori per guadagno e perdita.</li>
                        <li><strong>Tipografia:</strong> Anybody per i titoli, Hanken Grotesk per il testo e Martian Mono per numeri ed etichette.</li>
                        <li><strong>Grafici su misura:</strong> Chart.js con font, colori e tooltip comuni a tutta l&apos;app; il grafico del titolo è il widget di TradingView ricolorato con la palette di MoneyMind.</li>
                        <li><strong>Desktop e telefono:</strong> barra laterale su schermo grande, barra a pillola in basso sul telefono, tabelle e grafici che non spingono mai la pagina oltre lo schermo.</li>
                    </ul>

                    <h3>Cosa fa</h3>
                    <ul>
                        <li><strong>Budget e movimenti:</strong> entrate e uscite per categoria, mese per mese, con riepilogo, ciambelle e andamento annuale.</li>
                        <li><strong>Wallet condivisi:</strong> conti in comune a cui si entra con un codice di invito, con budget mensile per membro e limite di prelievo.</li>
                        <li><strong>Market:</strong> quotazioni reali di azioni, ETF e crypto (Finnhub) e notizie finanziarie (NewsAPI).</li>
                        <li><strong>Trading simulato:</strong> acquisto e vendita con calcolo del prezzo medio di carico; il portafoglio mostra profitti, perdite e allocazione.</li>
                    </ul>

                    <h3>La mia parte, dietro le quinte</h3>
                    <ul>
                        <li><strong>Compravendita in un&apos;unica transazione:</strong> ogni acquisto o vendita aggiorna la posizione, il totale investito e il movimento di cassa dentro una sola <code>@Transactional</code>: o riesce tutto o non cambia niente. Il prezzo medio di carico si ricalcola a ogni acquisto.</li>
                        <li><strong>Cache delle notizie:</strong> <code>@Cacheable</code> con <code>@Scheduled</code> ogni 30 minuti, così la chiamata a NewsAPI parte al massimo una volta ogni mezz&apos;ora e il piano gratuito basta.</li>
                        <li><strong>Frontend Angular:</strong> componenti standalone e senza Zone.js, servizi con HttpClient, tutta la parte grafica e i grafici.</li>
                    </ul>
                    <p>
                        <strong>Onestà sui limiti:</strong> è una demo universitaria. Le API sono volutamente aperte
                        (lo dice anche il README) e gli importi sono in <code>double</code>: per portarla in produzione
                        servirebbero autenticazione con token e <code>BigDecimal</code>.
                    </p>
                </div>
            );
        },
    },
    {
        id: "tripify",
        group: "universitari",
        lead: "Piattaforma enterprise per la gestione dei viaggi e delle prenotazioni, sviluppata in team.",
        category: "Enterprise Travel App",
        title: "Tripify",
        src: "/assets/projects-screenshots/tripify/cover.webp",
        skills: {
            frontend: [
                "Kotlin",
                "Jetpack Compose",
                "Android Studio",
            ],
            backend: [
                "Java",
                "Spring Boot",
                "PostgreSQL",
                "Docker",
                "Keycloak",
                "RabbitMQ",
                "Cloudflare",
            ],
        },
        live: "#",
        github: "https://github.com/Matteoiazz/Enterprise-Project",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Piattaforma enterprise per la gestione dei viaggi e delle prenotazioni, sviluppata in team.
                    </p>
                    <p>
                        Progetto universitario enterprise realizzato tra aprile e settembre collaborando in un team di 4 persone. Tripify offre un'esperienza completa per la pianificazione e l'organizzazione di itinerari complessi, con un backend a microservizi e un client mobile nativo.
                    </p>

                    <h3>Backend a Microservizi</h3>
                    <ul>
                        <li><strong>Servizi:</strong> Spring Boot su Java 17 e Maven, con Spring Cloud Gateway come unico punto d'ingresso verso i client.</li>
                        <li><strong>Dati:</strong> Spring Data JPA su PostgreSQL per entità relazionali complesse (voli, hotel, prenotazioni, utenti).</li>
                        <li><strong>Sicurezza:</strong> OAuth2/OIDC con Keycloak come authorization server, per l'autenticazione centralizzata di tutti i servizi.</li>
                        <li><strong>Comunicazione:</strong> REST sincrono via Feign, messaggistica asincrona con RabbitMQ e aggiornamenti realtime via WebSocket/STOMP.</li>
                        <li><strong>Infrastruttura:</strong> containerizzato con Docker Compose ed esposto in HTTPS tramite tunnel Cloudflare.</li>
                    </ul>

                    <h3>Client Mobile Nativo</h3>
                    <p>
                        App Android nativa in Kotlin e Jetpack Compose, con Retrofit/OkHttp verso il gateway, AppAuth per il login OIDC e DataStore per la persistenza locale di preferenze e token.
                    </p>

                    <h3>Sviluppo in Team</h3>
                    <p>
                        Lavorare in un gruppo di 4 ha richiesto una forte coordinazione, un flusso Git ben strutturato e una rigorosa suddivisione dei task tra backend, mobile e infrastruttura.
                    </p>
                </div>
            );
        },
    },
    {
        id: "wavely",
        group: "universitari",
        lead: "Un’applicazione desktop per ascoltare musica, con un’interfaccia costruita da zero in JavaFX.",
        category: "Streaming Musicale",
        title: "Wave.ly",
        src: "/assets/projects-screenshots/wave.ly/home.webp",
        skills: {
            frontend: [
                "JavaFX",
            ],
            backend: [
                "Java",
                "SQLite",
            ],
        },
        live: "#",
        github: "https://github.com/darioeliaaa",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Un’applicazione desktop per ascoltare musica, con un’interfaccia costruita da zero in JavaFX.
                    </p>
                    <p>
                        Wave.ly consente di esplorare album, artisti e playlist, e si tinge del colore della copertina che sta suonando.
                    </p>

                    <h3>Funzionalità Sviluppate</h3>
                    <ul>
                        <li>Lettore a schermo intero con vinile animato, spettro audio in tempo reale e testo che scorre col brano.</li>
                        <li>Coda riordinabile con il trascinamento, riproduzione casuale e ripetizione di brano o lista.</li>
                        <li>Ricerca istantanea di brani, album e artisti, con risultati raggruppati.</li>
                        <li>Statistiche d'ascolto ed equalizzatore a 10 bande con preset.</li>
                        <li>Account e preferenze su SQLite, con password e codice di recupero cifrati.</li>
                    </ul>
                </div>
            );
        },
    },
    {
        id: "bulloneco",
        group: "universitari",
        lead: "Gestionale desktop per ottimizzare il magazzino e le operazioni di una ferramenta.",
        category: "Gestionale Ferramenta",
        title: "Bullone&Co",
        src: "/assets/projects-screenshots/bulloneeco/home.webp",
        skills: {
            frontend: [
                "JavaFX",
                "HTML/CSS",
            ],
            backend: [
                "Java",
                "SQLite",
            ],
        },
        live: "#",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Gestionale desktop per ottimizzare il magazzino e le operazioni di una ferramenta.
                    </p>
                    <p>
                        Una sfida che mi ha permesso di mettere in pratica concetti avanzati di ingegneria del software e design pattern architetturali per garantire massima scalabilità.
                    </p>

                    <h3>UI/UX & Pattern</h3>
                    <p>
                        <strong>Architettura a Livelli:</strong> Struttura solida basata sulla separazione tra strato Dati (DAO), Logica di Business (Service) e Presentazione (Controller).
                    </p>
                    <p>
                        <strong>Pattern Strategy:</strong> Utilizzato per il calcolo dinamico del valore del magazzino, scambiando a runtime algoritmi di pricing e svalutazione temporale.
                    </p>
                    <p>
                        <strong>Interfaccia:</strong> Estetica da officina, con catalogo a scaffali, cassetta di prenotazione e report del magazzino con KPI aggiornati live.
                    </p>
                </div>
            );
        },
    },
    {
        id: "portfolio",
        group: "lavori",
        lead: "Il mio biglietto da visita digitale, alla seconda versione: si apre con un MacBook in 3D che ti saluta.",
        category: "Portfolio Personale",
        title: "Dario Elia - Portfolio",
        src: "/assets/projects-screenshots/portfolio/v2-home.webp",
        live: "https://www.darioelia.it",
        github: "https://github.com/darioeliaaa/portfolio-2026",
        skills: {
            frontend: ["TypeScript", "Next.js", "Three.js", "GSAP"],
            backend: [],
        },
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Il mio biglietto da visita digitale, alla seconda versione.
                    </p>
                    <p>
                        La seconda versione (ottobre 2026) è rifatta da zero in Next.js e TypeScript, con CSS su
                        misura e un impianto editoriale a colonne. All&apos;apertura un MacBook Air M4 scrive
                        &quot;ciao&quot; sullo schermo e si sistema al centro della prima schermata; scorrendo si
                        arriva subito alle competenze.
                    </p>

                    <h3>Cosa c&apos;è dentro</h3>
                    <ul>
                        <li><strong>Scena 3D generata da codice:</strong>{" "}il MacBook è costruito con le primitive di Three.js, tasto per tasto, nessun modello scaricato. Dopo l&apos;intro la scena è ferma e si ridisegna solo quando serve.</li>
                        <li><strong>Scroll fluido:</strong>{" "}GSAP ScrollTrigger e Lenis per le animazioni delle sezioni.</li>
                        <li><strong>Progetti in tre gruppi:</strong> universitari, lavori e dimostrativi, ognuno con la galleria delle schermate.</li>
                        <li><strong>Il resto:</strong> form contatti con validazione sul server, tema chiaro e scuro, pagina CV, sitemap, dati strutturati e immagini di anteprima generate.</li>
                    </ul>

                    <h3>La prima versione</h3>
                    <p>
                        Non era solo un semplice contenitore di informazioni, ma la dimostrazione pratica della mia
                        cura per il frontend: dalla tastiera 3D interattiva, dove ogni tasto era una tecnologia,
                        all&apos;adattabilità responsiva con Tailwind CSS.
                    </p>
                    <p>
                        Partiva dal template open source di Naresh Khatri, che ho riscritto e personalizzato: sezioni,
                        gallerie, form contatti, CV e SEO. La tastiera 3D era una scena Spline: l&apos;ho riscritta
                        da zero in Three.js, con 37 tasti generati da codice, uno per ogni tecnologia che uso o che ho
                        studiato. Le schermate della galleria qui sopra sono della versione attuale; il codice della
                        prima è ancora su{" "}
                        <a href="https://github.com/darioeliaaa/Dario-portfolio" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                        .
                    </p>
                </div>
            );
        },
    },
    {
        id: "ottone",
        group: "dimostrativi",
        lead: "Atelier di telai da bicicletta su misura, con un configuratore 3D che ricostruisce la geometria vera a ogni taglia.",
        category: "E-Commerce Avanzato · Case Study",
        title: "Ottone — Telai a Novi Ligure",
        src: "/assets/projects-screenshots/ottone/ottone.webp",
        skills: {
            frontend: [
                "Angular",
                "TypeScript",
                "Three.js",
            ],
            backend: ["Angular SSR", "Express"],
        },
        live: "https://ottone-telai.vercel.app",
        github: "https://github.com/darioeliaaa/ottone-telai",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Atelier di telai da bicicletta su misura, con un configuratore 3D che
                        ricostruisce la geometria vera a ogni taglia.
                    </p>
                    <p>
                        Un case study personale, non un incarico commissionato: la fascia
                        &quot;E-Commerce Avanzato&quot; dei miei servizi, quella dove doveva
                        succedere qualcosa che i tre progetti precedenti non avevano ancora
                        mostrato. Un telaista di Novi Ligure — il paese di Coppi, non a caso —
                        che vende telai in acciaio brasati a mano. L&apos;idea di partenza era
                        smettere di far finta: la maggior parte dei &quot;configuratori 3D&quot;
                        cambia una texture su un modello fisso. Qui il telaio{" "}
                        <strong>non esiste finché non scegli la taglia</strong> — i tubi sono
                        cilindri disegnati fra punti calcolati dalle quote reali (stack, reach,
                        angolo sterzo, carro), quindi passare dalla 48 alla 60 allunga e alza la
                        bici sul serio, non la scala.
                    </p>

                    <h3>Un telaio è geometria, non un modello</h3>
                    <ul>
                        <li><strong>Motore di geometria condiviso:</strong> una funzione converte le quote da telaista (stack, reach, angoli, carro) in punti 3D, e la stessa funzione disegna sia il telaio in Three.js nel configuratore sia il profilo SVG piatto usato in catalogo — cambiando taglia le differenze si vedono davvero, sui due lati.</li>
                        <li><strong>Vista esplosa:</strong> i tubi si allontanano dai giunti per mostrare la brasatura, il mestiere che dà il nome all&apos;officina.</li>
                        <li><strong>Disponibilità reale:</strong> non un flag sì/no sul prodotto — dipende dalla combinazione tubo × taglia × modello. L&apos;inox non si brasa sui telai da pista, e la riga si disattiva col motivo scritto, non con un generico &quot;non disponibile&quot;.</li>
                    </ul>

                    <h3>Un Web Worker per la taglia, IndexedDB per il carrello</h3>
                    <ul>
                        <li><strong>Calcolo della taglia su un thread a parte:</strong> un Web Worker vero riceve statura, cavallo e apertura braccia e restituisce la taglia consigliata; in SSR/prerendering — dove i Worker non esistono — la stessa funzione pura gira in linea, così il risultato non può divergere fra le due strade.</li>
                        <li><strong>Carrello su IndexedDB</strong> invece di localStorage: dentro finiscono configurazioni intere (tubi, colore, giunti, extra), non una stringa da serializzare a mano.</li>
                        <li><strong>Proforma PDF generata nel browser</strong> con pdf-lib, per l&apos;area rivenditori: intestazione, righe, IVA, totale, scaricata al momento — nessun server coinvolto.</li>
                        <li><strong>Configurazione nell&apos;URL:</strong> ogni scelta si scrive nella query string, il link riapre il telaio esattamente com&apos;era lasciato.</li>
                    </ul>

                    <h3>Sotto il cofano</h3>
                    <p>
                        <strong>Angular 22</strong> standalone e zoneless, <strong>SSR con
                        prerendering</strong> di tutte e 15 le pagine, sitemap e robots.txt
                        generati leggendo la build reale. Comparse allo scroll in CSS puro
                        (<code>animation-timeline: view()</code>), niente libreria di
                        animazione. Zero fotografie: ogni telaio, in 3D o in SVG, è disegnato
                        dalle sue quote.
                    </p>
                </div>
            );
        },
    },
    {
        id: "piccantomane",
        group: "dimostrativi",
        lead: "E-commerce completo per un produttore di salse piccanti calabresi.",
        category: "E-Commerce · Case Study",
        title: "Piccantomane",
        src: "/assets/projects-screenshots/piccantomane/piccantomane.webp",
        skills: {
            frontend: [
                "Angular",
                "TypeScript",
                "Three.js",
                "GLSL",
            ],
            backend: ["Angular SSR", "Express"],
        },
        live: "https://piccantemane.vercel.app",
        github: "https://github.com/darioeliaaa/piccantemane",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        E-commerce completo per un produttore di salse piccanti calabresi.
                    </p>
                    <p>
                        Un case study personale, non un incarico commissionato: la fascia
                        &quot;E-Commerce Base&quot; dei miei servizi, con dentro il 3D vero.
                        L&apos;idea di partenza era scappare dall&apos;estetica da e-shop
                        gourmet — bottiglia fotografata in controluce, fondo bianco, tre
                        peperoncini come indicatore di piccantezza — e trattare ogni salsa
                        come una <strong>sostanza da classificare</strong>: classe di rischio
                        in etichetta, gradi Scoville reali, scheda di sicurezza.
                    </p>

                    <h3>Il 3D, non finto</h3>
                    <ul>
                        <li><strong>Bottiglia interattiva in Three.js:</strong> geometria costruita a runtime con <code>LatheGeometry</code> da un profilo disegnato a mano — nessun modello scaricato — vetro con <code>transmission</code> fisica e riflessi da ambiente PBR. Si trascina per ruotarla, gira da sola quando è ferma.</li>
                        <li><strong>Etichetta come texture:</strong> disegnata su <code>&lt;canvas&gt;</code> mentre la pagina gira e avvolta sulla bottiglia, con la stessa composizione grafica della versione piatta usata nel catalogo.</li>
                        <li><strong>Sfondo a fuoco in GLSL:</strong> uno shader scritto a mano (fbm su rumore a valore, cinque ottave), non un video di fiamme preso da uno stock.</li>
                    </ul>

                    <h3>L&apos;e-commerce sotto</h3>
                    <ul>
                        <li><strong>Catalogo</strong> di 12 salse su quattro linee, filtrabile e ordinabile per piccantezza, con formati e prezzi diversi per prodotto.</li>
                        <li><strong>Carrello persistente:</strong> signal Angular specchiati in <code>localStorage</code>, ma letti solo dopo l&apos;idratazione — altrimenti l&apos;HTML del client non combacia con quello prerenderizzato dal server.</li>
                        <li><strong>Checkout completo</strong> con Reactive Forms e validazione vera (carta, CAP, email). Il pagamento è dichiaratamente simulato: la logica è pronta, manca solo il gateway.</li>
                        <li><strong>Pannello ordini</strong> per il negoziante, filtrabile per stato, con tracking — la voce &quot;gestione ordini&quot; del servizio, resa visibile invece che promessa.</li>
                    </ul>

                    <h3>Due dati di piccantezza, non stelline</h3>
                    <p>
                        Un <strong>manometro Scoville</strong> su scala logaritmica — lineare,
                        la salsa più dolce e la più estrema finirebbero a un millimetro di
                        distanza sullo stesso ago — e un <strong>diamante di degustazione</strong>
                        che riprende la geometria del diamante di classificazione delle
                        sostanze chimiche, riletto come scheda di gusto: aroma, acidità,
                        persistenza.
                    </p>

                    <h3>Sotto il cofano</h3>
                    <p>
                        <strong>Angular 22</strong> standalone e zoneless, <strong>SSR con
                        prerendering</strong> di tutte e 20 le pagine, sitemap e robots.txt
                        generati leggendo la build reale. Zero fotografie in tutto il sito:
                        bottiglie, manometro e diamante sono disegnati o generati.
                    </p>
                </div>
            );
        },
    },
    {
        id: "sidero",
        group: "dimostrativi",
        lead: "Sito aziendale bilingue per una cantina vitivinicola con vocazione all'export.",
        category: "Sito Aziendale · Case Study",
        title: "Sìdero — Cantina in Cirò",
        src: "/assets/projects-screenshots/sidero/sidero.webp",
        skills: {
            frontend: [
                "Angular",
                "TypeScript",
                "HTML/CSS",
            ],
            backend: ["Angular SSR", "Express"],
        },
        live: "https://sidero-cantina.vercel.app",
        github: "https://github.com/darioeliaaa/sidero-cantina",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Sito aziendale bilingue per una cantina vitivinicola con
                        vocazione all&apos;export.
                    </p>
                    <p>
                        Un case study personale, non un incarico commissionato: la fascia
                        &quot;Sito Aziendale&quot; dei miei servizi. Il punto non era fare
                        l&apos;ennesima brochure di vino — foto di vigneto al tramonto,
                        serif dorato, &quot;la nostra passione dal 1968&quot; — ma un
                        <strong> archivio</strong>: ogni vino è una scheda catalogata, ogni
                        parcella una voce con i suoi dati, il territorio una sezione
                        stratigrafica. Carta di calce, inchiostro ferroso, righe sottili
                        come su una tavola catastale.
                    </p>

                    <h3>Il colore lo decide il vino</h3>
                    <p>
                        L&apos;unico colore forte del sito è il vino stesso: una variabile
                        CSS cambia da una scheda all&apos;altra — rubino, buccia di cipolla,
                        oro paglierino, granato — e con lei si tingono testata, tacche del
                        profilo e bordi dei campi. Quattro etichette, quattro pagine che
                        sembrano quattro posti diversi, con un foglio di stile solo.
                    </p>
                    <p>
                        Nessuna fotografia in tutto il sito: la mappa delle sei parcelle, la
                        sezione del suolo fino a tre metri, la ruota dell&apos;anno in vigna
                        e lo schema stradale sono <strong>SVG disegnati a mano</strong>.
                    </p>

                    <h3>Multilingua, non &quot;tradotto&quot;</h3>
                    <ul>
                        <li><strong>Slug diversi per lingua:</strong> <code>/it/vini</code> e <code>/en/wines</code> sono due URL distinti e indicizzabili, con hreflang e x-default; il selettore lingua resta sulla stessa pagina invece di rimbalzare in home.</li>
                        <li><strong>Contenuti diversi, non traduzioni:</strong> la pagina Distribuzione in italiano parla a un ristorante — cartoni da sei, consegna in settimana, agente di zona. In inglese parla a un importatore — pallet interi, Incoterms, e-AD, esclusiva di territorio. Due pubblici, due domande diverse.</li>
                        <li><strong>Anche i title:</strong> in inglese le schede vino puntano su &quot;Gaglioppo from Cirò, Calabria&quot;, non sulla denominazione italiana per esteso che in inglese non cerca nessuno.</li>
                    </ul>

                    <h3>Architettura</h3>
                    <ul>
                        <li><strong>Angular 22</strong> standalone e zoneless, due alberi di route (uno per lingua): dieci componenti coprono <strong>trenta indirizzi</strong>.</li>
                        <li><strong>SSR e prerendering</strong> di tutte e 30 le pagine, schede vino e articoli inclusi, generati da <code>getPrerenderParams</code>.</li>
                        <li><strong>Sitemap e robots.txt generati dalla build</strong>, leggendo le pagine appena prerenderizzate: non possono divergere dal sito reale.</li>
                        <li><strong>Form B2B</strong> che mostra il payload JSON pronto per un webhook verso Airtable o HubSpot, con la lingua della richiesta già dentro — il commerciale deve sapere in che lingua richiamare.</li>
                    </ul>

                    <h3>SEO</h3>
                    <p>
                        Title e description per pagina e per lingua, canonical e hreflang
                        reciproci, structured data schema.org <code>Winery</code> con
                        indirizzo, coordinate e orari, e redirect 308 dalla root alla lingua
                        predefinita gestito lato server. Azienda, dati e contatti sono di
                        fantasia.
                    </p>
                </div>
            );
        },
    },
    {
        id: "pelaggi",
        group: "dimostrativi",
        lead: "Sito vetrina per un'azienda agricola con frantoio di proprietà.",
        category: "Sito Vetrina · Case Study",
        title: "Azienda Agricola",
        src: "/assets/projects-screenshots/pelaggi/home.webp",
        skills: {
            frontend: [
                "Angular",
                "TypeScript",
                "HTML/CSS",
            ],
            backend: ["Angular SSR", "Express"],
        },
        live: "https://sito-pelaggi.vercel.app",
        github: "https://github.com/darioeliaaa/sitoAziendaAgricola",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Sito vetrina per un&apos;azienda agricola con frantoio di proprietà.
                    </p>
                    <p>
                        Un case study personale, non un incarico commissionato: l&apos;ho
                        costruito per mettere alla prova il rendering server-side di Angular
                        su un sito dove la SEO locale è tutto, con un&apos;identità da marchio
                        vero. I contatti, i prezzi e i dati aziendali nella demo sono
                        volutamente dei segnaposto.
                    </p>

                    <h3>Identità visiva</h3>
                    <ul>
                        <li><strong>La palette dell&apos;invaiatura:</strong> i colori dell&apos;oliva che matura (verde acerbo, paglia, violaceo, nero) diventano i blocchi colorati delle sezioni, tutti come variabili CSS.</li>
                        <li><strong>Tipografia:</strong> Caprasimo per i titoli, Figtree per il testo e Red Hat Mono per etichette, orari e valori di laboratorio.</li>
                        <li><strong>Illustrazioni in SVG:</strong> bottiglia, latte, un rametto con le olive che cambiano colore dalla base alla punta e bollini che girano, tutti componenti Angular. Nessuna immagine da scaricare e nitide a ogni risoluzione.</li>
                    </ul>

                    <h3>Architettura</h3>
                    <ul>
                        <li><strong>Angular 21</strong> con componenti standalone, senza Zone.js e con i signal per lo stato, su quattro pagine (Home, Frantoio, Chi Siamo, Contatti).</li>
                        <li><strong>SSR e prerendering:</strong> <code>@angular/ssr</code> su Express, con tutte le rotte generate staticamente in fase di build e l&apos;idratazione lato client.</li>
                        <li><strong>Parti interattive:</strong> la scheda di assaggio delle tre varietà (fruttato, amaro e piccante su scala 0–10, navigabile anche da tastiera), il calendario dell&apos;uliveto che si apre sul mese corrente e la scheda analitica confrontata con i limiti di legge.</li>
                        <li><strong>Form reattivi:</strong> il modulo contatti cambia campi in base alla richiesta (ordine, visita, molitura) e arriva già compilato dai bottoni &quot;Ordina&quot; del sito, tramite i parametri dell&apos;URL.</li>
                    </ul>

                    <h3>SEO locale</h3>
                    <p>
                        Il punto dell&apos;esercizio: un title per ogni pagina e meta description
                        scritti attorno alla query che conta davvero (&quot;olio extravergine a Strongoli&quot;),
                        Open Graph per l&apos;anteprima su WhatsApp e Instagram, <code>lang=&quot;it&quot;</code>,
                        theme-color per la barra del browser su mobile e HTML già renderizzato
                        alla prima richiesta, senza aspettare il JavaScript.
                    </p>
                </div>
            );
        },
    },
    {
        id: "trediciTattoo",
        group: "dimostrativi",
        lead: "Sito vetrina multi-pagina per uno studio di tatuaggi indipendente.",
        category: "Sito Vetrina · Case Study",
        title: "TREDICI — Studio di Tatuaggi",
        src: "/assets/projects-screenshots/trediciTattoo/trediciTattoo.webp",
        skills: {
            frontend: [
                "Angular",
                "TypeScript",
                "HTML/CSS",
            ],
            backend: ["Angular SSR", "Express"],
        },
        live: "https://tredici-tattoo.vercel.app",
        github: "https://github.com/darioeliaaa/tredici-tattoo",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Sito vetrina multi-pagina per uno studio di tatuaggi indipendente.
                    </p>
                    <p>
                        Un case study personale, non un incarico commissionato: la fascia
                        &quot;Sito Vetrina&quot; dei miei servizi, portata al limite. Il punto
                        di partenza non era una griglia di card qualunque ma un vero foglio
                        flash da studio — carta chiara, inchiostro nero, un solo colore
                        d&apos;accento: il viola da stencil transfer, quello del ricalco
                        sulla pelle prima di tatuare.
                    </p>

                    <h3>Un&apos;estetica fuori dagli schemi</h3>
                    <ul>
                        <li><strong>Foglio flash vero:</strong> i 12 pezzi disponibili sono card in stile flash sheet, con icone disegnate a mano (sprite SVG) invece delle solite foto stock.</li>
                        <li><strong>Tipografia da locandina:</strong> un display serif deciso per i titoli e un monospace da macchina da scrivere per il corpo, a rompere la solita coppia sans-serif/sans-serif dei siti generati con l&apos;IA.</li>
                        <li><strong>Un solo accento cromatico:</strong> il viola stencil compare col contagocce — su carta chiara e inchiostro nero, basta e avanza.</li>
                    </ul>

                    <h3>Architettura</h3>
                    <ul>
                        <li><strong>Angular 22</strong> standalone e <strong>zoneless</strong>, con routing lazy-loaded su 6 pagine (Home, Galleria, Artisti, Stili &amp; Prezzi, Prenota, Contatti).</li>
                        <li><strong>SSR e prerendering:</strong> <code>@angular/ssr</code>, tutte le rotte generate staticamente in build — zero server Node necessario in produzione.</li>
                        <li><strong>Galleria a signal:</strong> il filtro per stile (Blackwork/Fineline/Tradizionale) è un signal, non manipolazione diretta del DOM.</li>
                        <li><strong>Prenotazione:</strong> Reactive Form con upload di riferimento immagine e validazione su artista, stile, zona del corpo e dimensione.</li>
                    </ul>

                    <h3>SEO &amp; dati locali</h3>
                    <p>
                        Ogni pagina imposta il proprio <code>title</code> e <code>description</code>
                        dal componente stesso, e nell&apos;<code>&lt;head&gt;</code> è iniettato
                        structured data schema.org (<code>TattooParlor</code>) con indirizzo e
                        orari leggibili direttamente da Google — lo stesso trattamento che
                        userei per un cliente vero con un negozio fisico da far trovare.
                    </p>
                </div>
            );
        },
    },
    {
        id: "unaNotteDiStelle",
        group: "dimostrativi",
        lead: "Landing page per un evento immaginario di osservazione astronomica.",
        category: "Landing Page · Case Study",
        title: "Una Notte di Stelle",
        src: "/assets/projects-screenshots/unaNotteDiStelle/unaNotteDiStelle.webp",
        skills: {
            frontend: [
                "Angular",
                "TypeScript",
                "HTML/CSS",
            ],
            backend: ["Angular SSR", "Express"],
        },
        live: "https://una-notte-di-stelle.vercel.app",
        github: "https://github.com/darioeliaaa/una-notte-di-stelle",
        get content() {
            return (
                <div>
                    <p className="pd-lead">
                        Landing page per un evento immaginario di osservazione astronomica.
                    </p>
                    <p>
                        Un case study personale, non un incarico commissionato: la fascia
                        &quot;Landing Page&quot; dei miei servizi, per un evento inventato di
                        osservazione delle Geminidi sul Piano di Lorica, in Sila. L&apos;idea
                        di partenza era trattare la pagina come una vera carta del cielo,
                        non l&apos;ennesima one-page a sezioni impilate.
                    </p>

                    <h3>Una pagina come una carta del cielo</h3>
                    <ul>
                        <li><strong>Cielo animato:</strong> un canvas 2D disegna a mano stelle e stelle cadenti, senza nessuna libreria di grafica di terze parti.</li>
                        <li><strong>Costellazione che si scrive:</strong> una linea SVG collega le sezioni una a una mentre scorri, invece del solito indicatore di progresso a barra.</li>
                        <li><strong>Countdown a quadrante:</strong> il conto alla rovescia è un quadrante con le tacche disegnato su misura, non l&apos;ennesimo orologio digitale copiaincollato.</li>
                    </ul>

                    <h3>Architettura</h3>
                    <ul>
                        <li><strong>Angular 22</strong> standalone e <strong>zoneless</strong>: countdown, form e animazioni di reveal allo scroll girano tutti su signal.</li>
                        <li><strong>SSR e prerendering:</strong> <code>@angular/ssr</code> genera HTML statico reale per i crawler, non una pagina vuota in attesa di JavaScript.</li>
                        <li><strong>Countdown SSR-corretto:</strong> il valore iniziale si calcola in modo sincrono nel costruttore (pura <code>Date</code>, nessun DOM), così anche l&apos;HTML pre-renderizzato mostra il numero vero.</li>
                        <li><strong>Form di prenotazione:</strong> Reactive Form per iscriversi alla serata, con validazione dei campi.</li>
                    </ul>

                    <h3>SEO</h3>
                    <p>
                        Title e description impostati via <code>Title</code>/<code>Meta</code>
                        di Angular, Open Graph per l&apos;anteprima su WhatsApp e Instagram,
                        <code>lang=&quot;it&quot;</code>, <code>robots.txt</code> e
                        <code>sitemap.xml</code> — la data e il luogo dell&apos;evento nella
                        demo sono volutamente inventati.
                    </p>
                </div>
            );
        },
    },
];

/** Ordine in cui compaiono i progetti, sulla home e nelle pagine dei singoli progetti. */
const ORDER = [
    "gotcha",
    "apebee",
    "tripify",
    "moneymind",
    "wavely",
    "bulloneco",
    "ohima",
    "portfolio",
    "ottone",
    "piccantomane",
    "sidero",
    "pelaggi",
    "trediciTattoo",
    "unaNotteDiStelle",
];
export const SORTED_PROJECTS = [...projects].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

export const GROUP_LABEL: Record<ProjectGroup, string> = {
    universitari: "Universitario",
    lavori: "Lavoro",
    dimostrativi: "Dimostrativo",
};

/** Gruppi, etichette e note in inglese. */
export const PROJECT_GROUPS_EN: Record<ProjectGroup, { label: string; note: string }> = {
    universitari: { label: "University", note: "Projects born at Unical, almost all team work: for each one I say which part is mine." },
    lavori: { label: "Client work", note: "Things I designed, built and actually put online." },
    dimostrativi: {
        label: "Showcase",
        note: "Case studies I started on my own, not commissioned: I build them to test a design idea or a technology. No client behind them; data and contacts are placeholders.",
    },
};
export const GROUP_LABEL_EN: Record<ProjectGroup, string> = {
    universitari: "University",
    lavori: "Client work",
    dimostrativi: "Showcase",
};

export const groupLabelOf = (p: Project, lang: Lang) => (lang === "en" ? GROUP_LABEL_EN : GROUP_LABEL)[p.group];
export const groupsOf = (lang: Lang) =>
    PROJECT_GROUPS.map((g) => (lang === "en" ? { id: g.id, ...PROJECT_GROUPS_EN[g.id] } : g));

/**
 * Il progetto nella lingua scelta. `translated` è false quando in inglese manca il testo
 * completo: la pagina mostra quello italiano con un avviso.
 */
export function localizeProject(p: Project, lang: Lang): Project & { translated: boolean } {
    if (lang === "it") return { ...p, translated: true };
    const en = PROJECTS_EN[p.id];
    return {
        ...p,
        title: en?.title ?? p.title,
        lead: en?.lead ?? p.lead,
        category: en?.category ?? p.category,
        content: en?.content ?? p.content,
        translated: Boolean(en?.content),
    };
}

/** La nota del gruppo, mostrata accanto allo stack: solo per i dimostrativi, che vanno spiegati. */
export const groupNoteOf = (p: Project, lang: Lang = "it") =>
    p.group === "dimostrativi" ? (lang === "en" ? PROJECT_GROUPS_EN.dimostrativi.note : PROJECT_GROUPS.find((g) => g.id === "dimostrativi")!.note) : null;

/** Indirizzo della pagina del progetto: "trediciTattoo" → "tredici-tattoo". */
export const projectSlug = (id: string) => id.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
export const projectHref = (id: string) => `/progetti/${projectSlug(id)}`;
export const projectBySlug = (slug: string) => projects.find((p) => projectSlug(p.id) === slug);
