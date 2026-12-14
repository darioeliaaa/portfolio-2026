"use client";

import { useState } from "react";
import { groupLabelOf, groupNoteOf, localizeProject, type Project } from "@/data/projects";
import { PROJECT_EXTRAS, type CodeSample } from "@/data/project-extras";
import { useLang, useT } from "@/lib/i18n";
import { Gallery } from "./project-gallery";

/** Il codice di un file, con il nome sopra e il pulsante per copiarlo. */
function Code({ sample, lang }: { sample: CodeSample; lang: "it" | "en" }) {
    const [copied, setCopied] = useState(false);
    const t = useT();
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(sample.code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {}
    };
    const lines = sample.code.split("\n");
    return (
        <figure className="pcode">
            <h4 className="pcode__title">{sample.title[lang]}</h4>
            <p className="pcode__intro">{sample.intro[lang]}</p>
            <div className="pcode__box">
                <div className="pcode__bar">
                    <span className="mono">{sample.file}</span>
                    <span className="pcode__tools">
                        <span className="mono muted">{sample.lang}</span>
                        <button type="button" className="paren" onClick={copy} aria-live="polite">
                            {copied ? t("Copiato", "Copied") : t("Copia", "Copy")}
                        </button>
                    </span>
                </div>
                <pre className="pcode__pre" tabIndex={0} aria-label={t(`Codice di ${sample.file}`, `Code from ${sample.file}`)} data-lenis-prevent>
                    <code>
                        {lines.map((l, i) => (
                            <span key={i} className="pcode__line">
                                <span className="pcode__n" aria-hidden>
                                    {i + 1}
                                </span>
                                {l || " "}
                                {"\n"}
                            </span>
                        ))}
                    </code>
                </pre>
            </div>
        </figure>
    );
}

/**
 * Il contenuto di un progetto: titolo, link, scheda, galleria, numeri, stack, descrizione,
 * schema e codice. È lo stesso nella scheda che si apre sulla home e nella pagina
 * /progetti/[slug], così i due non possono andare fuori sincrono.
 */
export default function ProjectDetail({
    project: base,
    titleAs: Title,
    titleId,
    pageHref,
}: {
    project: Project;
    /** h1 nella pagina del progetto, h3 dentro la scheda della home. */
    titleAs: "h1" | "h3";
    titleId?: string;
    /** Solo nella scheda: il link alla pagina del progetto, da condividere. */
    pageHref?: string;
}) {
    const { lang } = useLang();
    const t = useT();
    const project = localizeProject(base, lang);
    const x = PROJECT_EXTRAS[project.id] ?? {};
    const groupLabel = groupLabelOf(project, lang);
    const groupNote = groupNoteOf(project, lang);
    const hasLive = project.live && project.live !== "#";
    const H2 = Title === "h1" ? "h2" : "h4";
    // se è tutto mio (progetti fatti da solo) evidenziare non dice niente: niente nero e niente legenda
    const nodes = x.arch?.layers.flatMap((l) => l.nodes) ?? [];
    const showMine = nodes.some((n) => n.mine) && !nodes.every((n) => n.mine);

    const facts = [
        x.year && { k: t("Anno", "Year"), v: x.year[lang] },
        { k: t("Tipo", "Type"), v: `${groupLabel} · ${project.category}` },
        x.team && { k: t("Squadra", "Team"), v: x.team[lang] },
        x.mine && { k: t("La mia parte", "My part"), v: x.mine[lang] },
    ].filter(Boolean) as { k: string; v: string }[];

    return (
        <>
            <header className="pdialog__head">
                <p className="mono pdialog__group">
                    {groupLabel} · {project.category}
                </p>
                <Title id={titleId} className="pdialog__title">
                    {project.title}
                </Title>
                <p className="pdialog__lead">{project.lead}</p>
                <div className="pdialog__links">
                    {hasLive && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
                            {t("Visita il sito ↗", "Visit the site ↗")}
                        </a>
                    )}
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                            {t("Codice ↗", "Code ↗")}
                        </a>
                    )}
                    {pageHref && (
                        <a href={pageHref} className="btn btn--ghost">
                            {t("Pagina del progetto", "Project page")}
                        </a>
                    )}
                </div>
                <dl className="pfacts">
                    {facts.map((f) => (
                        <div key={f.k} className="pfacts__item">
                            <dt className="mono muted">{f.k}</dt>
                            <dd>{f.v}</dd>
                        </div>
                    ))}
                </dl>
            </header>

            <Gallery id={project.id} title={project.title} priority={Title === "h1"} />

            {x.stats && (
                <dl className="pstats" aria-label={t("Il progetto in numeri", "The project in numbers")}>
                    {x.stats.map((s) => (
                        <div key={s.label.it} className="pstats__item">
                            <dt className="pstats__label">{s.label[lang]}</dt>
                            <dd className="pstats__value">{s.value}</dd>
                        </div>
                    ))}
                </dl>
            )}

            <div className="pdialog__body">
                {Title === "h1" && <h2 className="sr-only">{t("Il progetto nel dettaglio", "The project in detail")}</h2>}
                <aside className="pdialog__stack">
                    {project.skills.frontend.length > 0 && (
                        <div>
                            <p className="mono muted">Frontend</p>
                            <ul>
                                {project.skills.frontend.map((s) => (
                                    <li key={s}>{s}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {project.skills.backend.length > 0 && (
                        <div>
                            <p className="mono muted">Backend</p>
                            <ul>
                                {project.skills.backend.map((s) => (
                                    <li key={s}>{s}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {groupNote && <p className="pdialog__note">{groupNote}</p>}
                </aside>
                <div className="pdialog__content">
                    {!project.translated && (
                        <p className="pdialog__lang-note" lang="en">
                            The full case study is in Italian for now.
                        </p>
                    )}
                    <div lang={project.translated ? undefined : "it"}>{project.content}</div>
                </div>
            </div>

            {x.arch && (
                <section className="parch" aria-label={t("Come è fatto", "How it's built")}>
                    <div className="parch__head">
                        <H2 className="parch__title">{t("Come è fatto", "How it's built")}</H2>
                        <p className="parch__intro">{x.arch.intro[lang]}</p>
                        {showMine && (
                            <p className="parch__legend mono">
                                <span className="parch__swatch" aria-hidden /> {t("la mia parte", "my part")}
                            </p>
                        )}
                    </div>
                    <ol className="parch__layers">
                        {x.arch.layers.map((l) => (
                            <li key={l.label.it} className="parch__layer">
                                <p className="parch__label mono">{l.label[lang]}</p>
                                <ul className="parch__nodes">
                                    {l.nodes.map((n) => (
                                        <li key={n.name} className={"parch__node" + (showMine && n.mine ? " is-mine" : "")}>
                                            <span className="parch__name">
                                                {n.name}
                                                {showMine && n.mine && <span className="sr-only"> ({t("la mia parte", "my part")})</span>}
                                            </span>
                                            {n.note && <span className="parch__note">{n.note[lang]}</span>}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ol>
                </section>
            )}

            {x.code && (
                <section className="pcodes" aria-label={t("Il codice", "The code")}>
                    <H2 className="parch__title">{t("Dal codice", "From the code")}</H2>
                    {x.code.map((c) => (
                        <Code key={c.file} sample={c} lang={lang} />
                    ))}
                </section>
            )}
        </>
    );
}
