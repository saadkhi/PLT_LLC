import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import { Arrow, Index, Label } from "@/components/site/ui";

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
                label="Company"
                title="The team behind Primeline"
                lead="We started in Spring, Texas in 2019. Today our engineers in the United States and Pakistan build AI, software, data and marketing systems for growing companies."
                facts={[
                    { label: "Founded", value: "2019" },
                    { label: "Head office", value: "Spring, Texas" },
                    { label: "Delivery team", value: "Pakistan, since 2021" },
                    { label: "AI practice", value: "Since 2023" },
                ]}
                action={{ href: "/careers", label: "Join the team" }}
            />

            <section className="sec" id="leadership" aria-labelledby="leadership-h">
                <div className="split">
                    <div className="split__side">
                        <Index n={2} />
                        <Label as="h2">Leadership</Label>
                    </div>
                    <div className="split__body">
                        <div className="cards cards--2" style={{ alignItems: "end" }}>
                            <div className="portrait" data-reveal>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/images/ceo.jpeg" alt="Saad Ather Ali, chief executive of Primeline IT Services" loading="lazy" />
                            </div>
                            <div style={{ display: "grid", gap: 20 }} data-reveal>
                                <span className="lbl dim">Chief executive officer</span>
                                <h3 id="leadership-h" className="big">Saad Ather Ali</h3>
                                <p className="body-l">Saad leads the company and its AI strategy. His focus is steady delivery and long-term work with each client, from the first audit to the systems we keep running.</p>
                                <div style={{ display: "flex", gap: 24 }}>
                                    <a className="more lbl" href="https://www.linkedin.com/in/saadali5/" target="_blank" rel="noopener noreferrer" data-scramble>LinkedIn<Arrow /></a>
                                    <a className="more lbl" href="https://github.com/saadkhi" target="_blank" rel="noopener noreferrer" data-scramble>GitHub<Arrow /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="sec" id="story" aria-labelledby="story-h">
                <div className="split">
                    <div className="split__side">
                        <Index n={3} />
                        <Label as="h2">Our story</Label>
                    </div>
                    <div className="split__body">
                        <p id="story-h" className="big" data-words>Since 2019, two offices and one team, from the first web platforms to a practice of its own for AI.</p>
                        <ol className="timeline" style={{ marginTop: "clamp(48px, 8vh, 96px)" }}>
                            {milestones.map((m) => (
                                <li key={m.year} data-reveal>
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

            <section className="sec" id="values" aria-labelledby="values-h">
                <div className="split">
                    <div className="split__side">
                        <Index n={4} />
                        <Label as="h2">What we hold to</Label>
                    </div>
                    <div className="split__body">
                        <p id="values-h" className="big" data-words>Six rules for every project we take on.</p>
                    </div>
                </div>
                <ol className="steps" style={{ marginTop: "clamp(56px, 9vh, 110px)" }}>
                    {values.map((v, i) => (
                        <li key={v.title} data-reveal>
                            <span className="lbl dim">{String(i + 1).padStart(2, "0")}</span>
                            <h3>{v.title}</h3>
                            <p>{v.text}</p>
                        </li>
                    ))}
                </ol>
            </section>
        </>
    );
}
