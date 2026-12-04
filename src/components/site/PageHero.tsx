import React from "react";
import Shader from "./Shader";
import { Arrow, Index, Label } from "./ui";

type Fact = { label: string; value: string };

/**
 * An inner page's first screen: the label row on top, the title in giant type on the light
 * beam, then the facts and the action along the bottom edge.
 */
export default function PageHero({
    label,
    title,
    lead,
    facts = [],
    action,
    variant = 0,
    back,
}: {
    label: string;
    title: string;
    lead?: string;
    facts?: Fact[];
    action?: { href: string; label: string };
    variant?: number;
    back?: { href: string; label: string };
}) {
    return (
        <section className="phero" aria-labelledby="hero-h">
            <Shader variant={variant} className="phero__bg" />
            <div className="phero__top">
                <Index n={1} />
                {back ? (
                    <a className="lbl" href={back.href} data-scramble>← {back.label}</a>
                ) : (
                    <Label>{label}</Label>
                )}
                {lead && <p className="phero__lead" data-reveal>{lead}</p>}
            </div>
            <h1 id="hero-h" className="phero__title" data-chars>
                {title}
            </h1>
            <div className="phero__foot">
                <dl className="facts">
                    {facts.map((f) => (
                        <div key={f.label}>
                            <dt className="lbl">{f.label}</dt>
                            <dd className="lbl">{f.value}</dd>
                        </div>
                    ))}
                </dl>
                {action && (
                    <a className="cta" href={action.href}>
                        {action.label}
                        <Arrow />
                    </a>
                )}
            </div>
        </section>
    );
}
