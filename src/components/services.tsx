"use client";

import { useRef } from "react";
import { config } from "@/data/config";
import { services } from "@/data/services";
import CarouselCount from "./carousel-count";
import { scrollToId } from "@/lib/scroll";
import { prefillContact } from "@/lib/ui";
import SectionTitle from "./section-title";
import { useLang, useT } from "@/lib/i18n";

const MAINTENANCE = {
    it: ["Rinnovo dominio", "Frontend (Vercel)", "Backend (Render)*", "Database (Neon)*"],
    en: ["Domain renewal", "Frontend (Vercel)", "Backend (Render)*", "Database (Neon)*"],
};

export default function Services() {
    const plansRef = useRef<HTMLOListElement>(null);
    const { lang } = useLang();
    const t = useT();
    const ask = (service: string) => {
        prefillContact(service);
        scrollToId("contatti");
    };

    return (
        <section id="servizi" className="section services" aria-labelledby="servizi-title">
            <SectionTitle id="servizi-title" outline={t("Servizi", "Services")} solid={t("Cosa posso fare", "What I can do")} />
            <div className="cols services__intro" data-reveal>
                <p className="label">{t("Su misura", "Made to measure")}</p>
                <p className="services__lead">
                    {t(
                        "Ogni progetto parte da una conversazione. Raccontami cosa ti serve: ti dico come lo farei, in quanto tempo, e ti preparo un preventivo pensato per te.",
                        "Every project starts with a conversation. Tell me what you need: I'll tell you how I'd build it, how long it takes, and put together a quote made for you.",
                    )}
                </p>
            </div>

            <ol ref={plansRef} className="plans">
                {services.map((p, i) => (
                    <li key={p.name} className="plan cols" data-reveal>
                        <div className="plan__name">
                            <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>
                            <h3>{t(p.name, p.en.name)}</h3>
                            {p.isPopular && <span className="plan__tag mono">{t("Più richiesto", "Most popular")}</span>}
                        </div>
                        <div className="plan__what">
                            <p>{t(p.description, p.en.description)}</p>
                            <ul>
                                {t(p.features, p.en.features).map((f) => (
                                    <li key={f}>{f}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="plan__cta">
                            <button
                                type="button"
                                className="btn"
                                onClick={() => ask(p.name)}
                                aria-label={t(`Parliamone: ${p.name}`, `Let's talk: ${p.en.name}`)}
                            >
                                {t("Parliamone", "Let's talk")} →
                            </button>
                        </div>
                    </li>
                ))}
            </ol>
            <CarouselCount target={plansRef} total={services.length} />

            <div className="care cols" data-reveal>
                <div className="care__name">
                    <span className="mono muted">{t("Opzionale", "Optional")}</span>
                    <h3>{t("Manutenzione & Hosting", "Maintenance & Hosting")}</h3>
                </div>
                <div className="care__what">
                    <p>
                        {t(
                            "Sei libero di gestire l'infrastruttura del tuo sito in totale autonomia. Se invece non vuoi preoccuparti di rinnovi, server e configurazioni, me ne occupo interamente io, e tu ti dedichi alla tua attività.",
                            "You're free to run your site's infrastructure entirely on your own. If you'd rather not deal with renewals, servers and configuration, I take care of all of it, and you get on with your business.",
                        )}
                    </p>
                    <ul>
                        {MAINTENANCE[lang].map((m) => (
                            <li key={m}>{m}</li>
                        ))}
                    </ul>
                    <p className="care__foot muted">
                        {t(
                            "*Backend e Database sono inclusi e configurati solo per i progetti che ne richiedono l'utilizzo (es. E-Commerce o Web App).",
                            "*Backend and database are included and set up only for projects that need them (e.g. e-commerce or web apps).",
                        )}
                    </p>
                </div>
                <div className="plan__cta">
                    <button
                        type="button"
                        className="btn"
                        onClick={() => ask("Manutenzione & Hosting")}
                        aria-label={t("Parliamone: Manutenzione & Hosting", "Let's talk: Maintenance & Hosting")}
                    >
                        {t("Parliamone", "Let's talk")} →
                    </button>
                </div>
            </div>

            <div className="services__talk" data-reveal>
                <h3>{t("Non sai da dove partire?", "Not sure where to start?")}</h3>
                <p>
                    {t(
                        "Non serve avere già tutto chiaro. Bastano due righe su cosa fai e cosa vorresti: rispondo di solito entro 24 ore, e il preventivo è gratis e senza impegno.",
                        "You don't need to have it all figured out. A couple of lines about what you do and what you'd like is enough: I usually reply within 24 hours, and the quote is free with no strings attached.",
                    )}
                </p>
                <div className="services__talk-cta">
                    <button type="button" className="btn btn--solid" onClick={() => scrollToId("contatti")}>
                        {t("Raccontami il tuo progetto", "Tell me about your project")}
                    </button>
                    {config.calendly && (
                        <a href={config.calendly} target="_blank" rel="noopener noreferrer" className="btn">
                            {t("Prenota una call gratuita ↗", "Book a free call ↗")}
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}
