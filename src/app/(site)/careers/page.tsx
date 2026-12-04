import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import { Arrow, Index, Label, formatDate } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Careers at Primeline IT Services",
    description: "Open roles for engineers, designers and marketers at Primeline IT Services, remote and in Texas. Apply online in a few minutes.",
};

export default async function CareersPage() {
    const jobs = await prisma.job.findMany({ orderBy: { posted_at: "desc" } });
    const remote = jobs.filter((job) => /remote/i.test(`${job.job_mode} ${job.location}`)).length;

    return (
        <>
            <PageHero
                label="Careers"
                title="Build it with us"
                lead="We hire engineers, designers and marketers who like shipping real work for real clients. Apply online in a few minutes, with a link to your CV."
                facts={[
                    { label: "Open roles", value: jobs.length ? String(jobs.length) : "None right now" },
                    { label: "Remote roles", value: String(remote) },
                    { label: "Hours", value: "Flexible" },
                    { label: "Offices", value: "Texas and Pakistan" },
                ]}
                action={{ href: "#roles", label: "See open roles" }}
                variant={2}
            />

            <section className="sec" id="roles" aria-labelledby="roles-h">
                <div className="row-head">
                    <Index n={2} />
                    <Label as="h2">Open roles</Label>
                    <span id="roles-h" className="lbl">Newest first</span>
                    <a className="lbl" href="/contact" data-scramble>Send your CV ↗</a>
                </div>
                <div style={{ marginTop: "clamp(48px, 8vh, 96px)" }}>
                    {jobs.length === 0 ? (
                        <p className="empty">No open roles right now. New roles are posted here first. Send your CV through the contact form and we will keep it on file.</p>
                    ) : (
                        <ul className="rows">
                            {jobs.map((job) => (
                                <li key={job.id}>
                                    <a className="row" href={`/careers/${job.id}`}>
                                        <span>
                                            <span className="row__title">{job.title}</span>
                                            <span className="row__sub clamp-3">{job.about_role}</span>
                                        </span>
                                        <span className="lbl row__meta">
                                            {job.location === job.job_mode ? job.location : `${job.location} · ${job.job_mode}`}
                                            <br />
                                            Posted {formatDate(job.posted_at)}
                                        </span>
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
