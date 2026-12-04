import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import MediaImage from "@/components/site/MediaImage";

// Read industries on each request so admin edits show up without a redeploy.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Industries we serve | Primeline IT Services",
    description: "AI, software and data systems for healthcare, e-commerce, manufacturing, education and more, shaped to the rules and habits of each trade.",
};

export default async function IndustriesPage() {
    const industries = await prisma.industry.findMany({ orderBy: { created_at: "asc" } });

    return (
        <>
            <PageHero
                title="Software shaped to the way your industry works"
                lead="Each trade has its own records, rules and busy seasons. We build AI and software that fits them, from patient intake to stock forecasts."
                primary={{ href: "/contact#audit", label: "Book a free audit" }}
                secondary={{ href: "/portfolio", label: "See our work" }}
                facts={[
                    { label: "Industries", value: industries.length > 0 ? String(industries.length) : "Growing" },
                    { label: "First step", value: "A free audit" },
                    { label: "Teams", value: "Texas and Pakistan" },
                ]}
            />

            <section className="section flow" id="industries" aria-labelledby="industries-h">
                <div className="wrap">
                    <div className="section-head">
                        <h2 id="industries-h">Where we work. <span className="muted">{industries.length > 0 ? `${industries.length} industries and counting.` : "New industries are added as we take on projects."}</span></h2>
                    </div>
                    {industries.length === 0 ? (
                        <p className="empty-note">No industries listed yet. Tell us about yours and we will tell you what we would build.</p>
                    ) : (
                        <div className="grid">
                            {industries.map((industry) => (
                                <article key={industry.id} className="card card--row span-4 m-nolift">
                                    <MediaImage src={industry.image} alt={industry.name} />
                                    <h3>{industry.name}</h3>
                                    <p>{industry.description}</p>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
