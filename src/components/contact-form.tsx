"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { planByName, subjectForPlan } from "@/data/pricing-plans";
import { toast } from "@/lib/ui";
import { useLang } from "@/lib/i18n";

/** Il messaggio parte dal sito: POST alla rotta interna, che invia l'email lato server. */
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || "/api/contact";

const SUBJECTS = [
    "Sito vetrina / Landing page",
    "E-commerce",
    "Web app / Portale su misura",
    "App mobile",
    "Manutenzione o restyling",
    "Proposta di lavoro",
    "Altro",
] as const;

/** Le voci del menu in inglese: il valore inviato resta quello italiano, così le email che ricevo sono uniformi. */
const SUBJECTS_EN: Record<(typeof SUBJECTS)[number], string> = {
    "Sito vetrina / Landing page": "Showcase website / Landing page",
    "E-commerce": "E-commerce",
    "Web app / Portale su misura": "Custom web app / Portal",
    "App mobile": "Mobile app",
    "Manutenzione o restyling": "Maintenance or redesign",
    "Proposta di lavoro": "Job offer",
    Altro: "Other",
};

const makeSchema = (en: boolean) =>
    z.object({
        fullName: z.string().min(2, en ? "Your full name needs at least 2 characters" : "Il nome completo deve contenere almeno 2 caratteri"),
        email: z.string().email(en ? "Enter a valid email address" : "Inserisci un indirizzo email valido"),
        subject: z.string().min(1, en ? "Choose what you need" : "Seleziona di cosa hai bisogno"),
        message: z.string().min(10, en ? "Your message needs at least 10 characters" : "Il messaggio deve contenere almeno 10 caratteri"),
    });
type Errors = Partial<Record<"fullName" | "email" | "subject" | "message", string>>;

export default function ContactForm() {
    const { lang } = useLang();
    const en = lang === "en";
    const L = (it: string, eng: string) => (en ? eng : it);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState<string>(SUBJECTS[0]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [sendError, setSendError] = useState("");
    const [errors, setErrors] = useState<Errors>({});
    const honeypot = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);

    const applyPlan = useCallback((planName: string) => {
        if (planName === "Manutenzione & Hosting") {
            setSubject("Manutenzione o restyling");
            setMessage(
                document.documentElement.getAttribute("data-lang") === "en"
                    ? "I'm interested in the Maintenance & Hosting package (€50/month).\n\n"
                    : "Mi interessa il pacchetto Manutenzione & Hosting (50€/mese).\n\n",
            );
        } else {
            const plan = planByName(planName);
            if (!plan) return;
            setSubject(subjectForPlan(plan.name));
            setMessage(
                document.documentElement.getAttribute("data-lang") === "en"
                    ? `I'd like a quote for: ${plan.en.name} (from ${plan.price}).\n\n`
                    : `Vorrei un preventivo per: ${plan.name} (da ${plan.price}).\n\n`,
            );
        }
        setSent(false);
        window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 1500);
    }, []);

    // dai bottoni di Tariffe, e da un link condiviso con ?piano=...
    useEffect(() => {
        const onPlan = (e: Event) => applyPlan((e as CustomEvent<string>).detail);
        window.addEventListener("preventivo", onPlan);
        const fromUrl = new URLSearchParams(window.location.search).get("piano");
        if (fromUrl) applyPlan(fromUrl);
        return () => window.removeEventListener("preventivo", onPlan);
    }, [applyPlan]);

    const submit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});
        setSendError("");
        if (honeypot.current?.value) {
            setSent(true);
            return;
        }
        const result = makeSchema(en).safeParse({ fullName, email, subject, message });
        if (!result.success) {
            const next: Errors = {};
            result.error.issues.forEach((issue) => {
                const k = issue.path[0] as keyof Errors;
                if (!next[k]) next[k] = issue.message;
            });
            setErrors(next);
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({ name: fullName, email, subject, message, company: honeypot.current?.value ?? "" }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || L("Non sono riuscito a inviare il messaggio. Riprova tra poco.", "I couldn't send the message. Please try again shortly."));
            toast({ title: L("Messaggio inviato 🎉", "Message sent 🎉"), description: L("Grazie! Ti rispondo il prima possibile.", "Thanks! I'll get back to you as soon as I can.") });
            setSent(true);
            setFullName("");
            setEmail("");
            setSubject(SUBJECTS[0]);
            setMessage("");
        } catch (err) {
            const msg = err instanceof Error ? err.message : L("Non sono riuscito a inviare il messaggio. Riprova tra poco.", "I couldn't send the message. Please try again shortly.");
            setSendError(msg);
            toast({ title: L("Invio non riuscito", "Sending failed"), description: msg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="cform" onSubmit={submit} noValidate>
            <span className="cform__mark cform__mark--tl" aria-hidden>+</span>
            <span className="cform__mark cform__mark--tr" aria-hidden>+</span>
            <span className="cform__mark cform__mark--bl" aria-hidden>+</span>
            <span className="cform__mark cform__mark--br" aria-hidden>+</span>

            <p className="cform__title">{L("Scrivimi due righe", "Drop me a line")}</p>
            <p className="cform__hint muted">{L("Più dettagli mi dai, più preciso sarà il preventivo.", "The more detail you give me, the more precise the quote.")}</p>

            <div className="cform__hp" aria-hidden>
                <label htmlFor="company-website">{L("Non compilare questo campo", "Leave this field empty")}</label>
                <input ref={honeypot} id="company-website" name="company-website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="cform__row">
                <label htmlFor="cf-name">{L("Nome completo", "Full name")}</label>
                <input
                    id="cf-name"
                    name="name"
                    placeholder={L("Il tuo nome", "Your name")}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                        setFullName(e.target.value);
                        setErrors((p) => ({ ...p, fullName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "err-name" : undefined}
                />
                {errors.fullName && <p id="err-name" className="cform__err">{errors.fullName}</p>}
            </div>
            <div className="cform__row">
                <label htmlFor="cf-email">{L("Indirizzo email", "Email address")}</label>
                <input
                    id="cf-email"
                    name="email"
                    type="email"
                    placeholder={L("tu@esempio.com", "you@example.com")}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                />
                {errors.email && <p id="err-email" className="cform__err">{errors.email}</p>}
            </div>
            <div className="cform__row">
                <label htmlFor="cf-subject">{L("Di cosa hai bisogno?", "What do you need?")}</label>
                <select id="cf-subject" name="subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
                    {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                            {L(s, SUBJECTS_EN[s])}
                        </option>
                    ))}
                </select>
            </div>
            <div className="cform__row">
                <label htmlFor="cf-message">{L("Il tuo messaggio", "Your message")}</label>
                <div className="cform__msg">
                    <textarea
                        ref={messageRef}
                        id="cf-message"
                        name="message"
                        rows={5}
                        placeholder={L("Parlami del tuo progetto: obiettivi, tempi e budget indicativo…", "Tell me about your project: goals, timing and a rough budget…")}
                        value={message}
                        onChange={(e) => {
                            setMessage(e.target.value);
                            setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "err-message" : "hint-message"}
                    />
                    <button type="submit" className="cform__send" disabled={loading}>
                        {loading ? L("Invio…", "Sending…") : <span className="paren">{L("Invia messaggio", "Send message")}</span>}
                    </button>
                </div>
                {errors.message && <p id="err-message" className="cform__err">{errors.message}</p>}
                <p id="hint-message" className="cform__privacy muted">
                    {L("Uso i tuoi dati solo per risponderti, e non li cedo a nessuno.", "I only use your data to reply to you, and never pass it on.")}{" "}
                    <a href="/privacy" className="link-u">
                        {L("Informativa privacy", "Privacy notice")}
                    </a>
                </p>
            </div>
            {sendError && (
                <p role="alert" className="cform__alert">
                    {sendError}
                </p>
            )}
            {sent && !sendError && (
                <p role="status" className="cform__ok">
                    {L("Messaggio inviato. Grazie! Ti rispondo il prima possibile.", "Message sent. Thanks! I'll get back to you as soon as I can.")}
                </p>
            )}
        </form>
    );
}
