import React from "react";
import { getGlobalData } from "@/lib/globalData";
import { safeHttpUrl } from "@/lib/utils";
import { Arrow } from "./ui";

// footer-dark + close-word: the close (h2, line, button, the name across the wrap) and the links,
// on the inverse ground, in one last screen.
export default async function SiteFooter() {
    const { socialLinks, mainOffice } = await getGlobalData();
    const socials = socialLinks
        .map((link) => ({ name: link.platform_name, url: safeHttpUrl(link.url) }))
        .filter((link): link is { name: string; url: string } => Boolean(link.url));
    const year = new Date().getFullYear();

    return (
        <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h" style={{ "--hm": 2 } as React.CSSProperties}>
            <div className="wrap">
                <div className="closing__cta close--word">
                    <div className="section-head--split">
                        <div>
                            <h2 id="close-h">Book a free AI audit</h2>
                            <p className="t-lead">Tell us which work takes your team the most hours. The audit is free and comes with no contract.</p>
                        </div>
                        <a className="btn btn--primary" href="/contact#audit">Book a free audit<Arrow /></a>
                    </div>
                    <p className="close__word" aria-hidden="true">Primeline</p>
                </div>
                <div className="closing__links">
                    <div className="grid">
                        <div className="span-4 stack-4">
                            <a className="nav__logo" href="/">Primeline</a>
                            <p className="footer__lede">AI agents, custom software, data and marketing systems, built and run by one team.</p>
                        </div>
                        <div className="span-2 footer__col">
                            <h3>Services</h3>
                            <ul>
                                <li><a href="/services#ai">AI and automation</a></li>
                                <li><a href="/services#software">Software</a></li>
                                <li><a href="/services#data">Data</a></li>
                                <li><a href="/services#marketing">Marketing</a></li>
                            </ul>
                        </div>
                        <div className="span-2 footer__col">
                            <h3>Work</h3>
                            <ul>
                                <li><a href="/portfolio">Portfolio</a></li>
                                <li><a href="/industries">Industries</a></li>
                                <li><a href="/insights">Insights</a></li>
                            </ul>
                        </div>
                        <div className="span-2 footer__col">
                            <h3>Company</h3>
                            <ul>
                                <li><a href="/about">About</a></li>
                                <li><a href="/careers">Careers</a></li>
                                <li><a href="/contact">Contact</a></li>
                            </ul>
                        </div>
                        <div className="span-2 footer__col">
                            <h3>Reach us</h3>
                            <ul>
                                {mainOffice?.email && <li><a href={`mailto:${mainOffice.email}`}>Email us</a></li>}
                                {socials.map((link) => (
                                    <li key={link.url}><a href={link.url} rel="noopener noreferrer" target="_blank">{link.name}</a></li>
                                ))}
                                {!mainOffice?.email && socials.length === 0 && <li><a href="/contact">Contact form</a></li>}
                            </ul>
                        </div>
                    </div>
                    <div className="footer__legal">
                        <span>&copy; {year} Primeline IT Services LLC</span>
                        <span className="credits">Product names and logos are trademarks of their owners.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
