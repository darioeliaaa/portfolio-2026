"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SORTED_PROJECTS, groupLabelOf, groupsOf, localizeProject, projectHref, type Project, type ProjectGroup } from "@/data/projects";
import { useLang, useT } from "@/lib/i18n";
import { ScrollTrigger } from "@/lib/scroll";
import SectionTitle from "./section-title";
import ProjectDialog from "./project-dialog";
import CarouselCount from "./carousel-count";


/**
 * Le card sono link veri alla pagina del progetto (Google li segue, e con Cmd/Ctrl-clic
 * o il tasto centrale si aprono in una nuova scheda); il clic normale apre la scheda qui.
 */
const opensInPlace = (e: React.MouseEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);

type Filter = "tutti" | ProjectGroup;
type View = "griglia" | "lista";

export default function Projects() {
    const [filter, setFilter] = useState<Filter>("tutti");
    const [view, setView] = useState<View>("griglia");
    const [openId, setOpenId] = useState<string | null>(null);
    const [preview, setPreview] = useState<Project | null>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLUListElement>(null);
    const { lang } = useLang();
    const t = useT();
    const groups = groupsOf(lang);
    const SORTED = useMemo(() => SORTED_PROJECTS.map((p) => localizeProject(p, lang)), [lang]);

    const list = useMemo(() => (filter === "tutti" ? SORTED : SORTED.filter((p) => p.group === filter)), [filter, SORTED]);
    const note = filter === "tutti" ? null : groups.find((g) => g.id === filter)?.note;

    // dopo un cambio di filtro o di vista le altezze cambiano
    useEffect(() => {
        const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
        return () => window.clearTimeout(id);
    }, [filter, view]);

    // etichetta "Apri" che segue il puntatore sulle card e anteprima nella vista a lista
    const onMove = (e: React.MouseEvent) => {
        const x = e.clientX;
        const y = e.clientY;
        // "translate" e non "transform": lo scale con cui la pallina compare scalerebbe anche lo spostamento,
        // e la farebbe partire dall'angolo in alto a sinistra
        if (cursorRef.current) cursorRef.current.style.translate = `${x}px ${y}px`;
        if (previewRef.current) previewRef.current.style.transform = `translate3d(${x + 24}px, ${y - 90}px, 0)`;
    };

    const openIndex = openId ? list.findIndex((p) => p.id === openId) : -1;

    return (
        <section id="progetti" className="section projects inv" aria-labelledby="progetti-title" onMouseMove={onMove}>
            <SectionTitle id="progetti-title" outline={t("Selezionati", "Selected")} solid={t("Progetti", "Work")} />

            <div className="projects__bar cols" data-reveal>
                <div className="projects__filter" role="group" aria-label={t("Filtra i progetti", "Filter projects")}>
                    <span className="muted">{t("Filtro:", "Filter:")}</span>
                    {(["tutti", ...groups.map((g) => g.id)] as Filter[]).map((f) => {
                        const count = f === "tutti" ? SORTED.length : SORTED.filter((p) => p.group === f).length;
                        const label = f === "tutti" ? t("Tutti", "All") : groups.find((g) => g.id === f)!.label;
                        return (
                            <button
                                key={f}
                                type="button"
                                onClick={() => setFilter(f)}
                                className={"projects__chip" + (filter === f ? " is-on" : "")}
                                aria-pressed={filter === f}
                            >
                                <span className={filter === f ? "paren" : undefined}>{label}</span>
                                <sup className="mono">{count}</sup>
                            </button>
                        );
                    })}
                </div>
                <p className="projects__sub muted">
                    {t(
                        "Cose che ho progettato, sviluppato e messo online. Clicca su un progetto per i dettagli.",
                        "Things I designed, built and put online. Click a project for the details.",
                    )}
                </p>
                <div className="projects__view" role="group" aria-label={t("Vista", "View")}>
                    <span className="muted">{t("Vista:", "View:")}</span>
                    {(["griglia", "lista"] as View[]).map((v) => (
                        <button key={v} type="button" onClick={() => setView(v)} className={"projects__chip" + (view === v ? " is-on" : "")} aria-pressed={view === v}>
                            <span className={view === v ? "paren" : undefined}>{v === "griglia" ? t("Griglia", "Grid") : t("Lista", "List")}</span>
                        </button>
                    ))}
                </div>
            </div>

            {note && (
                <p className="projects__note cols" key={filter}>
                    <span className="mono">{groups.find((g) => g.id === filter)!.label}</span>
                    <span>{note}</span>
                </p>
            )}

            {view === "griglia" ? (
                <>
                    <ul ref={gridRef} className="pgrid" key={`g-${filter}`}>
                        {list.map((p, i) => (
                            <li key={p.id} className={`pgrid__item pgrid__item--${i % 6}`} data-reveal>
                                <a
                                    href={projectHref(p.id)}
                                    className="pcard"
                                    onClick={(e) => {
                                        if (!opensInPlace(e)) return;
                                        e.preventDefault();
                                        setOpenId(p.id);
                                    }}
                                    onMouseEnter={(e) => {
                                        // la pallina nasce sotto il puntatore, non dove era rimasta l'ultima volta
                                        onMove(e);
                                        cursorRef.current?.classList.add("is-on");
                                    }}
                                    onMouseLeave={() => cursorRef.current?.classList.remove("is-on")}
                                    aria-label={t(`${p.title}: apri i dettagli`, `${p.title}: open the details`)}
                                >
                                    <span className="pcard__media">
                                        <img src={p.src} alt="" loading="lazy" decoding="async" />
                                    </span>
                                    <span className="pcard__cap">
                                        <span className="pcard__title">
                                            {p.title} <span className="pcard__cat">({p.category})</span>
                                        </span>
                                        <span className="pcard__lead">{p.lead}</span>
                                        <span className="pcard__group mono">{groupLabelOf(p, lang)}</span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                    <CarouselCount key={`c-${filter}`} target={gridRef} total={list.length} />
                </>
            ) : (
                <ol className="plist cols" key={`l-${filter}`}>
                    {list.map((p, i) => (
                        <li key={p.id} data-reveal style={{ ["--d" as string]: `${i * 0.03}s` }}>
                            <a
                                href={projectHref(p.id)}
                                className="plist__row"
                                onClick={(e) => {
                                    if (!opensInPlace(e)) return;
                                    e.preventDefault();
                                    setOpenId(p.id);
                                }}
                                onMouseEnter={() => setPreview(p)}
                                onMouseLeave={() => setPreview(null)}
                                onFocus={() => setPreview(null)}
                            >
                                <span className="mono plist__n">{String(i + 1).padStart(2, "0")}</span>
                                <span className="plist__title">{p.title}</span>
                                <span className="plist__cat muted">{p.category}</span>
                                <span className="plist__stack muted">{[...p.skills.frontend, ...p.skills.backend].slice(0, 4).join(" · ")}</span>
                                <span className="plist__group mono">{groupLabelOf(p, lang)}</span>
                            </a>
                        </li>
                    ))}
                </ol>
            )}

            <div ref={cursorRef} className="pcursor" aria-hidden>
                {t("Apri", "Open")}
            </div>
            <div ref={previewRef} className={"ppreview" + (preview ? " is-on" : "")} aria-hidden>
                {preview && <img src={preview.src} alt="" />}
            </div>

            <ProjectDialog
                project={openIndex >= 0 ? list[openIndex] : null}
                index={openIndex}
                total={list.length}
                onClose={() => setOpenId(null)}
                onStep={(d) => {
                    if (openIndex < 0) return;
                    setOpenId(list[(openIndex + d + list.length) % list.length].id);
                }}
            />
        </section>
    );
}
