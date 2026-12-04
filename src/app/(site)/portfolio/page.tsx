import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import ProjectCard from "@/components/site/ProjectCard";
import { Arrow, Index, practiceLook } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Our work: projects by practice | Primeline IT Services",
    description: "Projects Primeline has built: AI systems, web and mobile apps, data platforms and marketing work, grouped by practice.",
};

export default async function PortfolioPage() {
    const categories = await prisma.category.findMany({
        orderBy: { id: "asc" },
        include: { projects: { include: { images: { orderBy: { order: "asc" } } } } },
    });
    const withWork = categories.filter((category) => category.projects.length > 0);
    const total = withWork.reduce((sum, category) => sum + category.projects.length, 0);

    return (
        <>
            <PageHero
                label="Work"
                title="Work we have built"
                lead="AI systems, web and mobile apps, data platforms and marketing work. Each project below is grouped by the practice that built it."
                facts={[
                    { label: "Projects shown", value: total ? String(total) : "Shared on request" },
                    { label: "Practices", value: String(withWork.length || categories.length) },
                    { label: "Built by", value: "Texas and Pakistan" },
                ]}
                action={{ href: "/contact#audit", label: "Book a free audit" }}
                variant={2}
            />

            <section className="sec" id="work" aria-label="Projects by practice">
                {withWork.length === 0 && (
                    <p className="empty">We are writing up our latest projects. Ask us for examples in your industry and we will send them.</p>
                )}
                {withWork.map((category, i) => {
                    const look = practiceLook(category.name);
                    return (
                        <div key={category.id} className="split">
                            <div className="split__side">
                                <Index n={i + 2} />
                                <h2 className="lbl">{category.name}</h2>
                                <span className="lbl dim">{category.projects.length === 1 ? "1 project" : `${category.projects.length} projects`}</span>
                                <a className="more lbl" href={`/projects/category/${category.id}`} style={{ marginTop: 14, justifySelf: "start" }} data-scramble>All {look.short} work<Arrow /></a>
                            </div>
                            <div className="split__body">
                                {category.description && <p className="big" data-words style={{ marginBottom: "clamp(40px, 7vh, 80px)" }}>{category.description}</p>}
                                <div className="cards cards--2">
                                    {category.projects.slice(0, 4).map((project, n) => (
                                        <ProjectCard key={project.id} project={project} variant={look.variant} index={n} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </section>
        </>
    );
}
