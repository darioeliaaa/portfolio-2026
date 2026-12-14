"use client";

import { config } from "@/data/config";
import { useT } from "@/lib/i18n";
import ContactForm from "./contact-form";

const SOCIAL = [
    { href: config.social.github, label: "GitHub", handle: "@darioeliaaa" },
    { href: config.social.linkedin, label: "LinkedIn", handle: "Dario Elia" },
    { href: config.social.instagram, label: "Instagram", handle: "@darioeliaaa" },
];

export default function Contact() {
    const t = useT();
    return (
        <section id="contatti" className="section contact" aria-labelledby="contatti-title">
            <h2 id="contatti-title" className="sr-only">
                {t("Contatti — Lavoriamo insieme", "Contact — Let's work together")}
            </h2>
            <div className="contact__grid cols">
                <div className="contact__say" data-reveal>
                    <p className="contact__line">
                        {t("Se sei arrivato fin qui,", "If you've made it this far,")}
                        <br />
                        {t("forse è il caso di parlarne.", "maybe we should talk.")}
                    </p>
                    <p className="contact__kicker mono">{t("Lavoriamo insieme", "Let's work together")}</p>
                    <p className="contact__text muted">
                        {t(
                            "Hai un'idea, un progetto o semplicemente una domanda? Scrivimi: rispondo di solito entro 24 ore.",
                            "Got an idea, a project or just a question? Write to me: I usually reply within 24 hours.",
                        )}
                    </p>
                    {config.email && (
                        <a href={`mailto:${config.email}`} className="u-line contact__mail">
                            {config.email}
                        </a>
                    )}
                    <dl className="contact__facts">
                        <div>
                            <dt className="muted">{t("Dove", "Where")}</dt>
                            <dd>{t(config.location, config.locationEn)}</dd>
                        </div>
                        <div>
                            <dt className="muted">{t("Risposta", "Reply")}</dt>
                            <dd>{t("entro 24h", "within 24h")}</dd>
                        </div>
                        <div>
                            <dt className="muted">{t("Stato", "Status")}</dt>
                            <dd>{config.available ? t("Disponibile", "Available") : t("Al completo", "Fully booked")}</dd>
                        </div>
                    </dl>
                </div>
                <div className="contact__form" data-reveal style={{ ["--d" as string]: "0.08s" }}>
                    <ContactForm />
                    {config.calendly && (
                        <div className="contact__call">
                            <p className="label">{t("Preferisci parlarne a voce?", "Rather talk it through?")}</p>
                            <a href={config.calendly} target="_blank" rel="noopener noreferrer" className="contact__book">
                                <span className="paren">{t("Prenota una call conoscitiva di 30 minuti, gratis", "Book a free 30-minute intro call")}</span>
                            </a>
                        </div>
                    )}
                </div>
            </div>

            <p className="contact__word outline-word" aria-hidden>
                {t("Parliamone", "Let's talk")}
            </p>

            <div className="contact__social cols">
                <p className="label">{t("Preferisci un altro canale?", "Prefer another channel?")}</p>
                <ul>
                    {SOCIAL.map((s) => (
                        <li key={s.label}>
                            <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-u">
                                <span className="paren">{s.label}</span> <span className="muted">{s.handle}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
