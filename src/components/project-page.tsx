"use client";

import Link from "next/link";
import { SORTED_PROJECTS, localizeProject, projectHref } from "@/data/projects";
import { useLang, useT } from "@/lib/i18n";
import ProjectDetail from "./project-detail";

/** Il corpo della pagina /progetti/[slug]: barra in alto, progetto e passaggio al prossimo. */
export default function ProjectPage({ id }: { id: string }) {
    const { lang } = useLang();
    const t = useT();
    const index = SORTED_PROJECTS.findIndex((p) => p.id === id);
    const project = SORTED_PROJECTS[index];
    const total = SORTED_PROJECTS.length;
    const prev = localizeProject(SORTED_PROJECTS[(index - 1 + total) % total], lang);
    const next = localizeProject(SORTED_PROJECTS[(index + 1) % total], lang);

    return (
        <>
            <nav className="pdialog__top ppage__top" aria-label={t("Progetti", "Projects")}>
                {/* <a> e non <Link>: un caricamento vero della home, che così arriva dritta all'ancora (come i link dell'header da /cv) */}
                <a href="/#progetti" className="paren">
                    {t("Tutti i progetti", "All projects")}
                </a>
                <span className="mono">
                    {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <span className="pdialog__steps">
                    <Link href={projectHref(prev.id)} className="paren" aria-label={`${t("Precedente", "Previous")}: ${prev.title}`}>
                        {t("Precedente", "Previous")}
                    </Link>
                    <Link href={projectHref(next.id)} className="paren" aria-label={`${t("Successivo", "Next")}: ${next.title}`}>
                        {t("Successivo", "Next")}
                    </Link>
                </span>
            </nav>

            <ProjectDetail project={project} titleAs="h1" />

            <footer className="ppage__foot">
                <Link href={projectHref(next.id)} className="ppage__next">
                    <span className="mono muted">{t("Prossimo progetto", "Next project")}</span>
                    <span className="ppage__next-title">{next.title}</span>
                </Link>
                <a href="/#contatti" className="btn btn--solid">
                    {t("Lavoriamo insieme", "Let's work together")}
                </a>
            </footer>
        </>
    );
}
