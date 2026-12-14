import { SKILLS } from "./constants";
import { SkillNames } from "./skill-keys";
import { SORTED_PROJECTS, type Project } from "./projects";

/**
 * In quali progetti ho usato ogni tecnologia, per collegare la sezione Skills ai Progetti.
 * Quasi tutto si ricava dallo stack scritto in ogni progetto; qui sotto solo i nomi che
 * lì sono scritti diversi e le tecnologie che non compaiono nello stack ma sono descritte
 * nel testo del progetto o nella descrizione della skill.
 */
const ALIASES: Partial<Record<SkillNames, string[]>> = {
    [SkillNames.TAILWIND]: ["tailwind"],
    [SkillNames.NEON]: ["neon db"],
    [SkillNames.CLOUDFLARE]: ["cloudflare"],
};

const EXTRA: Partial<Record<SkillNames, string[]>> = {
    [SkillNames.SPRING_SECURITY]: ["tripify"],
    [SkillNames.JWT]: ["tripify"],
    [SkillNames.OAUTH2]: ["tripify"],
    [SkillNames.MICROSERVICES]: ["tripify"],
    [SkillNames.WEBSOCKET]: ["tripify"],
    [SkillNames.MVVM]: ["tripify"],
    [SkillNames.MAVEN]: ["tripify"],
    [SkillNames.REST]: ["tripify", "moneymind"],
    [SkillNames.SQL]: ["tripify", "moneymind", "wavely", "bulloneco"],
};

const norm = (s: string) => s.trim().toLowerCase();

function projectsFor(skill: SkillNames): Project[] {
    const names = [norm(SKILLS[skill].label), ...(ALIASES[skill] ?? [])];
    const extra = new Set(EXTRA[skill] ?? []);
    return SORTED_PROJECTS.filter((p) => {
        if (extra.has(p.id)) return true;
        if ((skill === SkillNames.GITHUB || skill === SkillNames.GIT) && p.github) return true;
        return [...p.skills.frontend, ...p.skills.backend].some((s) => names.includes(norm(s)));
    });
}

/** Tecnologia → progetti (nell'ordine della home). */
export const SKILL_PROJECTS = Object.fromEntries(
    Object.values(SkillNames).map((k) => [k, projectsFor(k).map((p) => p.id)]),
) as Record<SkillNames, string[]>;

/** Progetto → tecnologie della sezione Skills. */
export const PROJECT_SKILLS: Record<string, SkillNames[]> = Object.fromEntries(
    SORTED_PROJECTS.map((p) => [p.id, (Object.keys(SKILL_PROJECTS) as SkillNames[]).filter((k) => SKILL_PROJECTS[k].includes(p.id))]),
);
