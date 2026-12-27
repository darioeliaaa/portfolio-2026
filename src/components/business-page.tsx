"use client";

import Link from "next/link";
import { config } from "@/data/config";
import { projectHref } from "@/data/projects";
import { scrollToId } from "@/lib/scroll";
import { useT } from "@/lib/i18n";
import SectionTitle from "./section-title";
import Services from "./services";
import Contact from "./contact";

/** I due clienti veri, raccontati per chi ha un'attività: niente nomi di tecnologie. */
const WORKS = [
    {
        id: "ohima",
        name: "Ohimà Che Pizza!",
        kind: { it: "Pizzeria", en: "Pizzeria" },
        text: {
            it: "Menu completo, recensioni, indirizzo e telefono a portata di dito. Ogni pizza è disegnata a partire dai suoi ingredienti, e chi cerca la burrata la trova in un attimo.",
            en: "Full menu, reviews, address and phone number within a tap. Every pizza is drawn from its toppings, and anyone looking for burrata finds it in a moment.",
        },
        live: "https://www.ohimachepizza.it",
        img: "/assets/gallery/ohima/01-home-455b0db2-1280.webp",
    },
    {
        id: "apebee",
        name: "ApeBee Store",
        kind: { it: "Negozio online", en: "Online shop" },
        text: {
            it: "Vende Beyblade e carte importati dal Giappone. Prodotti, prezzi e foto si cambiano da un foglio Google, e il sito si aggiorna da solo: niente pannelli nuovi da imparare.",
            en: "It sells Beyblades and cards imported from Japan. Products, prices and photos are changed in a Google Sheet and the site updates itself: no new panels to learn.",
        },
        live: "https://www.apebeestore.com",
        img: "/assets/gallery/apebee/01-home-4ede72ff-1280.webp",
    },
];

const STEPS = [
    {
        it: ["Mi racconti", "Cosa fai, cosa ti serve, cosa non ti piace del sito che hai. Per messaggio o in una chiamata gratuita."],
        en: ["You tell me", "What you do, what you need, what you don't like about your current site. By message or on a free call."],
    },
    {
        it: ["Ti preparo un preventivo", "Scritto, con cosa è compreso e quanto tempo ci vuole. È gratis e decidi con calma."],
        en: ["I write you a quote", "In writing, with what's included and how long it takes. It's free, and you decide in your own time."],
    },
    {
        it: ["Lo costruisco", "Lo guardi mentre prende forma e mi dici cosa cambiare, prima che lo vedano i tuoi clienti."],
        en: ["I build it", "You watch it take shape and tell me what to change, before your customers see it."],
    },
    {
        it: ["Va online", "Lo pubblico io, sul tuo indirizzo. Se vuoi, poi lo seguo anche dopo."],
        en: ["It goes live", "I publish it, on your own address. If you like, I keep looking after it."],
    },
];

/** La pagina /siti-web: la stessa persona della home, spiegata a chi ha un'attività. */
export default function BusinessPage() {
    const t = useT();
    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        scrollToId(id);
    };

    return (
        <>
            <section className="section biz" aria-labelledby="biz-title">
                <p className="biz__eyebrow mono">{t("Per chi ha un'attività", "For business owners")}</p>
                <h1 id="biz-title" className="biz__title">
                    {t("Il sito giusto", "The right website")} <em>{t("per la tua attività.", "for your business.")}</em>
                </h1>
                <div className="biz__intro">
                    <p className="biz__lead">
                        {t(
                            "Mi chiamo Dario e creo siti, negozi online e app per chi ha un'attività. Tu mi dici cosa ti serve, io lo disegno, lo costruisco e lo metto online.",
                            "I'm Dario, and I build websites, online shops and apps for businesses. You tell me what you need; I design it, build it and put it online.",
                        )}
                    </p>
                    <div className="biz__cta">
                        <a href="#contatti" onClick={go("contatti")} className="btn btn--solid">
                            {t("Raccontami cosa ti serve", "Tell me what you need")}
                        </a>
                        {config.whatsapp && (
                            <a href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn">
                                {t("Scrivimi su WhatsApp ↗", "Message me on WhatsApp ↗")}
                            </a>
                        )}
                        <a href="#lavori" onClick={go("lavori")} className="btn">
                            {t("Guarda i lavori", "See the work")} <span aria-hidden>↓</span>
                        </a>
                    </div>
                    <p className="biz__note muted">
                        {t("Preventivo gratis. Rispondo di solito entro 24 ore.", "Free quote. I usually reply within 24 hours.")}
                    </p>
                </div>
            </section>

            <section id="lavori" className="section biz-works" aria-labelledby="lavori-title">
                <h2 id="lavori-title" className="biz__h2">
                    {t("Attività vere, già online", "Real businesses, already online")}
                </h2>
                <ul>
                    {WORKS.map((w) => (
                        <li key={w.id} data-reveal>
                            <a href={w.live} target="_blank" rel="noopener noreferrer" className="biz-works__img" tabIndex={-1} aria-hidden>
                                <img src={w.img} alt="" width={1280} height={800} decoding="async" />
                            </a>
                            <p className="mono muted">{t(w.kind.it, w.kind.en)}</p>
                            <h3>{w.name}</h3>
                            <p className="biz-works__text">{t(w.text.it, w.text.en)}</p>
                            <p className="biz-works__links">
                                <a href={w.live} target="_blank" rel="noopener noreferrer" className="btn" aria-label={`${t("Visita il sito", "Visit the site")}: ${w.name}`}>
                                    {t("Visita il sito ↗", "Visit the site ↗")}
                                </a>
                                <Link href={projectHref(w.id)} className="btn btn--ghost" aria-label={`${t("Come l'ho fatto", "How I made it")}: ${w.name}`}>
                                    {t("Come l'ho fatto", "How I made it")}
                                </Link>
                            </p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="section biz-steps" aria-labelledby="passi-title">
                <SectionTitle id="passi-title" outline={t("Insieme", "Together")} solid={t("Come lavoriamo", "How we work")} />
                <ol>
                    {STEPS.map((s, i) => {
                        const [title, text] = t(s.it, s.en);
                        return (
                            <li key={s.it[0]} data-reveal>
                                <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </li>
                        );
                    })}
                </ol>
            </section>

            <Services />
            <Contact />
        </>
    );
}
