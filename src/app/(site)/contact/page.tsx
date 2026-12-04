import React from "react";
import type { Metadata } from "next";
import { getGlobalData } from "@/lib/globalData";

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
            {/* The form is the page's one action, so it stands in the hero beside the words. */}
            <section className="hero hero--split" id="audit" data-enter aria-labelledby="hero-h">
                <div className="wrap">
                    <div className="hero-text grid hero-split">
                        <div className="hero-copy span-5">
                            <h1 id="hero-h">Book a free AI audit</h1>
                            <p className="t-lead">Tell us which work takes your team the most hours. We look at it with you and send back where AI and software would save the most time, with a plain estimate.</p>
                            <dl className="hero-facts">
                                <div><dt>Cost</dt><dd>Free, no contract</dd></div>
                                <div><dt>Format</dt><dd>A call and a written plan</dd></div>
                                <div><dt>Team</dt><dd>United States and Pakistan</dd></div>
                            </dl>
                        </div>
                        <div className="span-6 start-7 stack-4">
                            {sent === "1" && <p className="notice notice--ok" role="status">Your audit request is in. We will email you to set a time.</p>}
                            <form
                                className="form"
                                action="/api/contact"
                                method="post"
                                data-endpoint="/api/contact"
                                data-sent="Your audit request is in. We will email you to set a time."
                                noValidate
                            >
                                <div className="field">
                                    <label htmlFor="f-name">Your name</label>
                                    <input id="f-name" name="name" type="text" autoComplete="name" maxLength={120} required aria-describedby="f-name-err" />
                                    <p className="field__error" id="f-name-err" hidden>Write the name we should use.</p>
                                </div>
                                <div className="field">
                                    <label htmlFor="f-email">Work email</label>
                                    <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} required aria-describedby="f-email-err" />
                                    <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@company.com.</p>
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
                                    <textarea id="f-message" name="message" rows={5} maxLength={10000} required aria-describedby="f-message-err" />
                                    <p className="field__error" id="f-message-err" hidden>Tell us in a sentence or two what takes the time.</p>
                                </div>
                                <div className="btn-row"><button className="btn btn--primary" type="submit">Book a free audit</button></div>
                                <p className="form__status" role="status" data-form-status />
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="offices" aria-labelledby="offices-h">
                <div className="wrap">
                    <div className="section-head">
                        <h2 id="offices-h">Where we work. <span className="muted">Write, call or visit the office nearest to you.</span></h2>
                    </div>
                    <div className="grid">
                        {offices.length > 0 ? (
                            offices.map((office) => (
                                <div key={office.id} className="office span-4">
                                    <h3>{office.name}{office.is_main ? " · Head office" : ""}</h3>
                                    <p>{office.address}</p>
                                    {office.phone && <p><a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}>{office.phone}</a></p>}
                                    {office.email && <p><a href={`mailto:${office.email}`}>{office.email}</a></p>}
                                    {office.office_hours && <p className="muted">{office.office_hours}</p>}
                                </div>
                            ))
                        ) : (
                            <div className="office span-4">
                                <h3>Head office</h3>
                                <p>Spring, Texas, United States</p>
                                <p className="muted">Use the form above and we will reply by email.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
