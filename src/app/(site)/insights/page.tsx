import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import MediaImage from "@/components/site/MediaImage";
import { Arrow, Index, Label, formatDate } from "@/components/site/ui";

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
                label="Insights"
                title="Notes on AI and growth"
                lead="What we learn building AI agents, apps and data systems for our clients, written for the people who run the business."
                facts={[
                    { label: "Articles", value: String(insights.length) },
                    { label: "Latest", value: latest ? formatDate(latest.created_at) : "Coming soon" },
                    { label: "Written by", value: "Our engineers" },
                ]}
                variant={1}
            />

            <section className="sec" id="articles" aria-labelledby="articles-h">
                <div className="row-head">
                    <Index n={2} />
                    <Label as="h2">Latest</Label>
                    <span id="articles-h" className="lbl">Newest first</span>
                </div>
                <div style={{ marginTop: "clamp(48px, 8vh, 96px)" }}>
                    {!latest && <p className="empty">No articles published yet. The first ones are on their way.</p>}
                    {latest && (
                        <a className="card feature" href={`/insights/${latest.id}`} data-reveal>
                            <div className="feature__media">
                                {latest.image ? <MediaImage src={latest.image} alt={latest.title} /> : null}
                            </div>
                            <div className="feature__text">
                                <span className="lbl dim">{formatDate(latest.created_at)}</span>
                                <h3 className="big">{latest.title}</h3>
                                <p className="clamp-3">{latest.description}</p>
                                <span className="more lbl" style={{ justifySelf: "start" }}>Read the article<Arrow /></span>
                            </div>
                        </a>
                    )}
                    {rest.length > 0 && (
                        <ul className="rows" style={{ marginTop: "clamp(56px, 9vh, 110px)" }}>
                            {rest.map((insight) => (
                                <li key={insight.id}>
                                    <a className="row" href={`/insights/${insight.id}`}>
                                        <span>
                                            <span className="row__title">{insight.title}</span>
                                            <span className="row__sub clamp-3">{insight.description}</span>
                                        </span>
                                        <span className="lbl row__meta">{formatDate(insight.created_at)}</span>
                                        <Arrow />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>
        </>
    );
}
