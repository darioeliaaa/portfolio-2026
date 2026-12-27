import type { MetadataRoute } from "next";
import { config } from "@/data/config";
import { SORTED_PROJECTS, projectHref } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
    // la data dell'ultima pubblicazione: dice a Google quando ripassare
    const lastModified = new Date();
    return [
        { url: config.site, lastModified, changeFrequency: "monthly", priority: 1 },
        { url: `${config.site}/siti-web`, lastModified, changeFrequency: "monthly", priority: 0.9 },
        { url: `${config.site}/cv`, lastModified, changeFrequency: "monthly", priority: 0.7 },
        { url: `${config.site}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
        ...SORTED_PROJECTS.map((p) => ({
            url: `${config.site}${projectHref(p.id)}`,
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.6,
        })),
    ];
}
