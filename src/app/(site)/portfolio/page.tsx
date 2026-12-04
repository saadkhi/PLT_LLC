import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import ProjectCard from "@/components/site/ProjectCard";
import { Arrow } from "@/components/site/ui";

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
                title="Work we have built for our clients"
                lead="AI systems, web and mobile apps, data platforms and marketing work. Each project below is grouped by the practice that built it."
                primary={{ href: "/contact#audit", label: "Book a free audit" }}
                secondary={{ href: "/services", label: "Our services" }}
                facts={[
                    { label: "Projects shown", value: String(total) },
                    { label: "Practices", value: String(withWork.length || categories.length) },
                    { label: "Built by", value: "Texas and Pakistan" },
                ]}
            />

            <section className="section flow" id="work" aria-labelledby="work-h">
                <div className="wrap">
                    <div className="section-head">
                        <h2 id="work-h">Projects by practice. <span className="muted">Open any project to see it live.</span></h2>
                    </div>
                    {withWork.length === 0 && (
                        <p className="empty-note">We are writing up our latest projects. Ask us for examples in your industry and we will send them.</p>
                    )}
                    {withWork.map((category) => (
                        <div key={category.id} className="cat">
                            <div className="cat__head">
                                <div>
                                    <h3>{category.name}</h3>
                                    {category.description && <p className="muted">{category.description}</p>}
                                </div>
                                <a className="link" href={`/projects/category/${category.id}`}>All {category.name} work<Arrow /></a>
                            </div>
                            <div className="grid">
                                {category.projects.slice(0, 3).map((project) => (
                                    <ProjectCard key={project.id} project={project} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
