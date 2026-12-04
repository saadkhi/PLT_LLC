import React from "react";
import prisma from "@/lib/prisma";
import { Arrow, BrandIcon, html } from "@/components/site/ui";
import { APP_CHAT, APP_WINDOW, DG_AGENT, DG_DATA, HERO_COLLAGE } from "@/components/site/homeMarkup";

export const dynamic = "force-dynamic";

const steps = [
    { n: "01", icon: "search", title: "Audit", text: "We sit with your team, list every manual task and rank them by hours lost and how well AI can take them over." },
    { n: "02", icon: "list-checks", title: "Design", text: "A plan for the few changes that pay first: which data, which model, which tools it connects to, and what it costs to run." },
    { n: "03", icon: "code-xml", title: "Build", text: "We build it inside your own systems, test it on real cases and launch it with your team in the loop." },
    { n: "04", icon: "rocket", title: "Run", text: "We watch accuracy, retrain on your corrections and add the next task once the first one runs on its own." },
];

const tools: [string, string][] = [
    ["openai", "OpenAI"], ["claude", "Claude"], ["hugging-face", "Hugging Face"], ["langchain", "LangChain"],
    ["python", "Python"], ["nextjs", "Next.js"], ["nodejs", "Node.js"], ["react", "React"],
    ["aws", "AWS"], ["google-cloud", "Google Cloud"], ["azure", "Azure"], ["vercel", "Vercel"],
    ["postgres", "PostgreSQL"], ["mongodb", "MongoDB"], ["shopify", "Shopify"], ["hubspot", "HubSpot"],
    ["salesforce", "Salesforce"], ["slack", "Slack"], ["zapier", "Zapier"], ["n8n", "n8n"],
];

export default async function Home() {
    const jobs = await prisma.job.findMany({ orderBy: { posted_at: "desc" }, take: 3 });

    return (
        <>
            {/* HERO: triptych. The h1 on span-3, the collage of AI work on span-6, the button on span-3. */}
            <section className="hero hero--triptych" data-enter aria-labelledby="hero-h">
                <div className="wrap">
                    <div className="hero-text grid hero__grid">
                        <div className="span-3">
                            <h1 id="hero-h">AI and software for growing businesses</h1>
                            <p className="hero__lead">Since 2019 we have found the manual work in growing companies, built the AI to do it and kept it running. The first audit is free.</p>
                        </div>
                        <div
                            className="ly-collage span-6 start-4"
                            role="img"
                            aria-label="Work Primeline builds: a support agent moving a delivery, the code and deploy behind it, and a stock forecast from synced sales data"
                            dangerouslySetInnerHTML={html(HERO_COLLAGE)}
                        />
                        <div className="span-3 start-10 hero__cta">
                            <a className="btn btn--primary" href="/contact#audit">Book a free audit<Arrow /></a>
                        </div>
                    </div>
                </div>
            </section>

            {/* APP FRAME: one system shown whole, the inbox beside the open thread, on the page's one effect. */}
            <section className="section" id="agent" aria-labelledby="agent-h">
                <div className="wrap">
                    <div className="grid">
                        <div className="span-5">
                            <h2 id="agent-h">An AI agent on your support inbox. <span className="muted">One of the systems we build.</span></h2>
                        </div>
                        <div className="span-6 start-7 stack-4">
                            <p className="muted">It reads each message, finds the order it is about, drafts the reply and passes anything unusual to a person. Your team approves, and every edit makes the next draft better.</p>
                            <p><a className="link" href="/services#ai">AI and automation services<Arrow /></a></p>
                        </div>
                    </div>
                    <div className="frame app-stage fill" data-visual data-fx="grain-gradient" data-fx-seed="7">
                        <div className="ui app" role="img" aria-label="The support agent's inbox beside an open conversation, where it moved a delivery to Friday" data-ui-pause-host>
                            <div className="app__pane app__pane--list" dangerouslySetInnerHTML={html(APP_WINDOW)} />
                            <div className="app__pane app__pane--open" data-ui-loop dangerouslySetInnerHTML={html(APP_CHAT)} />
                        </div>
                    </div>
                </div>
            </section>

            {/* MOMENT 1: word-highlight. The one statement the page stands on. */}
            <section className="section statement" id="approach" data-moment="word-highlight" aria-label="How we work">
                <div className="wrap">
                    <p className="t-label">How we work</p>
                    <p className="mo-wh__text">We start with the hours your team loses to copying, sorting and reporting. Then we build <strong>the AI that takes that work over</strong>, connect it to the tools you already use and stay on to keep it accurate.</p>
                </div>
            </section>

            {/* SERVICES: a 2x2 of open cards, each with its own picture of the work. */}
            <section className="section g2" id="services" aria-labelledby="services-h">
                <div className="wrap">
                    <div className="group">
                        <div className="section-head section-head--row">
                            <div><h2 id="services-h">What we build. <span className="muted">Four practices, one team from the audit to launch.</span></h2></div>
                            <a className="link" href="/services">All services<Arrow /></a>
                        </div>
                        <div className="grid">
                            <a className="card card--row card--open span-6" href="/services#ai">
                                <h3>AI agents and automation</h3>
                                <p>Agents that answer customers, sort mail, fill in records and hand off to a person when they are unsure.</p>
                                <div className="panel"><div className="dg" data-diagram dangerouslySetInnerHTML={html(`<script type="application/json">${DG_AGENT}</script>`)} /></div>
                            </a>
                            <a className="card card--row card--open span-6" href="/services#software">
                                <h3>Web and app development</h3>
                                <p>Websites, portals and mobile apps in Next.js, Node and React, tested and deployed by the same engineers.</p>
                                <div className="panel">
                                    <div className="piece-term" aria-hidden="true">
                                        <span><i>$</i> git push origin main</span>
                                        <span className="ok">Preview ready: checkout-v2</span>
                                        <span className="ok">96 tests passed</span>
                                        <span className="ok">Deployed to production</span>
                                        <span><i>$</i> <u className="caret" /></span>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                    <div className="group">
                        <div className="grid">
                            <a className="card card--row card--open span-6" href="/services#data">
                                <h3>Data and analytics</h3>
                                <p>Your sales, payments and customer data in one warehouse, with dashboards and forecasts your team reads every morning.</p>
                                <div className="panel"><div className="dg" data-diagram dangerouslySetInnerHTML={html(`<script type="application/json">${DG_DATA}</script>`)} /></div>
                            </a>
                            <a className="card card--row card--open span-6" href="/services#marketing">
                                <h3>Digital marketing</h3>
                                <p>Search, paid social and content, measured against the leads and sales they bring in, not only the clicks.</p>
                                <div className="panel">
                                    <div className="piece-campaign" aria-hidden="true">
                                        <div className="pc-head"><b>Spring launch</b><span className="pill-live">Live</span></div>
                                        <div className="pc-ch"><BrandIcon id="google-analytics" /><span>Search</span><em>1,284 visits</em></div>
                                        <div className="pc-ch"><BrandIcon id="hubspot" /><span>Email</span><em>212 leads</em></div>
                                        <div className="pc-ch is-on"><BrandIcon id="shopify" /><span>Store</span><em>64 orders</em></div>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROCESS: the dark band. Four steps from the audit to a system that runs on its own. */}
            <section className="section ground-inverse" id="process" aria-labelledby="process-h" style={{ "--hm": 2 } as React.CSSProperties}>
                <div className="wrap">
                    <div className="grid process-head">
                        <div className="span-6 stack-4">
                            <h2 id="process-h">From audit to a running system. <span className="muted">Four steps, and you see working software after the third.</span></h2>
                            <p><a className="link" href="/contact#audit">Start with the audit<Arrow /></a></p>
                        </div>
                        <div className="span-5 start-8 panel audit-panel" aria-hidden="true">
                            <div className="audit-doc">
                                <div className="audit-doc__head"><b>Audit plan</b><span>Draft</span></div>
                                <span className="pc-label">Tasks ranked by hours lost</span>
                                <ol>
                                    <li><span>Sorting the support inbox</span><em>AI agent</em></li>
                                    <li><span>Typing invoices into the ledger</span><em>Automation</em></li>
                                    <li><span>The Monday sales report</span><em>Dashboard</em></li>
                                </ol>
                            </div>
                        </div>
                    </div>
                    <ol className="grid steps-row">
                        {steps.map((step) => (
                            <li key={step.n} className="span-3 step">
                                <span className="step__icon" aria-hidden="true"><img src={`/assets/icons/ui-${step.icon}.svg`} alt="" width={22} height={22} /></span>
                                <span className="step__n">{step.n}</span>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* MOMENT 2: liquid-type. The tools headline ripples under the pointer; the marks stay still. */}
            <section className="section statement" id="tools" aria-labelledby="tools-h">
                <div className="wrap">
                    <div data-moment="liquid-type">
                        <h2 id="tools-h" className="mo-lt__type">Built on the models and clouds you already trust</h2>
                    </div>
                    <ul className="tool-wall" aria-label="Models, platforms and tools we build with">
                        {tools.map(([id, name]) => (
                            <li key={id}><BrandIcon id={id} /><span>{name}</span></li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* CAREERS: the open roles from the database. */}
            <section className="section" id="careers" aria-labelledby="careers-h">
                <div className="wrap">
                    <div className="grid">
                        <div className="span-5 stack-4">
                            <h2 id="careers-h">Build it with us. <span className="muted">Engineers, designers and marketers, remote and in Texas.</span></h2>
                            <p><a className="link" href="/careers">All open roles<Arrow /></a></p>
                            <div className="panel tools-panel">
                                <ul className="tool-row" aria-label="Tools our team works in">
                                    {[["github", "GitHub"], ["figma", "Figma"], ["slack", "Slack"], ["notion", "Notion"], ["python", "Python"], ["nextjs", "Next.js"]].map(([id, name]) => (
                                        <li key={id}><BrandIcon id={id} /><span>{name}</span></li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="span-6 start-7">
                            {jobs.length > 0 ? (
                                <ul className="row-list">
                                    {jobs.map((job) => (
                                        <li key={job.id}>
                                            <a className="row-link" href={`/careers/${job.id}`}>
                                                <span className="row-link__title">{job.title}</span>
                                                <span className="row-link__meta">{job.location === job.job_mode ? job.location : `${job.location} · ${job.job_mode}`}</span>
                                                <Arrow />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="t-lead muted">No open roles right now. Send us your CV through the contact form and we will keep it on file.</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
