import React from "react";
import type { Metadata } from "next";
import { getGlobalData } from "@/lib/globalData";
import Shader from "@/components/site/Shader";
import { Arrow, Index, Label } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Contact Primeline: book a free AI audit",
    description: "Tell us which work takes your team the most hours. We review it and send back where AI and software would save the most time. The audit is free.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
    const { sent } = await searchParams;
    const { offices } = await getGlobalData();

    return (
        <>
            {/* The form is the page's one action, so it shares the first screen with the title. */}
            <section className="phero contact" id="audit" aria-labelledby="hero-h">
                <Shader variant={0} className="phero__bg" />
                <div className="phero__top">
                    <Index n={1} />
                    <Label>Contact</Label>
                </div>
                <div className="contact__grid">
                    <div className="contact__copy">
                        <h1 id="hero-h" className="phero__title" data-chars>Book a free AI audit</h1>
                        <p className="body-l" data-reveal>Tell us which work takes your team the most hours. We look at it with you and send back where AI and software would save the most time, with a plain estimate.</p>
                        <dl className="facts" style={{ marginTop: 32 }}>
                            <div><dt className="lbl">Cost</dt><dd className="lbl">Free, no contract</dd></div>
                            <div><dt className="lbl">Format</dt><dd className="lbl">A call and a written plan</dd></div>
                            <div><dt className="lbl">Team</dt><dd className="lbl">United States and Pakistan</dd></div>
                        </dl>
                    </div>
                    <div className="contact__form" data-reveal>
                        {sent === "1" && <p className="notice notice--ok" role="status" style={{ marginBottom: 22 }}>Your audit request is in. We will email you to set a time.</p>}
                        <form className="form" action="/api/contact" method="post">
                            <div className="field-pair">
                                <div className="field">
                                    <label htmlFor="f-name">Your name</label>
                                    <input id="f-name" name="name" type="text" autoComplete="name" maxLength={120} required />
                                </div>
                                <div className="field">
                                    <label htmlFor="f-email">Work email</label>
                                    <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} required />
                                </div>
                            </div>
                            <div className="field">
                                <label htmlFor="f-subject">What it is about</label>
                                <select id="f-subject" name="subject" defaultValue="Free AI audit">
                                    <option>Free AI audit</option>
                                    <option>AI agents and automation</option>
                                    <option>Web or app development</option>
                                    <option>Data and analytics</option>
                                    <option>Digital marketing</option>
                                    <option>Something else</option>
                                </select>
                            </div>
                            <div className="field">
                                <label htmlFor="f-message">The work you want to take off your team</label>
                                <textarea id="f-message" name="message" rows={4} maxLength={10000} required />
                            </div>
                            <button className="cta" type="submit">Book a free audit<Arrow /></button>
                        </form>
                    </div>
                </div>
            </section>

            <section className="sec" id="offices" aria-labelledby="offices-h">
                <div className="row-head">
                    <Index n={2} />
                    <Label as="h2">Offices</Label>
                    <span id="offices-h" className="lbl">Write, call or visit the office nearest to you</span>
                </div>
                <div className="offices" style={{ marginTop: "clamp(48px, 8vh, 96px)" }}>
                    {offices.length > 0 ? (
                        offices.map((office) => (
                            <div key={office.id} className="office" data-reveal>
                                <span className="lbl dim">{office.is_main ? "Head office" : "Office"}</span>
                                <h3>{office.name}</h3>
                                <p>{office.address}</p>
                                {office.phone && <p><a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}>{office.phone}</a></p>}
                                {office.email && <p><a href={`mailto:${office.email}`}>{office.email}</a></p>}
                                {office.office_hours && <p>{office.office_hours}</p>}
                            </div>
                        ))
                    ) : (
                        <div className="office">
                            <span className="lbl dim">Head office</span>
                            <h3>Spring, Texas</h3>
                            <p>Use the form above and we will reply by email.</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
