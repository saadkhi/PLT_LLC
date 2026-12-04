import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import MediaImage from "@/components/site/MediaImage";
import { Arrow, formatDate } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Insights on AI, software and growth | Primeline IT Services",
    description: "Notes from our engineers on AI agents, software, data and digital marketing: what works, what it costs and how to start.",
};

export default async function InsightsPage() {
    const insights = await prisma.insight.findMany({ orderBy: { created_at: "desc" } });
    const [latest, ...rest] = insights;

    return (
        <>
            <PageHero
                title="Notes on AI, software and growth"
                lead="What we learn building AI agents, apps and data systems for our clients, written for the people who run the business."
                primary={{ href: "/contact#audit", label: "Book a free audit" }}
                facts={[
                    { label: "Articles", value: String(insights.length) },
                    { label: "Latest", value: latest ? formatDate(latest.created_at) : "Coming soon" },
                    { label: "Written by", value: "Our engineers" },
                ]}
            />

            <section className="section flow" id="articles" aria-labelledby="articles-h">
                <div className="wrap">
                    <div className="section-head">
                        <h2 id="articles-h">Latest articles. <span className="muted">Newest first.</span></h2>
                    </div>
                    {!latest && <p className="empty-note">No articles published yet. The first ones are on their way.</p>}
                    {latest && (
                        <div className="grid grid--middle">
                            <a className="tile-card span-7" href={`/insights/${latest.id}`} aria-labelledby={`insight-${latest.id}`}>
                                <MediaImage src={latest.image} alt={latest.title} />
                            </a>
                            <div className="span-5 stack-4">
                                <p className="meta-row"><span>{formatDate(latest.created_at)}</span></p>
                                <h3 id={`insight-${latest.id}`} className="feature-title">{latest.title}</h3>
                                <p className="muted clamp-3">{latest.description}</p>
                                <p><a className="link" href={`/insights/${latest.id}`}>Read the article<Arrow /></a></p>
                            </div>
                        </div>
                    )}
                    {rest.length > 0 && (
                        <div className="grid">
                            {rest.map((insight) => (
                                <a key={insight.id} className="tile-card span-4" href={`/insights/${insight.id}`}>
                                    <MediaImage src={insight.image} alt={insight.title} />
                                    <span className="meta-row">{formatDate(insight.created_at)}</span>
                                    <h3>{insight.title}</h3>
                                    <p className="clamp-3">{insight.description}</p>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
