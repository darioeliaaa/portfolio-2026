"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { config } from "@/data/config";
import { lockScroll, prefersReducedMotion, scrollToId } from "@/lib/scroll";
import { getTheme } from "@/lib/ui";
import type { Workstation } from "@/three/workstation";
import HeroLogo from "./hero-logo";
import { useLang, useT } from "@/lib/i18n";

/** Quanto dura il giro del MacBook col Konami code, in secondi. */
const QUACK_SECONDS = 1.4;

const SOCIAL = [
    { href: config.social.github, label: "GitHub" },
    { href: config.social.linkedin, label: "LinkedIn" },
    { href: config.social.instagram, label: "Instagram" },
];

/** Ruoli che si scrivono uno dopo l'altro, come in un terminale. */
function RoleTyper() {
    const { lang } = useLang();
    const roles = lang === "en" ? config.rolesEn : config.roles;
    const [text, setText] = useState(roles[0]);
    useEffect(() => {
        setText(roles[0]);
        if (prefersReducedMotion()) return;
        let role = 0;
        let i = roles[0].length;
        let deleting = true;
        let timer = 0;
        const step = () => {
            const full = roles[role];
            if (deleting) {
                i--;
                if (i <= 0) {
                    deleting = false;
                    role = (role + 1) % roles.length;
                }
            } else {
                i++;
            }
            setText(roles[role].slice(0, Math.max(0, i)));
            let delay = deleting ? 28 : 55;
            if (!deleting && i >= roles[role].length) {
                deleting = true;
                delay = 2400;
            }
            void full;
            timer = window.setTimeout(step, delay);
        };
        timer = window.setTimeout(step, 2600);
        return () => window.clearTimeout(timer);
    }, [roles]);
    return (
        <p className="hero__role mono">
            {/* chi usa un lettore di schermo sente tutti i ruoli una volta, non la scrittura lettera per lettera */}
            <span className="sr-only">{roles.join(", ")}</span>
            <span aria-hidden>
                <span className="hero__prompt">&gt;</span> {text}
                <span className="hero__caret" />
            </span>
        </p>
    );
}

export default function Stage() {
    const stageRef = useRef<HTMLElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const slotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stage = stageRef.current!;
        const frame = frameRef.current!;
        const canvas = canvasRef.current!;
        const root = document.documentElement;
        const mobile = window.matchMedia("(max-width: 760px)").matches;
        const reduced = prefersReducedMotion();
        let seen = false;
        try {
            seen = sessionStorage.getItem("intro-vista") === "1";
        } catch {}
        // Chi arriva da un link a una sezione (/#progetti, /#contatti: header di /cv, pagine dei
        // progetti) vuole quella sezione: l'intro lo riporterebbe in cima con lo scroll bloccato.
        const hash = decodeURIComponent(location.hash.slice(1));
        const goingToSection = hash !== "" && hash !== "top" && document.getElementById(hash) !== null;
        const playIntro = !reduced && !seen && !goingToSection;

        let ws: Workstation | null = null;
        let disposed = false;
        let introDone = !playIntro;

        const finishIntro = () => {
            if (introDone) return;
            introDone = true;
            stage.classList.remove("is-dark");
            root.classList.remove("is-intro");
            lockScroll(false);
            try {
                sessionStorage.setItem("intro-vista", "1");
            } catch {}
            ws?.setIntro(1);
        };

        if (playIntro) {
            stage.classList.add("is-dark");
            root.classList.add("is-intro");
            lockScroll(true);
            window.scrollTo(0, 0);
        }
        // se la scena non arriva in tempo, il sito non resta al buio
        const safety = window.setTimeout(finishIntro, 6500);

        // il riquadro libero della prima schermata, in frazioni della finestra
        const measure = () => {
            const slot = slotRef.current;
            if (!ws || !slot) return;
            const r = slot.getBoundingClientRect();
            const W = frame.clientWidth || 1;
            const H = frame.clientHeight || 1;
            // come se la pagina fosse in cima, e solo la parte che si vede davvero (schermi molto bassi)
            const top = Math.max(0, r.top - stage.getBoundingClientRect().top);
            const bottom = Math.min(H, r.bottom - stage.getBoundingClientRect().top);
            const h = Math.max(H * 0.18, bottom - top);
            const cy = Math.min(1 - h / H / 2, (top + bottom) / 2 / H);
            ws.setHeroFrame({ cx: (r.left + r.width / 2) / W, cy, w: r.width / W, h: h / H });
        };
        const ro = new ResizeObserver(() => {
            ws?.setSize(frame.clientWidth, frame.clientHeight);
            measure();
        });
        ro.observe(frame);
        if (slotRef.current) ro.observe(slotRef.current);
        document.fonts?.ready.then(measure);

        const onTheme = (e: Event) => ws?.setTheme((e as CustomEvent<"light" | "dark">).detail);
        // Konami code: il MacBook fa un giro (se l'intro sta ancora girando, ci pensa lei a disegnare)
        let quackTimer = 0;
        const onQuack = () => {
            if (!ws || !introDone) return;
            ws.quack(QUACK_SECONDS);
            ws.start();
            window.clearTimeout(quackTimer);
            quackTimer = window.setTimeout(() => ws?.stop(), QUACK_SECONDS * 1000);
        };
        window.addEventListener("tema", onTheme);
        window.addEventListener("quack", onQuack);

        (async () => {
            try {
                const css = getComputedStyle(root);
                const fonts = {
                    serif: css.getPropertyValue("--font-instrument").trim() || "Georgia, serif",
                    mono: css.getPropertyValue("--font-jetbrains").trim() || "Menlo, monospace",
                    sans: css.getPropertyValue("--font-inter").trim() || "Arial, sans-serif",
                };
                await Promise.all([
                    document.fonts.load(`italic 300px ${fonts.serif}`),
                    document.fonts.load(`400 30px ${fonts.mono}`),
                    document.fonts.load(`600 22px ${fonts.sans}`),
                ]).catch(() => undefined);
                const { Workstation } = await import("@/three/workstation");
                if (disposed) return;
                ws = new Workstation(canvas, { fonts, theme: getTheme(), mobile });
                if (process.env.NODE_ENV !== "production") (window as unknown as { __postazione?: Workstation }).__postazione = ws;
                ws.setSize(frame.clientWidth, frame.clientHeight);
                measure();
                stage.classList.add("is-ready");

                if (playIntro && !introDone) {
                    window.clearTimeout(safety);
                    // L'intro avanza a passi di massimo 50 ms: se la pagina si blocca un attimo
                    // (la prima compilazione della scena), riprende da dove era invece di saltare.
                    const DURATION = 3.6;
                    let t = 0;
                    let last = 0;
                    let lit = false;
                    let shown = false;
                    let warm = 3; // qualche frame per compilare la scena prima di partire
                    const step = (now: number) => {
                        if (disposed || introDone) return;
                        if (warm > 0) {
                            warm--;
                            last = now;
                            ws?.setIntro(0);
                            requestAnimationFrame(step);
                            return;
                        }
                        t += Math.min(0.05, (now - last) / 1000) / DURATION;
                        last = now;
                        ws?.setIntro(Math.min(1, t));
                        if (!lit && t > 0.42) {
                            lit = true;
                            stage.classList.remove("is-dark");
                        }
                        if (!shown && t > 0.62) {
                            shown = true;
                            root.classList.remove("is-intro");
                        }
                        if (t >= 1) finishIntro();
                        else requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                } else {
                    ws.setIntro(1);
                    finishIntro();
                }
            } catch (err) {
                console.warn("Scena 3D non disponibile:", err);
                finishIntro();
            }
        })();

        return () => {
            disposed = true;
            window.clearTimeout(safety);
            window.clearTimeout(quackTimer);
            ro.disconnect();
            window.removeEventListener("tema", onTheme);
            window.removeEventListener("quack", onQuack);
            if (!introDone) {
                root.classList.remove("is-intro");
                lockScroll(false);
            }
            ws?.dispose();
        };
    }, []);

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        scrollToId(id);
    };
    const t = useT();

    return (
        <section id="top" ref={stageRef} className="stage section" aria-label={t("Presentazione", "Introduction")}>
            <div ref={frameRef} className="stage__frame">
                <canvas ref={canvasRef} className="stage__canvas" aria-hidden />
            </div>

            <div className="hero">
                <HeroLogo />
                <ul className="hero__plus cols" aria-label={t("Cosa faccio", "What I do")}>
                    <li style={{ ["--d" as string]: "0.1s" }}>+Full-Stack Developer</li>
                    <li style={{ ["--d" as string]: "0.18s" }}>{t("+Web & App Mobile", "+Web & Mobile Apps")}</li>
                    <li style={{ ["--d" as string]: "0.26s" }}>+Backend &amp; Web 3D</li>
                </ul>

                <div className="hero__main cols">
                    <div className="hero__side hero__side--left">
                        <p className="hero__hello">{t(`Ciao, sono ${config.author}.`, `Hi, I'm ${config.author}.`)}</p>
                        <p className="hero__study">{t("Studente di Informatica @ Unical", "CS student @ Unical")}</p>
                        <RoleTyper />
                    </div>
                    {/* spazio libero per il MacBook: la scena 3D lo misura e ci mette dentro il portatile */}
                    <div ref={slotRef} className="hero__slot" aria-hidden />
                    <div className="hero__side hero__side--right">
                        <p className="hero__tagline">{t(config.tagline, config.taglineEn)}</p>
                        <div className="hero__cta">
                            <Link href="/siti-web" className="btn btn--solid">
                                {t("Hai un'attività?", "Run a business?")} <span aria-hidden>→</span>
                            </Link>
                            <a href="#progetti" onClick={go("progetti")} className="btn">
                                {t("Guarda i progetti", "See the work")} <span aria-hidden>↓</span>
                            </a>
                            <Link href="/cv" className="btn btn--ghost">
                                CV
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="hero__foot">
                    <div className="hero__social">
                        {SOCIAL.map((s) => (
                            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="paren link-u">
                                {s.label}
                            </a>
                        ))}
                    </div>
                    <span className="hero__scroll mono" aria-hidden>
                        {t("Scorri · le competenze ↓", "Scroll · the skills ↓")}
                    </span>
                    <span className="hero__where">{t(config.location, config.locationEn)}</span>
                </div>
            </div>
        </section>
    );
}
