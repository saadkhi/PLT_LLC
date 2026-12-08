import React from "react";
import prisma from "@/lib/prisma";
import { getImageUrl } from "@/lib/utils";
import Shader from "@/components/site/Shader";
import AgentLog from "@/components/site/AgentLog";
import { Arrow, Index, Label, isLegacyIcon, practiceKey, practiceLook } from "@/components/site/ui";

export const dynamic = "force-dynamic";

const services = [
    { word: "AI agents", href: "/services#ai", note: "Answer customers, sort mail, fill in records" },
    { word: "Automation", href: "/services#ai", note: "The copying and re-typing, done for you" },
    { word: "Web & apps", href: "/services#software", note: "Next.js, Node and React, tested and shipped" },
    { word: "Data & BI", href: "/services#data", note: "One warehouse, dashboards, forecasts" },
    { word: "Marketing", href: "/services#marketing", note: "Search, paid social and content, measured" },
];

export default async function Home() {
    const [categories, jobs, projectCount] = await Promise.all([
        prisma.category.findMany({
            orderBy: { id: "asc" },
            include: { projects: { orderBy: { id: "desc" }, include: { images: { orderBy: { order: "asc" } } } } },
        }),
        prisma.job.findMany({ orderBy: { posted_at: "desc" }, take: 4 }),
        prisma.project.count(),
    ]);
    const practices = [...categories].sort((a, b) => b.projects.length - a.projects.length);

    return (
        <>
            {/* /01 INTRO: the name across the screen on a beam of light that follows the pointer. */}
            <section className="intro" aria-labelledby="hero-h">
                <Shader variant={0} className="intro__bg" />
                <p className="intro__word" aria-hidden="true">
                    <span data-fit data-chars>Primeline</span>
                </p>
                <div className="intro__foot">
                    <span className="lbl">(Scroll)</span>
                    <div className="intro__copy">
                        <h1 id="hero-h" className="lbl">AI and software for growing businesses</h1>
                        <p className="intro__lead">Since 2019 we find the manual work, build the AI that does it and keep it running. The first audit is free.</p>
                    </div>
                    <Index n={1} />
                </div>
            </section>

            {/* /02 THE STUDIO: what we are, one system shown at work, and the facts. */}
            <section className="sec" id="studio" aria-labelledby="studio-h">
                <div className="row-head">
                    <Index n={2} />
                    <Label as="h2">The studio</Label>
                    <span className="lbl">Every step, from the audit to the system that runs</span>
                </div>
                <p id="studio-h" className="statement" data-words>
                    Primeline is an AI and software studio. Since 2019 we have found the manual work inside growing companies, built the agents, apps and data systems that take it over, and stayed on to keep them accurate.
                </p>
                <div className="reel">
                    <div className="reel__side">
                        <span className="lbl">System in action</span>
                        <span className="lbl">(2019 — {new Date().getFullYear()})</span>
                    </div>
                    <div className="reel__frame" data-reveal>
                        <Shader variant={1} className="reel__bg" colors={["#05070b", "#1d3550", "#b8cde4"]} />
                        <AgentLog />
                    </div>
                </div>
                <div className="cols">
                    <span className="lbl">Focus</span>
                    <p className="cols__text" data-reveal>
                        We own the technical side from start to finish. We sit with your team, list every task done by hand and rank them by hours lost. Then we build the few that pay first, inside the tools you already use, and watch them once they run.
                    </p>
                    <span className="lbl">In numbers</span>
                    <dl className="ledger">
                        <div><dt>Founded</dt><dd>2019</dd></div>
                        <div><dt>Offices</dt><dd>Texas · Pakistan</dd></div>
                        <div><dt>Practices</dt><dd>{categories.length}</dd></div>
                        {projectCount > 0 ? (
                            <div><dt>Projects shown</dt><dd>{projectCount}</dd></div>
                        ) : (
                            <div><dt>First step</dt><dd>A free audit</dd></div>
                        )}
                        <div><dt>Open roles</dt><dd>{jobs.length}</dd></div>
                    </dl>
                </div>
            </section>

            {/* /03 WORK: one full screen per practice, stacked as you scroll. */}
            <section className="work" id="work" aria-labelledby="work-h">
                <div className="row-head row-head--pad">
                    <Index n={3} />
                    <Label as="h2">Work</Label>
                    <span id="work-h" className="lbl">Projects by practice</span>
                    <a className="lbl" href="/portfolio" data-scramble>All work ↗</a>
                </div>
                {practices.map((category, i) => {
                    const look = practiceLook(category.name);
                    const latest = category.projects[0];
                    const thumbs = category.projects.flatMap((p) => p.images.slice(0, 1).map((img) => ({ img, title: p.title }))).slice(0, 6);
                    return (
                        <article key={category.id} className="panel" id={`work-${practiceKey(category.name)}`} aria-labelledby={`panel-${category.id}`}>
                            <Shader variant={look.variant} className="panel__bg" />
                            <h3 id={`panel-${category.id}`} className="panel__name">
                                <span data-fit data-chars>{look.short}</span>
                            </h3>
                            {thumbs.length > 0 && (
                                <ul className="thumbs" aria-label={`${category.name} projects`}>
                                    {thumbs.map(({ img, title }) => (
                                        <li key={img.id} className={isLegacyIcon(img.image) ? "is-icon" : ""}>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={getImageUrl(img.image)} alt={img.alt_text || title} loading="lazy" />
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div className="panel__meta">
                                <div><span className="lbl dim">Practice</span><span className="lbl">{category.name}</span></div>
                                {latest ? (
                                    <>
                                        <div><span className="lbl dim">Projects</span><span className="lbl">{category.projects.length}</span></div>
                                        <div><span className="lbl dim">Latest</span><span className="lbl">{latest.title}</span></div>
                                        <a className="lbl panel__link" href={`/projects/category/${category.id}`} data-scramble>See the work ↗</a>
                                    </>
                                ) : (
                                    <>
                                        <div><span className="lbl dim">Examples</span><span className="lbl">Shared on request</span></div>
                                        <div><span className="lbl dim">Start with</span><span className="lbl">A free audit</span></div>
                                        <a className="lbl panel__link" href="/contact#audit" data-scramble>Ask for examples ↗</a>
                                    </>
                                )}
                                <span className="lbl panel__n">{String(i + 1).padStart(2, "0")}/{String(practices.length).padStart(2, "0")}</span>
                            </div>
                        </article>
                    );
                })}
            </section>

            {/* /04 SERVICES: the practices as one stack of giant words. */}
            <section className="svc" id="services" aria-labelledby="services-h">
                <Shader variant={5} className="svc__bg" />
                <div className="row-head row-head--pad">
                    <Index n={4} />
                    <Label as="h2">Services</Label>
                    <span id="services-h" className="lbl">Every layer of an AI project</span>
                    <a className="lbl" href="/services" data-scramble>All services ↗</a>
                </div>
                <ul className="svc__list">
                    {services.map((s) => (
                        <li key={s.word}>
                            <a href={s.href}>
                                <span className="svc__fit">
                                    <span className="svc__word" data-fit data-fit-max="17">{s.word}</span>
                                </span>
                                <span className="svc__note lbl">{s.note}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>

            {/* /05 TEAM: who builds it, and the roles open now. */}
            <section className="sec team" id="team" aria-labelledby="team-h">
                <div className="row-head">
                    <Index n={5} />
                    <Label as="h2">The team</Label>
                    <span className="lbl">Texas and Pakistan, one team</span>
                </div>
                <p id="team-h" className="statement" data-words>
                    Engineers, designers and marketers in Spring, Texas and in Pakistan. We hand the work across two time zones each day, so fixes and releases keep moving while you sleep.
                </p>
                <figure className="crew" data-reveal>
                    <div className="crew__photo">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/ceo.jpeg" alt="Saad Ather Ali, chief executive of Primeline IT Services" loading="lazy" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="crew__ghost" src="/images/ceo.jpeg" alt="" aria-hidden="true" loading="lazy" />
                    </div>
                    <span className="lbl crew__tag crew__tag--a">Primeline</span>
                    <span className="lbl crew__tag crew__tag--b">Saad Ather Ali<br /><span className="dim">Chief executive · AI strategy</span></span>
                    <span className="lbl crew__tag crew__tag--c">Engineers<br />Designers<br />Marketers</span>
                    <a className="lbl crew__tag crew__tag--d" href="/about" data-scramble>About the company ↗</a>
                </figure>
                <div className="roles">
                    <div className="roles__head">
                        <span className="lbl">Open roles</span>
                        <a className="lbl" href="/careers" data-scramble>All roles ↗</a>
                    </div>
                    {jobs.length > 0 ? (
                        <ul className="rows">
                            {jobs.map((job) => (
                                <li key={job.id}>
                                    <a className="row" href={`/careers/${job.id}`}>
                                        <span className="row__title">{job.title}</span>
                                        <span className="lbl row__meta">{job.location === job.job_mode ? job.location : `${job.location} · ${job.job_mode}`}</span>
                                        <Arrow />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="empty">No open roles right now. Send your CV through the contact form and we will keep it on file.</p>
                    )}
                </div>
            </section>
        </>
    );
}
