"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

/** In home, al posto della sezione Servizi: manda chi ha un'attività alla sua pagina. */
export default function BusinessTeaser() {
    const t = useT();
    return (
        <section id="servizi" className="section biz-teaser" aria-labelledby="servizi-title">
            <div className="services__talk" data-reveal>
                <h2 id="servizi-title">{t("Hai un'attività?", "Run a business?")}</h2>
                <p>
                    {t(
                        "Creo siti, negozi online e app per chi ha un'attività. Ho preparato una pagina che spiega tutto in parole semplici: cosa posso fare, i lavori già online e come si comincia.",
                        "I build websites, online shops and apps for businesses. I've put together a page that explains it all in plain words: what I can do, the work already online and how to get started.",
                    )}
                </p>
                <div className="services__talk-cta">
                    <Link href="/siti-web" className="btn btn--solid">
                        {t("Scopri cosa posso fare per te", "See what I can do for you")} <span aria-hidden>→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
