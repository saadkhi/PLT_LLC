import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import ProjectCard from "@/components/site/ProjectCard";
import { Index, Label, practiceLook } from "@/components/site/ui";

export const dynamic = "force-dynamic";

async function getCategory(id: string) {
    const categoryId = Number.parseInt(id, 10);
    if (!Number.isInteger(categoryId)) return null;
    return prisma.category.findUnique({
        where: { id: categoryId },
        include: { projects: { include: { images: { orderBy: { order: "asc" } } }, orderBy: { id: "desc" } } },
    });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const category = await getCategory((await params).id);
    return category
        ? { title: `${category.name} projects | Primeline IT Services`, description: category.description || `Projects Primeline has built in ${category.name}.` }
        : { title: "Projects | Primeline IT Services" };
}

export default async function ProjectCategoryPage({ params }: { params: Promise<{ id: string }> }) {
    const category = await getCategory((await params).id);
    if (!category) notFound();
    const look = practiceLook(category.name);

    return (
        <>
            <PageHero
                label={category.name}
                back={{ href: "/portfolio", label: "All work" }}
                title={look.short}
                lead={category.description || `Projects our ${category.name} team has built and shipped for clients.`}
                facts={[
                    { label: "Projects", value: category.projects.length ? String(category.projects.length) : "Shared on request" },
                    { label: "Practice", value: category.name },
                ]}
                action={{ href: "/contact#audit", label: "Book a free audit" }}
                variant={look.variant}
            />
            <section className="sec" id="projects" aria-labelledby="projects-h">
                <div className="row-head">
                    <Index n={2} />
                    <Label as="h2">Projects</Label>
                    <span id="projects-h" className="lbl">Every {category.name} project, newest first</span>
                </div>
                <div style={{ marginTop: "clamp(48px, 8vh, 96px)" }}>
                    {category.projects.length === 0 ? (
                        <p className="empty">No projects published in this practice yet. Ask us for examples and we will send them.</p>
                    ) : (
                        <div className="cards">
                            {category.projects.map((project, n) => (
                                <ProjectCard key={project.id} project={project} variant={look.variant} index={n} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
