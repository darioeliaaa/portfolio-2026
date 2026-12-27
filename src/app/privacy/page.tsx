import type { Metadata } from "next";
import { config } from "@/data/config";

/**
 * Informativa privacy (art. 13 GDPR) del sito.
 *
 * Il sito non usa cookie né strumenti di tracciamento: l'unico trattamento vero è il
 * form contatti. Se un giorno si aggiungono statistiche, pubblicità o contenuti
 * incorporati (video, mappe, widget di Calendly…), questa pagina va aggiornata e
 * probabilmente serve anche il banner per il consenso.
 */

const UPDATED = "28 dicembre 2026";
const contact = config.contactEmail;

export const metadata: Metadata = {
    title: "Privacy e cookie",
    description: `Come ${config.author} tratta i dati inviati dal form contatti di darioelia.it e perché il sito non usa cookie.`,
    alternates: { canonical: "/privacy" },
    robots: { index: true, follow: true },
};

export default function PrivacyPage() {
    return (
        <article className="legal">
            <header className="legal__head">
                <p className="outline-word legal__word" aria-hidden>
                    Privacy
                </p>
                <h1 className="legal__title">Privacy e cookie</h1>
                <p className="legal__lead">
                    In breve: il sito non usa cookie e non traccia nessuno. Se mi scrivi dal form, uso nome, email e
                    messaggio solo per risponderti.
                </p>
                <p className="mono muted legal__date">Ultimo aggiornamento: {UPDATED}</p>
            </header>

            <div className="legal__body">
                <section>
                    <h2>Chi tratta i dati</h2>
                    <p>
                        Il titolare del trattamento è {config.author}, persona fisica residente in Calabria, autore di
                        questo sito. Per qualsiasi domanda sui tuoi dati puoi scrivermi a{" "}
                        <a href={`mailto:${contact}`}>{contact}</a>.
                    </p>
                </section>

                <section>
                    <h2>Quali dati raccolgo</h2>
                    <ul>
                        <li>
                            <strong>Dal form contatti:</strong>{" "}nome e cognome, indirizzo email, l&apos;argomento scelto e
                            il testo del messaggio. Sono i dati che scrivi tu, nient&apos;altro.
                        </li>
                        <li>
                            <strong>Dati tecnici:</strong>{" "}come qualsiasi sito, il server che lo ospita registra per poco
                            tempo l&apos;indirizzo IP, il browser e le pagine richieste, per farlo funzionare e
                            proteggerlo da abusi. L&apos;indirizzo IP serve anche a impedire che il form venga usato per
                            inviare decine di messaggi di fila: questo controllo vive solo nella memoria del server e
                            si cancella dopo un minuto.
                        </li>
                    </ul>
                    <p>Non uso strumenti di statistica, pubblicità o profilazione.</p>
                </section>

                <section>
                    <h2>Perché e su quale base</h2>
                    <ul>
                        <li>
                            <strong>Rispondere al tuo messaggio</strong>{" "}ed eventualmente prepararti un preventivo: è una
                            richiesta che fai tu (art. 6.1.b del GDPR, misure precontrattuali su richiesta
                            dell&apos;interessato).
                        </li>
                        <li>
                            <strong>Sicurezza del sito</strong>{" "}e prevenzione dello spam: legittimo interesse a tenere il
                            sito funzionante e protetto (art. 6.1.f del GDPR).
                        </li>
                    </ul>
                    <p>
                        Scrivermi è facoltativo, ma senza un indirizzo email valido non posso risponderti. Non prendo
                        decisioni automatiche sui tuoi dati.
                    </p>
                </section>

                <section>
                    <h2>Chi altro li vede</h2>
                    <p>
                        Non vendo né cedo i tuoi dati a nessuno. Per far funzionare il sito e la posta mi appoggio però
                        a tre fornitori, che li trattano per mio conto e solo per questo:
                    </p>
                    <ul>
                        <li>
                            <strong>Vercel Inc.</strong>{" "}(Stati Uniti), che ospita il sito e riceve la richiesta quando
                            invii il form;
                        </li>
                        <li>
                            <strong>Resend</strong>{" "}(Stati Uniti), il servizio che trasforma il messaggio del form in
                            un&apos;email e me la spedisce;
                        </li>
                        <li>
                            <strong>Google</strong>, tramite Gmail, la casella in cui ricevo e conservo i messaggi.
                        </li>
                    </ul>
                    <p>
                        Questi fornitori possono trattare i dati anche fuori dall&apos;Unione Europea, in particolare
                        negli Stati Uniti. Il trasferimento avviene con le garanzie previste dal GDPR: il Data Privacy
                        Framework UE-USA o le clausole contrattuali standard approvate dalla Commissione Europea.
                    </p>
                </section>

                <section>
                    <h2>Per quanto tempo</h2>
                    <p>
                        Tengo i messaggi per il tempo necessario a risponderti e a seguire l&apos;eventuale
                        collaborazione che ne nasce. Se non ne nasce nulla, li cancello al più tardi dopo 24 mesi. I
                        dati tecnici del server restano solo per il periodo previsto dal fornitore di hosting, di solito
                        pochi giorni.
                    </p>
                </section>

                <section>
                    <h2>I tuoi diritti</h2>
                    <p>
                        Puoi chiedermi in qualsiasi momento di vedere i dati che ho su di te, di correggerli, di
                        cancellarli, di limitarne l&apos;uso, di riceverli in un formato leggibile o di opporti al loro
                        trattamento (articoli 15–22 del GDPR). Basta un&apos;email a{" "}
                        <a href={`mailto:${contact}`}>{contact}</a>: ti rispondo entro un mese.
                    </p>
                    <p>
                        Se pensi che i tuoi dati siano trattati in modo scorretto puoi anche fare reclamo al Garante per
                        la protezione dei dati personali (
                        <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">
                            garanteprivacy.it
                        </a>
                        ).
                    </p>
                </section>

                <section id="cookie">
                    <h2>Cookie</h2>
                    <p>
                        Il sito <strong>non usa cookie</strong>, né miei né di altri. Per questo non trovi il banner per
                        il consenso.
                    </p>
                    <p>Salva solo due informazioni nel tuo browser, che non escono mai dal tuo dispositivo:</p>
                    <ul>
                        <li>
                            <code>tema</code>: ricorda se hai scelto il tema chiaro o scuro, finché non lo cambi o non
                            cancelli i dati del sito;
                        </li>
                        <li>
                            <code>intro-vista</code>: evita di rifarti vedere l&apos;animazione iniziale nella stessa
                            visita, e si cancella da solo quando chiudi la scheda.
                        </li>
                    </ul>
                    <p>
                        Sono memorizzazioni tecniche, necessarie a far funzionare una scelta che fai tu: per le linee
                        guida del Garante non richiedono il consenso. I caratteri tipografici sono caricati da questo
                        stesso sito, non da servizi esterni.
                    </p>
                    <p>
                        I link verso GitHub, LinkedIn, Instagram, WhatsApp e Calendly portano su siti esterni: quando ci clicchi
                        valgono le loro regole sulla privacy, non queste.
                    </p>
                </section>
            </div>
        </article>
    );
}
