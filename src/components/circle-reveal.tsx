"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/scroll";

/**
 * Il cerchio nero tra una sezione e l'altra.
 * "in": un punto che si allarga fino a coprire tutto (entrata nei Progetti).
 * "out": lo stesso movimento al contrario: si stringe a un punto che poi sale via con la pagina (uscita verso Chi sono).
 */
export default function CircleReveal({ mode }: { mode: "in" | "out" }) {
    const wrap = useRef<HTMLDivElement>(null);
    const dot = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const set = (s: number) => {
            if (dot.current) dot.current.style.transform = `translate(-50%, -50%) scale(${Math.max(0, s)})`;
        };
        // "out" parte solo quando i Progetti sono usciti del tutto e il cerchio copre lo schermo:
        // così si restringe senza lasciare vedere il bordo dritto della sezione nera.
        const scale = (p: number) =>
            mode === "out"
                ? // grande quanto lo schermo all'inizio, poi un punto che sale e se ne va con la pagina,
                  // come quello che arriva dal basso prima dei Progetti
                  p < 0.9
                    ? 1 - (p / 0.9) * 0.97
                    : 0.03
                : // compare un punto, poi si allarga fino a coprire tutto prima che arrivi la sezione nera
                  p < 0.3
                  ? 0
                  : p < 0.45
                    ? ((p - 0.3) / 0.15) * 0.03
                    : 0.03 + Math.pow((p - 0.45) / 0.5, 1.6) * 0.97;
        const st = ScrollTrigger.create({
            trigger: wrap.current,
            start: mode === "in" ? "top bottom" : "top top",
            end: "bottom bottom",
            onUpdate: (self) => set(scale(self.progress)),
            onRefresh: (self) => {
                if (mode === "out" || self.progress >= 0.95) set(scale(self.progress));
            },
        });
        return () => st.kill();
    }, [mode]);

    return (
        <div ref={wrap} className={"circle-reveal circle-reveal--" + mode} aria-hidden>
            <div className="circle-reveal__sticky">
                <div ref={dot} className="circle-reveal__dot" style={{ transform: `translate(-50%, -50%) scale(${mode === "in" ? 0 : 1})` }} />
            </div>
        </div>
    );
}
