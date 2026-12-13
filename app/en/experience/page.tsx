import Link from "next/link";
import type { Metadata } from "next";

const ogTitle = "Business management system — adopted by Lucatex SARL";
const ogDescription = "Management application (Java / Spring Boot) designed and built by Armel Hugo Tekeng, then adopted by Lucatex SARL and used every day in production.";

export const metadata: Metadata = {
  title: `${ogTitle} | Armel Hugo Tekeng`,
  description: ogDescription,
  alternates: { canonical: "https://www.hugotekeng.com/en/experience" },
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: "https://www.hugotekeng.com/en/experience",
    type: "website",
    locale: "en_CA",
    images: [{ url: "https://www.hugotekeng.com/images/projects/ops-system/og.jpg", width: 1200, height: 627, alt: "Sign-in screen of the management system adopted by Lucatex SARL" }],
  },
};

const features = [
    {
        title: "Money transfers",
        text: "Standard and Xpress transfers with limit checks and automatic monthly archiving.",
    },
    {
        title: "Financial modules",
        text: "Daily reports, cash transfers, loans, bonuses, withdrawals and shortfall management.",
    },
    {
        title: "Role-based access",
        text: "Authentication, permissions and a dedicated dashboard for employee, owner and administrator.",
    },
    {
        title: "Control and traceability",
        text: "Locking of accounting days, targeted and revocable unlocking, full trace of authorizations.",
    },
];

export default function ExperienceENPage() {
    return (
        <section className="flex flex-col gap-10">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_30%)]" />

                <div className="relative flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <span className="inline-flex w-fit rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/70">
                            Built for real-world use
                        </span>

                        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                            A project adopted by a company
                        </h1>

                        <p className="max-w-3xl text-base leading-relaxed text-white/70 md:text-lg">
                            I designed and built a business management system that Lucatex SARL
                            decided to adopt. Its team uses it every day for operations, finance
                            and reporting.
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-sm text-white/60">Period</p>
                            <p className="mt-2 text-xl font-semibold">2025 — 2026</p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-sm text-white/60">My role</p>
                            <p className="mt-2 text-xl font-semibold">Backend designer and developer</p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-sm text-white/60">Technologies</p>
                            <p className="mt-2 text-xl font-semibold">Java · Spring Boot · PostgreSQL</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                <h2 className="text-xl font-semibold tracking-tight md:text-2xl">What the system covers</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {features.map((f) => (
                        <div key={f.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                            <p className="text-lg font-medium">{f.title}</p>
                            <p className="mt-2 text-sm leading-relaxed text-white/70">{f.text}</p>
                        </div>
                    ))}
                </div>

                <p className="mt-6 text-sm leading-relaxed text-white/60">
                    The code stays private because the system is used in production. The GitHub
                    repository presents the project, its architecture and its features.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                        href="/en/projects/ops-system"
                        className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/90"
                    >
                        View the case study →
                    </Link>
                    <a
                        href="https://github.com/hugo2422/systeme-gestion-lucatex"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:bg-white/10"
                    >
                        Overview on GitHub ↗
                    </a>
                </div>
            </div>
        </section>
    );
}
