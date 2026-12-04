import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import MediaImage from "@/components/site/MediaImage";
import { Index, Label } from "@/components/site/ui";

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
                label="Industries"
                title="Shaped to your trade"
                lead="Each trade has its own records, rules and busy seasons. We build AI and software that fits them, from patient intake to stock forecasts."
                facts={[
                    { label: "Industries", value: industries.length > 0 ? String(industries.length) : "Growing" },
                    { label: "First step", value: "A free audit" },
                    { label: "Teams", value: "Texas and Pakistan" },
                ]}
                action={{ href: "/contact#audit", label: "Book a free audit" }}
                variant={3}
            />

            <section className="sec" id="industries" aria-labelledby="industries-h">
                <div className="split">
                    <div className="split__side">
                        <Index n={2} />
                        <Label as="h2">Where we work</Label>
                    </div>
                    <div className="split__body">
                        <p id="industries-h" className="big" data-words>
                            {industries.length > 0 ? `${industries.length} industries and counting, each with its own rules we build around.` : "New industries are added as we take on projects."}
                        </p>
                    </div>
                </div>
                <div style={{ marginTop: "clamp(56px, 9vh, 110px)" }}>
                    {industries.length === 0 ? (
                        <p className="empty">No industries listed yet. Tell us about yours and we will tell you what we would build.</p>
                    ) : (
                        <div className="cards">
                            {industries.map((industry, i) => (
                                <article key={industry.id} className="card" data-reveal>
                                    <MediaImage src={industry.image} alt={industry.name} />
                                    <div className="card__top"><span className="lbl dim">{String(i + 1).padStart(2, "0")}</span></div>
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
