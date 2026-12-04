import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PageHero from "@/components/site/PageHero";
import { Arrow, formatDate } from "@/components/site/ui";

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
                title="Build AI and software with us"
                lead="We hire engineers, designers and marketers who like shipping real work for real clients. Apply online in a few minutes, with a link to your CV."
                primary={{ href: "#roles", label: "See open roles" }}
                secondary={{ href: "/about", label: "About the team" }}
                facts={[
                    { label: "Open roles", value: String(jobs.length) },
                    { label: "Remote roles", value: String(remote) },
                    { label: "Hours", value: "Flexible" },
                    { label: "Offices", value: "Texas and Pakistan" },
                ]}
            />

            <section className="section flow" id="roles" aria-labelledby="roles-h">
                <div className="wrap">
                    <div className="grid">
                        <div className="span-4 stack-4">
                            <h2 id="roles-h">Open roles. <span className="muted">Newest first.</span></h2>
                            <p className="muted">Nothing that fits? Send your CV through the contact form and we will keep it on file.</p>
                            <p><a className="link" href="/contact">Contact us<Arrow /></a></p>
                        </div>
                        <div className="span-7 start-6">
                            {jobs.length === 0 ? (
                                <p className="empty-note">No open roles right now. New roles are posted here first.</p>
                            ) : (
                                <ul className="row-list">
                                    {jobs.map((job) => (
                                        <li key={job.id}>
                                            <a className="row-link" href={`/careers/${job.id}`}>
                                                <span>
                                                    <span className="row-link__title">{job.title}</span>
                                                    <span className="row-link__sub">{job.about_role}</span>
                                                </span>
                                                <span className="row-link__meta">{job.location === job.job_mode ? job.location : `${job.location} · ${job.job_mode}`}<br />Posted {formatDate(job.posted_at)}</span>
                                                <Arrow />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
