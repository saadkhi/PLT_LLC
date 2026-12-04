import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import { getImageUrl } from "@/lib/utils";
import { Arrow, formatDate, isLegacyIcon } from "@/components/site/ui";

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

    return (
        <>
            <PageHero
                label="Insight"
                back={{ href: "/insights", label: "All insights" }}
                title={insight.title}
                facts={[
                    { label: "Published", value: formatDate(insight.created_at) },
                    { label: "Written by", value: "Primeline engineers" },
                ]}
                variant={1}
            />

            <section className="sec" id="article" aria-label="Article">
                {insight.image && (
                    <div className={`article-media${isLegacyIcon(insight.image) ? " is-icon" : ""}`} data-reveal>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={getImageUrl(insight.image)} alt={insight.title} />
                    </div>
                )}
                <div className="split">
                    <div className="split__side"><span className="lbl dim">{formatDate(insight.created_at)}</span></div>
                    <div className="split__body">
                        <div className="prose">
                            {insight.description.split(/\n{2,}/).map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap", marginTop: "clamp(48px, 8vh, 96px)" }}>
                            <a className="cta" href="/contact#audit">Book a free audit<Arrow /></a>
                            <a className="more lbl" href="/insights" data-scramble>More insights<Arrow /></a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
