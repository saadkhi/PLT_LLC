import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import ProjectCard from "@/components/site/ProjectCard";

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

    return (
        <>
            <PageHero
                title={`${category.name} projects`}
                lead={category.description || `Projects our ${category.name} team has built and shipped for clients.`}
                primary={{ href: "/contact#audit", label: "Book a free audit" }}
                secondary={{ href: "/portfolio", label: "All work" }}
                facts={[
                    { label: "Projects", value: String(category.projects.length) },
                    { label: "Practice", value: category.name },
                ]}
            />
            <section className="section flow" id="projects" aria-labelledby="projects-h">
                <div className="wrap">
                    <div className="section-head">
                        <h2 id="projects-h">Every {category.name} project. <span className="muted">Newest first.</span></h2>
                    </div>
                    {category.projects.length === 0 ? (
                        <p className="empty-note">No projects published in this practice yet. Ask us for examples and we will send them.</p>
                    ) : (
                        <div className="grid">
                            {category.projects.map((project) => (
                                <ProjectCard key={project.id} project={project} className="span-6" />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
