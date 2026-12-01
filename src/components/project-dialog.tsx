"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projectHref, type Project } from "@/data/projects";
import { lockScroll } from "@/lib/scroll";
import ProjectDetail from "./project-detail";

export default function ProjectDialog({
    project,
    index,
    total,
    groupLabel,
    groupNote,
    onClose,
    onStep,
}: {
    project: Project | null;
    index: number;
    total: number;
    groupLabel: string;
    groupNote: string | null;
    onClose: () => void;
    onStep: (d: number) => void;
}) {
    const open = project !== null;
    const panelRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const returnFocus = useRef<HTMLElement | null>(null);
    // il pannello vive nel body: dentro la sezione Progetti finirebbe sotto l'header
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    useEffect(() => {
        if (!open) return;
        returnFocus.current = document.activeElement as HTMLElement;
        lockScroll(true);
        closeRef.current?.focus({ preventScroll: true });
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "Tab" && panelRef.current) {
                const f = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex='0']");
                if (!f.length) return;
                const first = f[0];
                const last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            lockScroll(false);
            returnFocus.current?.focus({ preventScroll: true });
        };
    }, [open, onClose]);

    useEffect(() => {
        panelRef.current?.scrollTo({ top: 0 });
    }, [project?.id]);

    if (!mounted) return null;
    return createPortal(
        <div className={"pdialog" + (open ? " is-open" : "")} aria-hidden={!open} inert={!open} onClick={onClose}>
            <div
                ref={panelRef}
                className="pdialog__panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="pdialog-title"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
            >
                {project && (
                    <>
                        <div className="pdialog__top">
                            <button ref={closeRef} type="button" className="paren" onClick={onClose}>
                                Chiudi
                            </button>
                            <span className="mono">
                                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                            </span>
                            <span className="pdialog__steps">
                                <button type="button" className="paren" onClick={() => onStep(-1)}>
                                    Precedente
                                </button>
                                <button type="button" className="paren" onClick={() => onStep(1)}>
                                    Successivo
                                </button>
                            </span>
                        </div>

                        <ProjectDetail
                            project={project}
                            groupLabel={groupLabel}
                            groupNote={groupNote}
                            titleAs="h3"
                            titleId="pdialog-title"
                            pageHref={projectHref(project.id)}
                        />
                    </>
                )}
            </div>
        </div>,
        document.body,
    );
}
