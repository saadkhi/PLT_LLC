import React from "react";
import { Mark } from "./ui";

const links = [
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Work" },
    { href: "/industries", label: "Industries" },
    { href: "/insights", label: "Insights" },
    { href: "/about", label: "Company" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
];

/** The header: mark, name, the pages in small caps, the one action. Full-screen menu on phones. */
export default function SiteNav() {
    return (
        <>
            <a className="skip" href="#top">Skip to content</a>
            <header className="hdr">
                <a className="hdr__mark" href="/" aria-label="Primeline IT Services, home">
                    <Mark />
                </a>
                <a className="hdr__name lbl" href="/" tabIndex={-1} aria-hidden="true">
                    Primeline
                    <br />
                    IT Services
                </a>
                <nav className="hdr__nav" aria-label="Main">
                    <ul>
                        {links.map((l) => (
                            <li key={l.href}>
                                <a className="lbl" href={l.href} data-scramble>
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <a className="hdr__cta lbl" href="/contact#audit" data-scramble>
                    Book a free audit
                </a>
                <button className="hdr__menu lbl" type="button" data-menu aria-expanded="false" aria-controls="menu">
                    <span className="hdr__menu-open">Menu</span>
                    <span className="hdr__menu-close">Close</span>
                </button>
            </header>
            <div className="menu" id="menu">
                <ul>
                    {links.map((l, i) => (
                        <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
                            <a href={l.href}>{l.label}</a>
                        </li>
                    ))}
                </ul>
                <a className="cta" href="/contact#audit">Book a free audit</a>
            </div>
        </>
    );
}
