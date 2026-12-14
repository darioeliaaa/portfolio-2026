"use client";

import { usePathname } from "next/navigation";
import { config } from "@/data/config";
import { scrollToId } from "@/lib/scroll";
import { useT } from "@/lib/i18n";

export default function SiteFooter() {
    const pathname = usePathname();
    const t = useT();
    return (
        <footer className="site-footer">
            <span>
                {config.author} <span aria-hidden>✳</span> <span className="paren">{t("2023 – presente", "2023 – present")}</span>
            </span>
            <span className="site-footer__credit">{t("Progettato e scritto in Calabria, su un MacBook Air M4", "Designed and written in Calabria, on a MacBook Air M4")}</span>
            <span className="site-footer__links">
                <a href="/privacy" className="paren">
                    {t("Privacy e cookie", "Privacy and cookies")}
                </a>
                {pathname === "/" ? (
                    <button type="button" className="paren" onClick={() => scrollToId("top")}>
                        {t("Torna su", "Back to top")}
                    </button>
                ) : (
                    <a href="/" className="paren">
                        Home
                    </a>
                )}
            </span>
        </footer>
    );
}
