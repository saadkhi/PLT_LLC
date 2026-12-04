import React from "react";
import { getGlobalData } from "@/lib/globalData";
import { safeHttpUrl } from "@/lib/utils";
import Shader from "./Shader";
import { Arrow, Label, Mark } from "./ui";

const pages = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Work" },
    { href: "/industries", label: "Industries" },
    { href: "/insights", label: "Insights" },
    { href: "/about", label: "Company" },
    { href: "/careers", label: "Careers" },
];

/** The close: one line and the email, the links, then the name across the whole width. */
export default async function SiteFooter() {
    const { socialLinks, mainOffice } = await getGlobalData();
    const socials = socialLinks
        .map((link) => ({ name: link.platform_name, url: safeHttpUrl(link.url) }))
        .filter((link): link is { name: string; url: string } => Boolean(link.url));
    const email = mainOffice?.email;
    const year = new Date().getFullYear();

    return (
        <footer className="ftr" id="contact" aria-labelledby="ftr-h">
            <Shader variant={5} className="ftr__bg" />
            <div className="ftr__top">
                <Label>Contact</Label>
                <h2 id="ftr-h" className="ftr__line" data-reveal>
                    Got work your team does by hand?
                    <br />
                    Let&apos;s hand it to AI.
                </h2>
            </div>
            <div className="ftr__mail" data-reveal>
                <span className="ftr__e">{email ? "E:" : "→"}</span>
                {email ? (
                    <a href={`mailto:${email}`}>{email}</a>
                ) : (
                    <a href="/contact#audit">Book a free audit</a>
                )}
            </div>
            <div className="ftr__links">
                <a className="ftr__mark" href="/" aria-label="Primeline IT Services, home">
                    <Mark />
                </a>
                <ul>
                    {pages.map((p) => (
                        <li key={p.href}>
                            <a className="lbl" href={p.href} data-scramble>{p.label}</a>
                        </li>
                    ))}
                </ul>
                <ul>
                    <li><a className="lbl" href="/contact#audit" data-scramble>Book a free audit</a></li>
                    <li><a className="lbl" href="/contact" data-scramble>Contact form</a></li>
                    {socials.map((s) => (
                        <li key={s.url}>
                            <a className="lbl" href={s.url} target="_blank" rel="noopener noreferrer" data-scramble>{s.name}</a>
                        </li>
                    ))}
                </ul>
                <a className="cta ftr__cta" href="/contact#audit">
                    Book a free audit
                    <Arrow />
                </a>
            </div>
            <p className="ftr__word" aria-hidden="true">
                <span data-fit>Primeline</span>
            </p>
            <div className="ftr__legal">
                <span className="lbl">Spring, Texas · Pakistan</span>
                <span className="lbl">Product names are trademarks of their owners</span>
                <span className="lbl">© {year} Primeline IT Services LLC</span>
                <a className="lbl" href="#top" data-top data-scramble>Back to top</a>
            </div>
        </footer>
    );
}
