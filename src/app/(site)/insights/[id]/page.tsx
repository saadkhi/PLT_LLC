import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { getImageUrl } from "@/lib/utils";
import { Arrow, formatDate } from "@/components/site/ui";

export const dynamic = "force-dynamic";

async function getInsight(id: string) {
    const insightId = Number.parseInt(id, 10);
    if (!Number.isInteger(insightId)) return null;
    return prisma.insight.findUnique({ where: { id: insightId } });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const insight = await getInsight((await params).id);
    return insight
        ? { title: `${insight.title} | Primeline IT Services`, description: insight.description.slice(0, 160) }
        : { title: "Insights | Primeline IT Services" };
}

export default async function InsightDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const insight = await getInsight((await params).id);
    if (!insight) notFound();

    const image = insight.image;
    const legacyIcon = image && !image.startsWith("/") && !image.startsWith("http") && !image.startsWith("data:");

    return (
        <>
            <section className="hero hero--statement page-hero article-hero" data-enter aria-labelledby="hero-h">
                <div className="wrap">
                    <div className="hero-text hero__in">
                        <div>
                            <p className="meta-row"><a className="link" href="/insights">All insights</a><span>{formatDate(insight.created_at)}</span></p>
                            <h1 id="hero-h">{insight.title}</h1>
                        </div>
                        {image && (
                            <div className={`article-media${legacyIcon ? " tile__media--icon" : ""}`}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={getImageUrl(image)} alt={insight.title} data-source="client" data-subject={insight.title} />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="section flow" id="article" aria-label="Article">
                <div className="wrap">
                    <div className="prose">
                        {insight.description.split(/\n{2,}/).map((paragraph, i) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                    <div className="btn-row article-foot">
                        <a className="btn btn--primary" href="/contact#audit">Book a free audit<Arrow /></a>
                        <a className="btn btn--secondary" href="/insights">More insights</a>
                    </div>
                </div>
            </section>
        </>
    );
}
