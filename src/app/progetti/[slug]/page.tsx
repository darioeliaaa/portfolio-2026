import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { config } from "@/data/config";
import { GROUP_LABEL, SORTED_PROJECTS, projectBySlug, projectHref, projectSlug } from "@/data/projects";
import ProjectPage from "@/components/project-page";

/**
 * Una pagina per ogni progetto: lo stesso contenuto della scheda che si apre sulla
 * home, ma con un indirizzo suo. Serve a Google (che così legge i case study) e a
 * chi vuole mandare a qualcuno il link diretto a un progetto.
 */

// solo i progetti che esistono: qualsiasi altro indirizzo finisce sulla 404
export const dynamicParams = false;

export function generateStaticParams() {
    return SORTED_PROJECTS.map((p) => ({ slug: projectSlug(p.id) }));
}

/** Google taglia le descrizioni oltre i ~160 caratteri. */
const clip = (s: string, max = 158) => (s.length <= max ? s : s.slice(0, s.lastIndexOf(" ", max - 1)).replace(/[\s,.;:·—-]+$/, "") + "…");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const p = projectBySlug(slug);
    if (!p) return {};
    const description = clip(`${p.lead} ${GROUP_LABEL[p.group]} · ${p.category}, di ${config.author}.`);
    const url = projectHref(p.id);
    return {
        title: p.title,
        description,
        alternates: { canonical: url },
        openGraph: {
            title: `${p.title} — ${config.author}`,
            description,
            url,
            siteName: config.author,
            locale: "it_IT",
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title: `${p.title} — ${config.author}`,
            description,
        },
    };
}

export default async function ProjectRoute({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projectBySlug(slug);
    if (!project) notFound();

    const url = `${config.site}${projectHref(project.id)}`;

    // dati strutturati: chi l'ha fatto (lo stesso Dario Elia della home) e dove sta nel sito
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${url}#progetto`,
                name: project.title,
                headline: project.title,
                description: project.lead,
                genre: project.category,
                url,
                image: `${config.site}${project.src}`,
                inLanguage: "it-IT",
                author: { "@id": `${config.site}/#dario` },
                keywords: [...project.skills.frontend, ...project.skills.backend].join(", "),
                ...(project.live && project.live !== "#" ? { sameAs: project.live } : {}),
                ...(project.github ? { codeRepository: project.github } : {}),
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: config.author, item: config.site },
                    { "@type": "ListItem", position: 2, name: "Progetti", item: `${config.site}/#progetti` },
                    { "@type": "ListItem", position: 3, name: project.title, item: url },
                ],
            },
        ],
    };

    return (
        <article className="ppage">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <ProjectPage id={project.id} />
        </article>
    );
}
