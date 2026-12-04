import React from "react";
import { Arrow, Chevron, Wordmark } from "./ui";

// nav-cards: one fixed bar; "Services" opens a panel of four menu cards, each a lit panel with a
// small piece of the work at its corner. Plain <a> links: every page is a fresh load, so the kit
// starts cleanly on each one.
const serviceCards = [
    {
        href: "/services#ai",
        title: "AI agents and automation",
        line: "Assistants that answer, sort and file",
        piece: (
            <div className="mini mini--chat" aria-hidden="true">
                <span className="mini__q">Where is order 4821?</span>
                <span className="mini__a">Shipped today, arrives Friday.</span>
            </div>
        ),
    },
    {
        href: "/services#software",
        title: "Web and app development",
        line: "Next.js, Node and mobile builds",
        piece: (
            <div className="mini mini--code" aria-hidden="true">
                <span><i>$</i> npm run deploy</span>
                <span className="ok">42 tests passed</span>
                <span className="ok">Live on production</span>
            </div>
        ),
    },
    {
        href: "/services#data",
        title: "Data and analytics",
        line: "Dashboards from the data you have",
        piece: (
            <div className="mini mini--bars" aria-hidden="true">
                <i style={{ height: "38%" }} /><i style={{ height: "52%" }} /><i style={{ height: "46%" }} />
                <i style={{ height: "64%" }} /><i style={{ height: "71%" }} /><i className="on" style={{ height: "88%" }} />
            </div>
        ),
    },
    {
        href: "/services#marketing",
        title: "Digital marketing",
        line: "Search, ads and content that convert",
        piece: (
            <div className="mini mini--stat" aria-hidden="true">
                <small>Campaign</small>
                <b>Live</b>
                <span>Search, Meta, LinkedIn</span>
            </div>
        ),
    },
];

const links = [
    { href: "/portfolio", label: "Work" },
    { href: "/industries", label: "Industries" },
    { href: "/insights", label: "Insights" },
    { href: "/about", label: "Company" },
    { href: "/careers", label: "Careers" },
];

export default function SiteNav() {
    return (
        <header className="nav">
            <div className="wrap nav__bar">
                <a className="skip-link" href="#top">Skip to content</a>
                <Wordmark />
                <nav className="nav__links" aria-label="Main">
                    <div className="nav__item">
                        <a className="nav__link" href="/services">Services <Chevron /></a>
                        <div className="nav__menu">
                            <div className="wrap grid">
                                {serviceCards.map((card) => (
                                    <a key={card.href} className="menu-card span-3" href={card.href}>
                                        <div className="panel">{card.piece}</div>
                                        <span className="t-card">{card.title}</span>
                                        <span className="t-small muted">{card.line}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                    {links.map((link) => (
                        <div key={link.href} className="nav__item">
                            <a className="nav__link" href={link.href}>{link.label}</a>
                        </div>
                    ))}
                </nav>
                <div className="nav__actions">
                    <a className="nav__link" href="/contact">Contact</a>
                    <a className="btn btn--primary" href="/contact#audit">Book a free audit<Arrow /></a>
                </div>
                <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                        <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
