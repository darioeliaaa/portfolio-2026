import type { Project } from "@/data/projects";
import { Gallery } from "./project-gallery";

/**
 * Il contenuto di un progetto: titolo, link, galleria, stack e descrizione.
 * È lo stesso nella scheda che si apre sulla home e nella pagina /progetti/[slug],
 * così i due non possono andare fuori sincrono.
 * Niente hook qui dentro: funziona sia nel componente client della scheda sia nella pagina server.
 */
export default function ProjectDetail({
    project,
    groupLabel,
    groupNote,
    titleAs: Title,
    titleId,
    pageHref,
}: {
    project: Project;
    groupLabel: string;
    groupNote: string | null;
    /** h1 nella pagina del progetto, h3 dentro la scheda della home. */
    titleAs: "h1" | "h3";
    titleId?: string;
    /** Solo nella scheda: il link alla pagina del progetto, da condividere. */
    pageHref?: string;
}) {
    const hasLive = project.live && project.live !== "#";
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
                            Visita il sito ↗
                        </a>
                    )}
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                            Codice ↗
                        </a>
                    )}
                    {pageHref && (
                        <a href={pageHref} className="btn btn--ghost">
                            Pagina del progetto
                        </a>
                    )}
                </div>
            </header>

            <Gallery id={project.id} title={project.title} priority={Title === "h1"} />

            <div className="pdialog__body">
                {Title === "h1" && <h2 className="sr-only">Il progetto nel dettaglio</h2>}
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
                <div className="pdialog__content">{project.content}</div>
            </div>
        </>
    );
}
