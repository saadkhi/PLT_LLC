import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { formatDate } from "@/components/site/ui";

export const dynamic = "force-dynamic";

async function getJob(id: string) {
    const jobId = Number.parseInt(id, 10);
    if (!Number.isInteger(jobId)) return null;
    return prisma.job.findUnique({ where: { id: jobId } });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const job = await getJob((await params).id);
    return job
        ? { title: `${job.title}, ${job.location} | Careers at Primeline`, description: job.about_role.slice(0, 160) }
        : { title: "Careers | Primeline IT Services" };
}

export default async function JobDetailPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ applied?: string; error?: string }>;
}) {
    const { applied, error } = await searchParams;
    const job = await getJob((await params).id);
    if (!job) notFound();

    const sections = [
        { title: "About the role", text: job.about_role },
        { title: "What you will do", text: job.responsibilities },
        { title: "What you bring", text: job.requirements },
        ...(job.nice_to_have ? [{ title: "Nice to have", text: job.nice_to_have }] : []),
    ];

    return (
        <>
            <section className="hero hero--statement page-hero" data-enter aria-labelledby="hero-h">
                <div className="wrap">
                    <div className="hero-text hero__in">
                        <div>
                            <p className="meta-row"><a className="link" href="/careers">All open roles</a></p>
                            <h1 id="hero-h">{job.title}</h1>
                            <p className="hero__lead">{job.about_role}</p>
                            <div className="btn-row"><a className="btn btn--primary" href="#apply">Apply for this role</a></div>
                        </div>
                        <dl className="hero__facts">
                            <div><dt>Location</dt><dd>{job.location}</dd></div>
                            <div><dt>Work mode</dt><dd>{job.job_mode}</dd></div>
                            <div><dt>Posted</dt><dd>{formatDate(job.posted_at)}</dd></div>
                        </dl>
                    </div>
                </div>
            </section>

            <section className="section flow" id="apply" aria-label="The role and how to apply">
                <div className="wrap">
                    <div className="grid">
                        <div className="span-6 job-body">
                            {sections.map((s) => (
                                <React.Fragment key={s.title}>
                                    <h2>{s.title}</h2>
                                    <p>{s.text}</p>
                                </React.Fragment>
                            ))}
                        </div>
                        <div className="span-5 start-8">
                            <div className="apply-card">
                                <h2>Apply for this role</h2>
                                {applied === "1" && <p className="notice notice--ok" role="status">Thanks, your application was sent. We will email you about next steps.</p>}
                                {error && <p className="notice notice--error" role="alert">{error.slice(0, 200)}</p>}
                                <form className="form" action="/api/apply" method="post" noValidate>
                                    <input type="hidden" name="jobId" value={job.id} />
                                    <div className="field">
                                        <label htmlFor="a-name">Full name</label>
                                        <input id="a-name" type="text" name="name" autoComplete="name" maxLength={120} required />
                                    </div>
                                    <div className="field-pair">
                                        <div className="field">
                                            <label htmlFor="a-email">Email</label>
                                            <input id="a-email" type="email" name="email" autoComplete="email" inputMode="email" maxLength={254} required />
                                        </div>
                                        <div className="field">
                                            <label htmlFor="a-age">Age</label>
                                            <input id="a-age" type="number" name="age" inputMode="numeric" min={14} max={100} required />
                                        </div>
                                    </div>
                                    <div className="field-pair">
                                        <div className="field">
                                            <label htmlFor="a-edu">Education level</label>
                                            <input id="a-edu" type="text" name="education_level" maxLength={120} required />
                                        </div>
                                        <div className="field">
                                            <label htmlFor="a-inst">Last institute</label>
                                            <input id="a-inst" type="text" name="last_institute" maxLength={200} required />
                                        </div>
                                    </div>
                                    <div className="field">
                                        <label htmlFor="a-resume">Link to your CV</label>
                                        <input id="a-resume" type="url" name="resume" placeholder="https://drive.google.com/…" pattern="https?://.+" maxLength={500} required data-error="Paste a link that starts with https://" />
                                    </div>
                                    <div className="field-pair">
                                        <div className="field">
                                            <label htmlFor="a-gh">GitHub (optional)</label>
                                            <input id="a-gh" type="url" name="github_link" pattern="https?://.+" maxLength={500} />
                                        </div>
                                        <div className="field">
                                            <label htmlFor="a-li">LinkedIn (optional)</label>
                                            <input id="a-li" type="url" name="linkedin_link" pattern="https?://.+" maxLength={500} />
                                        </div>
                                    </div>
                                    <div className="field">
                                        <label htmlFor="a-ref">Where you heard of us</label>
                                        <select id="a-ref" name="referral_source" defaultValue="Linkedin">
                                            <option value="Linkedin">LinkedIn</option>
                                            <option value="Instagram">Instagram</option>
                                            <option value="Indeed">Indeed</option>
                                            <option value="Company Website">Our website</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="btn-row"><button className="btn btn--primary" type="submit">Send application</button></div>
                                    <p className="form__status" role="status" data-form-status />
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
