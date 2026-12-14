"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { config } from "@/data/config";
import { EXPERIENCE, EXPERIENCE_EN, SKILLS } from "@/data/constants";
import { useLang, useT } from "@/lib/i18n";
import { projects } from "@/data/projects";
import { gsap, ScrollTrigger } from "@/lib/scroll";

const FOCUS = [
    {
        title: "Frontend",
        desc: "Interfacce reattive con Angular, React e Next.js. Attenzione maniacale a dettagli, accessibilità e micro-interazioni.",
        en: "Responsive interfaces with Angular, React and Next.js. Obsessive attention to detail, accessibility and micro-interactions.",
    },
    {
        title: "Backend",
        desc: "API REST solide in Java e Spring Boot, database relazionali progettati per reggere davvero il carico.",
        en: "Solid REST APIs in Java and Spring Boot, relational databases designed to really take the load.",
    },
    {
        title: "Web 3D & Motion",
        desc: "Scene interattive, animazioni scroll-driven e quel tocco in più che fa ricordare un sito.",
        en: "Interactive scenes, scroll-driven animation and that extra touch that makes a site memorable.",
    },
];

/** La presentazione divisa in due paragrafi, come nel portfolio precedente. */
const split = (text: string) =>
    text.split(". ").reduce<string[]>((acc, sentence, i) => {
        const idx = i < 2 ? 0 : 1;
        acc[idx] = (acc[idx] ? acc[idx] + " " : "") + sentence.replace(/\.?$/, ".");
        return acc;
    }, []);
const BIO = { it: split(config.description.long), en: split(config.description.longEn) };

const STATS = [
    { value: 23, label: "anni", en: "years old" },
    { value: projects.length, label: "progetti", en: "projects" },
    { value: Object.keys(SKILLS).length, label: "tecnologie", en: "technologies" },
    { value: 2023, label: "dal", en: "since", plain: true },
];

/** Il riassunto per chi ha fretta, con il curriculum da scaricare o da leggere qui. */
const BRIEF = [
    { k: "Università", ken: "University", v: "Università della Calabria (Unical), DEMACS", ven: "University of Calabria (Unical), DEMACS" },
    { k: "Corso", ken: "Degree", v: "Laurea triennale in Informatica, in corso, con la tesi su Gotcha", ven: "Bachelor's in Computer Science, in progress, thesis on Gotcha" },
    { k: "Base", ken: "Based in", v: config.location, ven: config.locationEn },
    { k: "Lingue", ken: "Languages", v: "Italiano madrelingua, inglese B2", ven: "Italian native, English B2" },
    { k: "Stack principale", ken: "Main stack", v: "Java · Spring Boot · Angular · Next.js · Kotlin", ven: "Java · Spring Boot · Angular · Next.js · Kotlin" },
    { k: "Cerco", ken: "Looking for", v: "La prima occasione come sviluppatore, e progetti freelance", ven: "My first developer role, and freelance projects" },
];

function Counter({ value, plain }: { value: number; plain?: boolean }) {
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        const el = ref.current!;
        if (plain) return;
        const state = { v: 0 };
        const st = ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () =>
                gsap.to(state, {
                    v: value,
                    duration: 1.4,
                    ease: "power3.out",
                    onUpdate: () => {
                        el.textContent = String(Math.round(state.v));
                    },
                }),
        });
        return () => st.kill();
    }, [value, plain]);
    return (
        <span ref={ref} className="about__stat-n">
            {value}
        </span>
    );
}

export default function About() {
    const { lang } = useLang();
    const t = useT();
    const monogram = config.author
        .split(" ")
        .map((w) => w[0])
        .join("");

    return (
        <section id="chi-sono" className="section about" aria-labelledby="about-title">
            <div className="about__hero">
                <h2 id="about-title" className="about__word outline-word" data-reveal>
                    {t("Chi sono", "About me")}
                </h2>
                <div className="about__intro cols">
                    <figure className="about__photo" data-reveal>
                        <span className="objtag mono">dario.jpg</span>
                        {config.avatar ? (
                            <img src={config.avatar} alt={config.author} width={1000} height={1250} loading="lazy" decoding="async" />
                        ) : (
                            <span className="about__mono" aria-hidden>
                                {monogram}
                            </span>
                        )}
                        <figcaption className="mono">Unical · DEMACS</figcaption>
                    </figure>
                    <div className="about__text" data-reveal style={{ ["--d" as string]: "0.1s" }}>
                        <p className="about__kicker mono">{t("Dietro al codice", "Behind the code")}</p>
                        <p className="about__lede">
                            {t(
                                "Scrivo codice come se il progetto fosse mio, anche quando non lo è.",
                                "I write code as if the project were mine, even when it isn't.",
                            )}
                        </p>
                        {BIO[lang].map((p, i) => (
                            <p key={i} className="about__p">
                                {p}
                            </p>
                        ))}
                        <Link href="/cv" className="about__cv paren link-u">
                            {t("Curriculum completo ↗", "Full résumé ↗")}
                        </Link>
                    </div>
                </div>
            </div>

            <dl className="about__stats cols" data-reveal>
                {STATS.map((s) => (
                    <div key={s.label} className="about__stat">
                        <dt className="mono muted">{t(s.label, s.en)}</dt>
                        <dd>
                            <Counter value={s.value} plain={s.plain} />
                        </dd>
                    </div>
                ))}
            </dl>

            <ul className="about__focus cols">
                {FOCUS.map((f, i) => (
                    <li key={f.title} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
                        <p className="mono muted">(0{i + 1})</p>
                        <h3>{f.title}</h3>
                        <p>{t(f.desc, f.en)}</p>
                    </li>
                ))}
            </ul>

            <div className="path" aria-labelledby="path-title">
                <div className="path__head cols" data-reveal>
                    <p className="mono">{t("Percorso", "Path")}</p>
                    <h3 id="path-title" className="path__title">
                        {t("Formazione", "Education")} <em>&amp;</em> {t("Esperienza", "Experience")}
                    </h3>
                    <p className="path__sub muted">
                        {t("Dove ho studiato, cosa ho costruito e cosa mi ha portato fin qui.", "Where I studied, what I built and what got me here.")}
                    </p>
                </div>
                <ol className="path__list">
                    {EXPERIENCE.map((it) => ({ ...it, ...(lang === "en" ? EXPERIENCE_EN[it.id] : {}) })).map((e) => (
                        <li key={e.id} className="path__item cols" data-reveal>
                            <div className="path__when">
                                <p className="mono">
                                    {e.startDate} — {e.endDate}
                                </p>
                                <p className="path__kind">
                                    {e.current && <span className="path__dot" role="img" aria-label={t("in corso", "ongoing")} />}
                                    {e.kind === "education" ? t("Formazione", "Education") : t("Esperienza", "Experience")}
                                </p>
                            </div>
                            <div className="path__what">
                                <h4>{e.title}</h4>
                                <p className="path__org muted">{e.company}</p>
                                <ul className="path__desc">
                                    {e.description.map((d, i) => (
                                        <li key={i}>{d}</li>
                                    ))}
                                </ul>
                                {e.skills.length > 0 && (
                                    <p className="path__skills mono">{e.skills.map((s) => SKILLS[s].label).join(" · ")}</p>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            <div className="brief cols" aria-labelledby="brief-title">
                <div className="brief__head">
                    <p className="mono">{t("In breve", "In short")}</p>
                </div>
                <h3 id="brief-title" className="path__title">
                    {t("Il riassunto, con il curriculum.", "The summary, with my résumé.")}
                </h3>
                <dl className="brief__list" data-reveal>
                    {BRIEF.map((b) => (
                        <div key={b.k} className="brief__item">
                            <dt className="mono muted">{t(b.k, b.ken)}</dt>
                            <dd>{t(b.v, b.ven)}</dd>
                        </div>
                    ))}
                </dl>
                <div className="brief__actions">
                    <a href={config.cv.href} download={config.cv.filename} className="btn btn--solid">
                        {t("Scarica il curriculum ↓", "Download my résumé ↓")}
                    </a>
                    <Link href="/cv" className="btn">
                        {t("Leggilo qui", "Read it here")}
                    </Link>
                </div>
                {lang === "en" && (
                    <p className="brief__note muted">The résumé is in Italian.</p>
                )}
            </div>
        </section>
    );
}
