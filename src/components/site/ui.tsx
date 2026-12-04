import React from "react";

/** The kit's drawn arrow: it slides on hover (assets/motion). Goes inside a .btn or .link. */
export function Arrow() {
    return (
        <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
            <path className="m-arrow__stem" d="M1 6h8" />
            <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
        </svg>
    );
}

export function Chevron() {
    return (
        <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** The wordmark: the name alone in the display face (the dealt mark is "wordmark"). */
export function Wordmark() {
    return (
        <a className="nav__logo" href="/" aria-label="Primeline IT Services, home">
            Primeline
        </a>
    );
}

/** Static kit markup written in this repo (never visitor data). */
export function html(markup: string) {
    return { __html: markup };
}

/** A stable anchor id for a service or category name. */
export function slug(value: string) {
    return value
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function formatDate(value: Date | string) {
    return new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** A real brand icon from /assets/icons (local files, full colour). */
export function BrandIcon({ id, alt = "" }: { id: string; alt?: string }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img data-icon={id} src={`/assets/icons/${id}.svg`} alt={alt} width={28} height={28} loading="lazy" />;
}
