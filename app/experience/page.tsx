import Link from "next/link";
import type { Metadata } from "next";

const ogTitle = "Système de gestion d’entreprise — adopté par Lucatex SARL";
const ogDescription = "Application de gestion (Java / Spring Boot) conçue et développée par Armel Hugo Tekeng, puis adoptée par Lucatex SARL et utilisée chaque jour en production.";

export const metadata: Metadata = {
  title: `${ogTitle} | Armel Hugo Tekeng`,
  description: ogDescription,
  alternates: { canonical: "https://www.hugotekeng.com/experience" },
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: "https://www.hugotekeng.com/experience",
    type: "website",
    locale: "fr_CA",
    images: [{ url: "https://www.hugotekeng.com/images/projects/ops-system/og.jpg", width: 1200, height: 627, alt: "Écran de connexion du système de gestion adopté par Lucatex SARL" }],
  },
};

const features = [
    {
        title: "Envois d’argent",
        text: "Envois classiques et Xpress avec contrôle des limites et archivage mensuel automatique.",
    },
    {
        title: "Modules financiers",
        text: "Rapports journaliers, transferts de caisse, prêts, primes, retraits et gestion des manquants.",
    },
    {
        title: "Accès par rôle",
        text: "Authentification, permissions et tableau de bord dédié pour l’employé, le patron et l’administrateur.",
    },
    {
        title: "Contrôle et traçabilité",
        text: "Verrouillage des journées comptables, déverrouillage ciblé et révocable, trace complète des autorisations.",
    },
];

export default function ExperiencePage() {
    return (
        <section className="flex flex-col gap-10">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_30%)]" />

                <div className="relative flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <span className="inline-flex w-fit rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/70">
                            Réalisation en entreprise
                        </span>

                        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                            Projet adopté en entreprise
                        </h1>

                        <p className="max-w-3xl text-base leading-relaxed text-white/70 md:text-lg">
                            J’ai conçu et développé un système de gestion d’entreprise que Lucatex SARL
                            a décidé d’adopter. Son équipe l’utilise chaque jour pour ses opérations,
                            ses finances et ses rapports.
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-sm text-white/60">Période</p>
                            <p className="mt-2 text-xl font-semibold">2025 — 2026</p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-sm text-white/60">Mon rôle</p>
                            <p className="mt-2 text-xl font-semibold">Concepteur et développeur back-end</p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-sm text-white/60">Technologies</p>
                            <p className="mt-2 text-xl font-semibold">Java · Spring Boot · PostgreSQL</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                <h2 className="text-xl font-semibold tracking-tight md:text-2xl">Ce que couvre le système</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {features.map((f) => (
                        <div key={f.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-lg font-medium">{f.title}</p>
                            <p className="mt-2 text-sm leading-relaxed text-white/70">{f.text}</p>
                        </div>
                    ))}
                </div>

                <p className="mt-6 text-sm leading-relaxed text-white/60">
                    Le code reste privé, car le système est utilisé en production. Le dépôt GitHub présente
                    le projet, son architecture et ses fonctionnalités.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                        href="/projects/ops-system"
                        className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/90"
                    >
                        Voir l’étude de cas →
                    </Link>
                    <a
                        href="https://github.com/hugo2422/systeme-gestion-lucatex"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:bg-white/10"
                    >
                        Présentation sur GitHub ↗
                    </a>
                </div>
            </div>
        </section>
    );
}
