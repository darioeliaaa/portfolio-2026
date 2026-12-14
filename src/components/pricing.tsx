"use client";

import { useRef } from "react";
import { pricingPlans } from "@/data/pricing-plans";
import CarouselCount from "./carousel-count";
import { scrollToId } from "@/lib/scroll";
import { prefillContact } from "@/lib/ui";
import SectionTitle from "./section-title";
import { useLang, useT } from "@/lib/i18n";

const MAINTENANCE = {
    it: ["Rinnovo dominio", "Frontend (Vercel)", "Backend (Render)*", "Database (Neon)*"],
    en: ["Domain renewal", "Frontend (Vercel)", "Backend (Render)*", "Database (Neon)*"],
};

export default function Pricing() {
    const plansRef = useRef<HTMLOListElement>(null);
    const { lang } = useLang();
    const t = useT();
    const ask = (plan: string) => {
        prefillContact(plan);
        scrollToId("contatti");
    };

    return (
        <section id="tariffe" className="section pricing" aria-labelledby="tariffe-title">
            <SectionTitle id="tariffe-title" outline={t("Tariffe", "Pricing")} solid={t("Servizi e prezzi", "Services and prices")} />
            <div className="cols pricing__intro" data-reveal>
                <p className="label">{t("Listino", "Price list")}</p>
                <p className="pricing__lead">
                    {t(
                        "Prezzi di partenza trasparenti. Ogni preventivo finale dipende da funzionalità, contenuti e tempi — ne parliamo insieme, senza sorprese.",
                        "Transparent starting prices. Every final quote depends on features, content and timing — we talk it through together, no surprises.",
                    )}
                </p>
            </div>

            <ol ref={plansRef} className="plans">
                {pricingPlans.map((p, i) => (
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
                        <div className="plan__price">
                            <p>
                                <span className="muted">{t("da", "from")}</span> <strong>{p.price}</strong>
                            </p>
                            <button type="button" className="paren link-u" onClick={() => ask(p.name)}>
                                {t("Richiedi un preventivo", "Ask for a quote")}
                            </button>
                        </div>
                    </li>
                ))}
            </ol>
            <CarouselCount target={plansRef} total={pricingPlans.length} />

            <div className="care cols" data-reveal>
                <div className="care__name">
                    <span className="mono muted">{t("Opzionale", "Optional")}</span>
                    <h3>{t("Manutenzione & Hosting", "Maintenance & Hosting")}</h3>
                </div>
                <div className="care__what">
                    <p>
                        {t(
                            "Sei libero di gestire l'infrastruttura del tuo sito in totale autonomia. Se invece non vuoi preoccuparti di rinnovi, server e configurazioni, me ne occupo interamente io: il pacchetto copre tutte le spese di mantenimento.",
                            "You're free to run your site's infrastructure entirely on your own. If you'd rather not deal with renewals, servers and configuration, I take care of all of it: the package covers every running cost.",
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
                <div className="plan__price">
                    <p className="mono muted">{t("Tutto incluso", "All included")}</p>
                    <p>
                        <strong>50€</strong>
                        <span className="muted">{t("/mese", "/month")}</span>
                    </p>
                    <p className="muted care__nohidden">{t("Nessun costo nascosto", "No hidden costs")}</p>
                    <button type="button" className="paren link-u" onClick={() => ask("Manutenzione & Hosting")}>
                        {t("Parliamone", "Let's talk")}
                    </button>
                </div>
            </div>
        </section>
    );
}
