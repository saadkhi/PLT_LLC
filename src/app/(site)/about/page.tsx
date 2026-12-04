import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import { Arrow } from "@/components/site/ui";

export const metadata: Metadata = {
    title: "About Primeline IT Services: the team and our story",
    description: "Primeline IT Services started in Spring, Texas in 2019. Our engineers in the United States and Pakistan build AI, software, data and marketing systems.",
};

const milestones = [
    { year: "2019", title: "Founded in Spring, Texas", text: "Primeline IT Services opens to give growing companies the kind of software larger firms build in-house." },
    { year: "2020", title: "First platforms shipped", text: "Web platforms and ERP systems for clients in healthcare and e-commerce." },
    { year: "2021", title: "A second office in Pakistan", text: "A delivery team in Pakistan joins the Texas office, so projects move around the clock." },
    { year: "2023", title: "The AI practice", text: "A practice of its own for AI agents, automation and data, working beside the software team." },
    { year: "Today", title: "AI and software, one team", text: "Audits, builds and ongoing care for AI, software, data and marketing systems." },
];

const values = [
    { title: "Results first", text: "Every project is measured against an outcome you care about, such as hours saved, orders taken or tickets closed." },
    { title: "AI where it pays", text: "We add AI where it removes real work and leave it out where a simple rule does the job." },
    { title: "Built for people", text: "We design for the people who use our software every day and test it with them." },
    { title: "Secure by default", text: "Access control, backups and reviews come with every build, not as an extra." },
    { title: "Two time zones", text: "Texas and Pakistan hand work over each day, so fixes and releases keep moving." },
    { title: "Always learning", text: "We try new models and tools on our own projects first, then bring what works to yours." },
];

export default function AboutPage() {
    return (
        <>
            <PageHero
                title="The team behind Primeline"
                lead="We started in Spring, Texas in 2019. Today our engineers in the United States and Pakistan build AI, software, data and marketing systems for growing companies."
                primary={{ href: "/contact#audit", label: "Book a free audit" }}
                secondary={{ href: "/careers", label: "Join the team" }}
                facts={[
                    { label: "Founded", value: "2019" },
                    { label: "Head office", value: "Spring, Texas" },
                    { label: "Delivery team", value: "Pakistan, since 2021" },
                    { label: "AI practice", value: "Since 2023" },
                ]}
            />

            <section className="section" id="leadership" aria-labelledby="leadership-h">
                <div className="wrap grid grid--middle">
                    <div className="span-5">
                        <div className="portrait">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/ceo.jpeg" alt="Saad Ather Ali, chief executive of Primeline IT Services" loading="lazy" data-source="client" data-subject="the chief executive" />
                        </div>
                    </div>
                    <div className="span-6 start-7 stack-4">
                        <h2 id="leadership-h">Saad Ather Ali <span className="muted">Chief executive officer</span></h2>
                        <p className="t-lead">Saad leads the company and its AI strategy. His focus is steady delivery and long-term work with each client, from the first audit to the systems we keep running.</p>
                        <div className="btn-row">
                            <a className="btn btn--secondary" href="https://www.linkedin.com/in/saadali5/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            <a className="btn btn--secondary" href="https://github.com/saadkhi" target="_blank" rel="noopener noreferrer">GitHub</a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="story" aria-labelledby="story-h">
                <div className="wrap">
                    <div className="grid">
                        <div className="span-4">
                            <h2 id="story-h">Our story. <span className="muted">Since 2019, two offices, one team.</span></h2>
                        </div>
                        <ol className="span-7 start-6 row-list timeline">
                            {milestones.map((m) => (
                                <li key={m.year} className="timeline__row">
                                    <span className="timeline__year">{m.year}</span>
                                    <div>
                                        <h3>{m.title}</h3>
                                        <p>{m.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            <section className="section ground-inverse" id="values" aria-labelledby="values-h">
                <div className="wrap">
                    <div className="section-head section-head--row">
                        <div><h2 id="values-h">What we hold to. <span className="muted">Six rules for every project we take on.</span></h2></div>
                        <a className="link" href="/careers">See open roles<Arrow /></a>
                    </div>
                    <ol className="grid steps-row">
                        {values.map((v, i) => (
                            <li key={v.title} className="span-4 step">
                                <span className="step__n">{String(i + 1).padStart(2, "0")}</span>
                                <h3>{v.title}</h3>
                                <p>{v.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </>
    );
}
