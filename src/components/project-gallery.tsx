"use client";

import { useEffect, useRef, useState } from "react";
import { galleries, type GalleryShot, type GalleryView } from "@/data/galleries";
import { useT } from "@/lib/i18n";

/**
 * Le schermate desktop hanno anche una versione da 640 px (stesso nome, "-640" al posto di "-1280"):
 * sul telefono la schermata è larga meno di 300 px, e scaricare quella da 1280 costa il quadruplo.
 */
const railSrcSet = (s: GalleryShot) =>
    s.railW === 1280 ? `${s.rail.replace(/-1280\.webp$/, "-640.webp")} 640w, ${s.rail} 1280w` : undefined;
/** Larghezze come nel CSS: .gallery__rail--desktop .shot { width: min(760px, 74vw) } */
const RAIL_SIZES = "(max-width: 1027px) 74vw, 760px";

/** Le schermate del progetto (computer / telefono), con l'ingrandimento a tutto schermo. */
export function Gallery({ id, title, priority = false }: { id: string; title: string; /** Nella pagina del progetto la prima schermata è in vista subito: niente caricamento pigro. */ priority?: boolean }) {
    const g = galleries[id];
    const views = g ? (Object.keys(g.views) as GalleryView[]).filter((v) => g.views[v]?.length) : [];
    const [view, setView] = useState<GalleryView>(views[0] ?? "desktop");
    const [zoom, setZoom] = useState<number | null>(null);
    const railRef = useRef<HTMLDivElement>(null);
    const t = useT();

    useEffect(() => {
        setView(views[0] ?? "desktop");
        setZoom(null);
        railRef.current?.scrollTo({ left: 0 });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    useEffect(() => {
        if (zoom === null) return;
        const onKey = (e: KeyboardEvent) => {
            const shots = g?.views[view] ?? [];
            if (e.key === "ArrowRight") setZoom((z) => (z === null ? z : (z + 1) % shots.length));
            if (e.key === "ArrowLeft") setZoom((z) => (z === null ? z : (z - 1 + shots.length) % shots.length));
            if (e.key === "Escape") {
                e.stopPropagation();
                setZoom(null);
            }
        };
        window.addEventListener("keydown", onKey, true);
        return () => window.removeEventListener("keydown", onKey, true);
    }, [zoom, g, view]);

    if (!g || !views.length) return null;
    const shots = g.views[view] ?? [];
    const frameLabel = g.kind === "web" ? g.host : g.title ?? title;

    const scrollBy = (d: number) => railRef.current?.scrollBy({ left: d * railRef.current.clientWidth * 0.8, behavior: "smooth" });

    return (
        <div className="gallery">
            <div className="gallery__bar">
                <p className="mono">
                    {shots.length} {shots.length === 1 ? t("schermata", "screen") : t("schermate", "screens")} · {view === "desktop" ? "desktop" : t("telefono", "phone")}
                </p>
                <div className="gallery__tools">
                    {views.length > 1 &&
                        views.map((v) => (
                            <button key={v} type="button" onClick={() => setView(v)} className={view === v ? "paren" : "muted"} aria-pressed={view === v}>
                                {v === "desktop" ? "Desktop" : t("Telefono", "Phone")}
                            </button>
                        ))}
                    <button type="button" onClick={() => scrollBy(-1)} aria-label={t("Schermate precedenti", "Previous screens")}>
                        ←
                    </button>
                    <button type="button" onClick={() => scrollBy(1)} aria-label={t("Schermate successive", "Next screens")}>
                        →
                    </button>
                </div>
            </div>
            <div className={"gallery__rail gallery__rail--" + view} ref={railRef} tabIndex={0} role="region" aria-label={t("Schermate del progetto", "Project screens")}>
                {shots.map((s: GalleryShot, i) => (
                    <figure key={s.full} className="shot">
                        <button type="button" className={"shot__frame shot__frame--" + (view === "mobile" ? "phone" : g.kind)} onClick={() => setZoom(i)}>
                            {view !== "mobile" && (
                                <span className="shot__chrome" aria-hidden>
                                    <i />
                                    <i />
                                    <i />
                                    <span className="shot__url">
                                        {frameLabel}
                                        {g.kind === "web" && s.path ? s.path : ""}
                                    </span>
                                </span>
                            )}
                            <img
                                src={s.rail}
                                srcSet={railSrcSet(s)}
                                sizes={railSrcSet(s) ? RAIL_SIZES : undefined}
                                alt={s.label}
                                width={s.railW}
                                height={Math.round((s.h / s.w) * s.railW)}
                                loading={priority && i === 0 ? "eager" : "lazy"}
                                fetchPriority={priority && i === 0 ? "high" : undefined}
                                decoding="async"
                            />
                        </button>
                        <figcaption>
                            <span className="mono">{String(i + 1).padStart(2, "0")}</span> {s.label}
                        </figcaption>
                    </figure>
                ))}
            </div>

            {zoom !== null && shots[zoom] && (
                <div className="lightbox" role="dialog" aria-modal="true" aria-label={shots[zoom].label} onClick={() => setZoom(null)}>
                    <img src={shots[zoom].full} alt={shots[zoom].label} onClick={(e) => e.stopPropagation()} />
                    <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
                        <button type="button" onClick={() => setZoom((z) => (z! - 1 + shots.length) % shots.length)}>
                            ← {t("Precedente", "Previous")}
                        </button>
                        <span>
                            {zoom + 1} / {shots.length} · {shots[zoom].label}
                        </span>
                        <button type="button" onClick={() => setZoom((z) => (z! + 1) % shots.length)}>
                            {t("Successiva", "Next")} →
                        </button>
                        <button type="button" className="paren" onClick={() => setZoom(null)}>
                            {t("Chiudi", "Close")}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
