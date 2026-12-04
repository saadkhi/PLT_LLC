import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import Shader from "@/components/site/Shader";
import { Arrow, Index, Label, practiceKey, practiceLook, slug } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Services: AI, software, data and marketing | Primeline IT Services",
    description: "AI agents and automation, web and app development, data and analytics, digital marketing, cybersecurity and e-commerce, built and run by one team.",
};

const approach = [
    { title: "Ideas from your own data", text: "We start from what your records show, not from a template, so the first build targets the work that costs the most." },
    { title: "Tested before it ships", text: "Every feature runs against real cases from your business before your customers see it." },
    { title: "Changed until it fits", text: "Prototypes go to your team early, and we revise until the people who use it every day are happy with it." },
    { title: "One clear process", text: "Design, build, launch and improve, with a written plan and a named engineer at each step." },
    { title: "Ready on launch day", text: "Search, analytics and launch campaigns are set up before release, so the product has visitors from the start." },
    { title: "Looked after afterwards", text: "We monitor, fix and improve what we built, and report what changed each month." },
];

const stack = ["OpenAI", "Claude", "Hugging Face", "LangChain", "Python", "Next.js", "Node.js", "React", "AWS", "Google Cloud", "Azure", "Vercel", "PostgreSQL", "MongoDB", "Shopify", "HubSpot", "Salesforce", "Slack", "Zapier", "n8n"];

export default async function ServicesPage() {
    const categories = await prisma.category.findMany({ orderBy: { id: "asc" }, include: { _count: { select: { projects: true } } } });
    const seen = new Set<string>();

    return (
        <>
            <PageHero
                label="Services"
                title="Every layer of an AI project"
                lead="We plan, build and run the systems behind your business: agents that take over routine work, the apps your customers use, the data that shows what is working and the marketing that brings people in."
                facts={[
                    { label: "Practices", value: `${Math.max(categories.length, 4)} under one roof` },
                    { label: "First step", value: "A free audit" },
                    { label: "Stack", value: "Python, Next.js, Node" },
                    { label: "Clouds", value: "AWS, Google Cloud, Azure" },
                ]}
                action={{ href: "/contact#audit", label: "Book a free audit" }}
            />

            <section className="sec" id="practices" aria-labelledby="practices-h">
                <div className="row-head">
                    <Index n={2} />
                    <Label as="h2">Practices</Label>
                    <span id="practices-h" className="lbl">Each with its own engineers and shipped work</span>
                </div>
                <div style={{ marginTop: "clamp(48px, 8vh, 96px)" }}>
                    {categories.length === 0 && <p className="empty">Our services are being updated. Write to us and we will tell you how we can help.</p>}
                    {categories.map((category, i) => {
                        let id = practiceKey(category.name);
                        if (seen.has(id)) id = slug(category.name);
                        seen.add(id);
                        const look = practiceLook(category.name);
                        return (
                            <article key={category.id} className="prac" id={id} data-reveal>
                                <span className="lbl prac__n">/{String(i + 1).padStart(2, "0")}</span>
                                <h2>{category.name}</h2>
                                <div className="prac__body">
                                    <p>{category.description || "Ask us about this practice and the projects we have shipped in it."}</p>
                                    {category._count.projects > 0 ? (
                                        <>
                                            <span className="lbl">{category._count.projects === 1 ? "1 project" : `${category._count.projects} projects`} in our portfolio</span>
                                            <a className="more lbl" href={`/projects/category/${category.id}`} data-scramble>See the work<Arrow /></a>
                                        </>
                                    ) : (
                                        <a className="more lbl" href="/contact#audit" data-scramble>Ask for examples<Arrow /></a>
                                    )}
                                </div>
                                <div className="prac__vis">
                                    <Shader variant={look.variant} />
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="sec" id="approach" aria-labelledby="approach-h">
                <div className="split">
                    <div className="split__side">
                        <Index n={3} />
                        <Label as="h2">How we work</Label>
                    </div>
                    <div className="split__body">
                        <p id="approach-h" className="big" data-words>The same six habits on every project, whatever we build and whoever it is for.</p>
                    </div>
                </div>
                <ol className="steps" style={{ marginTop: "clamp(56px, 9vh, 110px)" }}>
                    {approach.map((item, i) => (
                        <li key={item.title} data-reveal>
                            <span className="lbl dim">{String(i + 1).padStart(2, "0")}</span>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="sec" id="stack" aria-labelledby="stack-h">
                <div className="split">
                    <div className="split__side">
                        <Index n={4} />
                        <Label as="h2">Built with</Label>
                    </div>
                    <div className="split__body">
                        <p id="stack-h" className="big" data-words>The models, clouds and tools you already trust.</p>
                        <dl className="ledger" style={{ marginTop: 48, gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", columnGap: "var(--gap)" }}>
                            {stack.map((name, i) => (
                                <div key={name}>
                                    <dt>{name}</dt>
                                    <dd className="dim">{String(i + 1).padStart(2, "0")}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>
        </>
    );
}
