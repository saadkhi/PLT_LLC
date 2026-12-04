import React from "react";

/** A thin arrow that slides on hover. Goes inside a .cta, .row or .more link. */
export function Arrow() {
    return (
        <svg className="arw" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2 12 12 2M4.5 2H12v7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
    );
}

/** The mark: a P in one stroke with a point beside it, like a cursor after the name. */
export function Mark({ className = "" }: { className?: string }) {
    return (
        <svg className={`mark ${className}`.trim()} viewBox="0 0 40 40" aria-hidden="true">
            <path d="M8 35V5h12a9 9 0 0 1 0 18H8" fill="none" stroke="currentColor" strokeWidth="3.6" />
            <rect x="27" y="29" width="6" height="6" fill="currentColor" />
        </svg>
    );
}

/** A small uppercase label that decodes on hover. */
export function Label({ children, as: Tag = "span", className = "" }: { children: React.ReactNode; as?: "span" | "p" | "h2" | "h3"; className?: string }) {
    return (
        <Tag className={`lbl ${className}`.trim()} data-scramble>
            {children}
        </Tag>
    );
}

/** A section's running number, like /03. */
export function Index({ n }: { n: number }) {
    return <span className="lbl idx">/{String(n).padStart(2, "0")}</span>;
}

/** A stable anchor id for a service or category name. */
export function slug(value: string) {
    return value
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/** The nav's service links point at these anchors; a category takes the one its name matches. */
export function practiceKey(name: string) {
    const n = name.toLowerCase();
    if (/\bai\b|artificial|automation|machine/.test(n)) return "ai";
    if (/web|app|software|development/.test(n)) return "software";
    if (/data|analytic/.test(n)) return "data";
    if (/marketing|seo|social/.test(n)) return "marketing";
    return slug(name);
}

/** The short name a practice wears in giant type, and the shader that pictures it. */
export function practiceLook(name: string): { short: string; variant: number } {
    switch (practiceKey(name)) {
        case "ai":
            return { short: "AI & Automation", variant: 1 };
        case "software":
            return { short: "Web & Apps", variant: 2 };
        case "data":
            return { short: "Data", variant: 3 };
        case "marketing":
            return { short: "Marketing", variant: 4 };
        default:
            return { short: name, variant: 0 };
    }
}

export function formatDate(value: Date | string) {
    return new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

/** True for the old bundled clip-art PNGs (bare file names such as "AI.png"), not uploaded photos. */
export function isLegacyIcon(src: string | null | undefined) {
    return Boolean(src && !src.startsWith("/") && !src.startsWith("http") && !src.startsWith("data:"));
}
