"use client";

import { useState } from "react";
import { SKILLS, type Skill } from "@/data/constants";
import { SORTED_PROJECTS, localizeProject, projectHref } from "@/data/projects";
import { SKILL_CATEGORIES, SKILL_KEYS, SkillNames, type SkillCategory } from "@/data/skill-keys";
import { PROJECT_SKILLS, SKILL_PROJECTS } from "@/data/skill-projects";
import { useLang, useT } from "@/lib/i18n";
import SectionTitle from "./section-title";
import { SkillIcon } from "./skill-icon";

const ORDER = Object.keys(SKILL_CATEGORIES) as SkillCategory[];
const BY_CATEGORY = ORDER.map((cat) => ({
    cat,
    skills: SKILL_KEYS.filter((k) => k.category === cat).map((k) => SKILLS[k.id]),
}));

const LABEL_EN: Partial<Record<SkillNames, string>> = {
    [SkillNames.REST]: "REST APIs",
    [SkillNames.MICROSERVICES]: "Microservices",
};

/** I progetti con quella tecnologia, ciascuno con il link alla sua pagina. */
function UsedIn({ skill }: { skill: Skill }) {
    const { lang } = useLang();
    const t = useT();
    const ids = SKILL_PROJECTS[skill.name as SkillNames];
    if (!ids.length)
        return <span className="skills__used muted">{t("Nessun progetto qui: viene dai corsi.", "No project here: it comes from my courses.")}</span>;
    return (
        <span className="skills__used">
            <span className="mono muted">{t("Nei progetti:", "In projects:")}</span>{" "}
            {ids.map((id, i) => {
                const p = localizeProject(SORTED_PROJECTS.find((x) => x.id === id)!, lang);
                return (
                    <span key={id}>
                        {i > 0 && " · "}
                        <a href={projectHref(id)} className="link-u">
                            {p.title}
                        </a>
                    </span>
                );
            })}
        </span>
    );
}

function Row({ index, cat, skills, lit }: { index: number; cat: SkillCategory; skills: Skill[]; lit: SkillNames[] | null }) {
    const [active, setActive] = useState<Skill | null>(null);
    const { lang } = useLang();
    const t = useT();
    const descId = `skill-desc-${index}`;
    const label = (s: Skill) => (lang === "en" ? LABEL_EN[s.name as SkillNames] ?? s.label : s.label);
    return (
        <div className="skills__row cols" data-reveal>
            <div className="skills__head">
                <p className="skills__cat">
                    <span className="mono skills__num">({String(index + 1).padStart(2, "0")})</span>
                    <span className="skills__cat-name">{t(SKILL_CATEGORIES[cat].label, SKILL_CATEGORIES[cat].en)}</span>
                </p>
                <p className="skills__count mono">
                    {skills.length} {skills.length === 1 ? t("tecnologia", "technology") : t("tecnologie", "technologies")}
                </p>
                <div className="skills__desc" id={descId} aria-live="polite">
                    {active ? (
                        <>
                            <span className="skills__desc-name">{label(active)}</span>
                            <span>{t(active.shortDescription, active.shortDescriptionEn)}</span>
                            <UsedIn skill={active} />
                        </>
                    ) : (
                        <span className="muted">
                            {t(
                                "Passaci sopra (o toccala) per sapere dove l'ho usata. Il numero dice in quanti progetti.",
                                "Hover (or tap) one to see where I used it. The number says in how many projects.",
                            )}
                        </span>
                    )}
                </div>
            </div>
            <ul className={"skills__list" + (lit ? " is-filtered" : "")}>
                {skills.map((s) => {
                    const count = SKILL_PROJECTS[s.name as SkillNames].length;
                    const on = lit?.includes(s.name as SkillNames);
                    return (
                        <li key={s.name}>
                            <button
                                type="button"
                                className={"skill" + (active?.name === s.name ? " is-active" : "") + (on ? " is-lit" : "")}
                                onMouseEnter={() => setActive(s)}
                                onFocus={() => setActive(s)}
                                onClick={() => setActive((cur) => (cur?.name === s.name ? null : s))}
                                aria-describedby={descId}
                                aria-pressed={active?.name === s.name}
                            >
                                <SkillIcon id={s.name as SkillNames} className="skill__icon" />
                                <span>{label(s)}</span>
                                <sup className="skill__n mono" aria-label={t(`${count} progetti`, `${count} projects`)}>
                                    {count || "—"}
                                </sup>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function Skills() {
    const total = Object.keys(SKILLS).length;
    const { lang } = useLang();
    const t = useT();
    const [project, setProject] = useState<string | null>(null);
    const lit = project ? PROJECT_SKILLS[project] : null;

    return (
        <section id="skills" className="section skills" aria-labelledby="skills-title">
            <SectionTitle id="skills-title" outline={t("Competenze", "Toolkit")} solid="Skills" />
            <div className="cols skills__intro" data-reveal>
                <p className="label">Stack</p>
                <p className="skills__lead">
                    {t(
                        `${total} tecnologie, divise come nel mio curriculum. Accanto a ognuna c'è dove l'ho usata davvero — e quando viene da un corso o dalla parte di un compagno, lo dico.`,
                        `${total} technologies, grouped as in my résumé. Next to each one is where I actually used it — and when it comes from a course or a teammate's part, I say so.`,
                    )}
                </p>
            </div>

            <div className="skills__from cols" data-reveal>
                <p className="label">{t("Oppure parti da un progetto", "Or start from a project")}</p>
                <div className="skills__projects" role="group" aria-label={t("Accendi le tecnologie di un progetto", "Light up a project's technologies")}>
                    {SORTED_PROJECTS.map((p) => {
                        const lp = localizeProject(p, lang);
                        const on = project === p.id;
                        return (
                            <button
                                key={p.id}
                                type="button"
                                className={"skills__chip" + (on ? " is-on" : "")}
                                aria-pressed={on}
                                onClick={() => setProject(on ? null : p.id)}
                            >
                                <span className={on ? "paren" : undefined}>{lp.title}</span>
                                <sup className="mono">{PROJECT_SKILLS[p.id].length}</sup>
                            </button>
                        );
                    })}
                    {project && (
                        <button type="button" className="skills__chip muted" onClick={() => setProject(null)}>
                            {t("Mostra tutte ×", "Show all ×")}
                        </button>
                    )}
                </div>
                <p className="skills__from-note muted" aria-live="polite">
                    {project
                        ? t(
                              `Accese le ${lit!.length} tecnologie usate in ${localizeProject(SORTED_PROJECTS.find((p) => p.id === project)!, lang).title}.`,
                              `Lit up: the ${lit!.length} technologies used in ${localizeProject(SORTED_PROJECTS.find((p) => p.id === project)!, lang).title}.`,
                          )
                        : ""}
                </p>
            </div>

            <div className="skills__rows">
                {BY_CATEGORY.map((c, i) => (
                    <Row key={c.cat} index={i} cat={c.cat} skills={c.skills} lit={lit} />
                ))}
            </div>
        </section>
    );
}
