import React from "react";
import { Arrow } from "./ui";

type Fact = { label: string; value: React.ReactNode };
type Action = { href: string; label: string };

/**
 * The inner pages' hero: the statement hero from the kit (h1 at the top, the facts docked at the
 * foot), alone on the first screen and entering once on load.
 */
export default function PageHero({
    title,
    lead,
    primary,
    secondary,
    facts = [],
    children,
}: {
    title: React.ReactNode;
    lead?: React.ReactNode;
    primary?: Action;
    secondary?: Action;
    facts?: Fact[];
    children?: React.ReactNode;
}) {
    return (
        <section className="hero hero--statement page-hero" data-enter aria-labelledby="hero-h">
            <div className="wrap">
                <div className="hero-text hero__in">
                    <div>
                        <h1 id="hero-h">{title}</h1>
                        {lead && <p className="hero__lead">{lead}</p>}
                        {(primary || secondary) && (
                            <div className="btn-row">
                                {primary && <a className="btn btn--primary" href={primary.href}>{primary.label}<Arrow /></a>}
                                {secondary && <a className="btn btn--secondary" href={secondary.href}>{secondary.label}</a>}
                            </div>
                        )}
                        {children}
                    </div>
                    {facts.length > 0 && (
                        <dl className="hero__facts">
                            {facts.map((fact) => (
                                <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                            ))}
                        </dl>
                    )}
                </div>
            </div>
        </section>
    );
}
