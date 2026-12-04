import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import { Arrow, slug } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Services: AI, software, data and marketing | Primeline IT Services",
    description: "AI agents and automation, web and app development, data and analytics, digital marketing, cybersecurity and e-commerce, built and run by one team.",
};

/** The nav's service links point at these anchors; a category takes the first one its name matches. */
function anchorFor(name: string) {
    const n = name.toLowerCase();
    if (/\bai\b|artificial|automation|machine/.test(n)) return "ai";
    if (/web|app|software|development/.test(n)) return "software";
    if (/data|analytic/.test(n)) return "data";
    if (/marketing|seo|social/.test(n)) return "marketing";
    return slug(name);
}

const approach = [
    { title: "Ideas from your own data", text: "We start from what your records show, not from a template, so the first build targets the work that costs the most." },
    { title: "Tested before it ships", text: "Every feature runs against real cases from your business before your customers see it." },
    { title: "Changed until it fits", text: "Prototypes go to your team early, and we revise until the people who use it every day are happy with it." },
    { title: "One clear process", text: "Design, build, launch and improve, with a written plan and a named engineer at each step." },
    { title: "Ready on launch day", text: "Search, analytics and launch campaigns are set up before release, so the product has visitors from the start." },
    { title: "Looked after afterwards", text: "We monitor, fix and improve what we built, and report what changed each month." },
];

export default async function ServicesPage() {
    const categories = await prisma.category.findMany({ orderBy: { id: "asc" }, include: { _count: { select: { projects: true } } } });
    const seen = new Set<string>();

    return (
        <>
            <PageHero
                title="AI, software, data and marketing, from one team"
                lead="We plan, build and run the systems behind your business: agents that take over routine work, the apps your customers use, the data that shows what is working and the marketing that brings people in."
                primary={{ href: "/contact#audit", label: "Book a free audit" }}
                secondary={{ href: "/portfolio", label: "See our work" }}
                facts={[
                    { label: "Practices", value: `${Math.max(categories.length, 4)} under one roof` },
                    { label: "First step", value: "A free audit" },
                    { label: "Stack", value: "Python, Next.js, Node" },
                    { label: "Clouds", value: "AWS, Google Cloud, Azure" },
                ]}
            />

            <section className="section flow" id="practices" aria-labelledby="practices-h">
                <div className="wrap">
                    <div className="section-head">
                        <h2 id="practices-h">Our practices. <span className="muted">Each one has its own engineers and links to the work it has shipped.</span></h2>
                    </div>
                    {categories.length === 0 && <p className="empty-note">Our services are being updated. Write to us and we will tell you how we can help.</p>}
                    {categories.map((category) => {
                        let id = anchorFor(category.name);
                        if (seen.has(id)) id = slug(category.name);
                        seen.add(id);
                        return (
                            <article key={category.id} className="service-row" id={id}>
                                <h2>{category.name}</h2>
                                <div>
                                    <p className="t-lead">{category.description || "Ask us about this practice and the projects we have shipped in it."}</p>
                                    <p className="meta-row">
                                        <span>{category._count.projects === 1 ? "1 project" : `${category._count.projects} projects`} in our portfolio</span>
                                    </p>
                                    <p>
                                        <a className="link" href={`/projects/category/${category.id}`}>See the work<Arrow /></a>
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="section" id="approach" aria-labelledby="approach-h">
                <div className="wrap">
                    <div className="section-head">
                        <h2 id="approach-h">How every project runs. <span className="muted">The same six habits, whatever we build.</span></h2>
                    </div>
                    <div className="grid">
                        {approach.map((item) => (
                            <article key={item.title} className="card card--row span-4 m-nolift">
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
