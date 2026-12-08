"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * The site's motion layer, run once per page load (the public pages link with plain <a>):
 * - smooth scrolling (Lenis), anchor links included
 * - [data-fit]: giant type sized to fill its line exactly
 * - [data-chars]: letters rise in one by one when the block enters
 * - [data-words]: a statement lights up word by word as it scrolls through the screen
 * - [data-reveal]: blocks slide up once as they enter
 * - [data-scramble]: small labels decode through random glyphs on hover, like a model writing
 * - [data-menu]: the full-screen menu on small screens
 * Everything is skipped or shortened under prefers-reduced-motion.
 */
const GLYPHS = "ABCDEFGHKMNOPRSUVXYZ0123456789";

function fit(el: HTMLElement) {
    const max = Number(el.dataset.fitMax || 0);
    const box = el.parentElement?.clientWidth || el.clientWidth;
    // Measure only when the line's width changed; refitting the same width would only flicker.
    const key = `${box}:${window.innerWidth}`;
    if (el.dataset.fitKey === key) return;
    el.style.fontSize = "100px";
    const lines = el.querySelectorAll<HTMLElement>("[data-line]");
    const widest = lines.length ? Math.max(...Array.from(lines, (l) => l.scrollWidth)) : el.scrollWidth;
    if (!widest) return;
    let size = (100 * box) / widest;
    if (max) size = Math.min(size, (max * window.innerWidth) / 100);
    el.style.fontSize = `${Math.floor(size * 100) / 100}px`;
    el.dataset.fitKey = key;
    el.classList.add("is-fit");
}

/** A title wraps between words; one word wider than the column (on a phone) shrinks the title until it fits. */
function settle(el: HTMLElement) {
    const key = `${el.parentElement?.clientWidth}:${window.innerWidth}`;
    if (el.dataset.fitKey === key) return;
    el.dataset.fitKey = key;
    el.style.fontSize = "";
    const words = Array.from(el.querySelectorAll<HTMLElement>(".wb"));
    const room = el.clientWidth;
    const widest = Math.max(0, ...words.map((w) => w.getBoundingClientRect().width));
    if (room && widest > room) {
        const now = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${Math.floor(((now * room) / widest) * 0.98)}px`;
    }
}

function splitChars(el: HTMLElement) {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
            if (child.nodeType === Node.TEXT_NODE) {
                // Letters sit inside a word that never breaks, so a title wraps only between words.
                const frag = document.createDocumentFragment();
                (child.textContent || "").split(/(\s+)/).forEach((part) => {
                    if (!part) return;
                    if (/^\s+$/.test(part)) {
                        frag.appendChild(document.createTextNode(" "));
                        return;
                    }
                    const word = document.createElement("span");
                    word.className = "wb";
                    Array.from(part).forEach((ch) => {
                        const s = document.createElement("span");
                        s.className = "ch";
                        s.textContent = ch;
                        word.appendChild(s);
                    });
                    frag.appendChild(word);
                });
                child.replaceWith(frag);
            } else if (child.nodeType === Node.ELEMENT_NODE) {
                walk(child);
            }
        });
    };
    walk(el);
    el.querySelectorAll<HTMLElement>(".ch").forEach((s, i) => s.style.setProperty("--i", String(i)));
}

function splitWords(el: HTMLElement) {
    if (el.dataset.split) return [];
    el.dataset.split = "1";
    const words: HTMLElement[] = [];
    const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
            if (child.nodeType === Node.TEXT_NODE) {
                const frag = document.createDocumentFragment();
                (child.textContent || "").split(/(\s+)/).forEach((part) => {
                    if (!part) return;
                    if (/^\s+$/.test(part)) {
                        frag.appendChild(document.createTextNode(part));
                        return;
                    }
                    const s = document.createElement("span");
                    s.className = "wd";
                    s.textContent = part;
                    words.push(s);
                    frag.appendChild(s);
                });
                child.replaceWith(frag);
            } else if (child.nodeType === Node.ELEMENT_NODE) {
                walk(child);
            }
        });
    };
    walk(el);
    return words;
}

function scramble(el: HTMLElement) {
    if (el.dataset.running) return;
    // Only the label's own words change; icons beside them (the arrow) stay untouched.
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
    const node = walker.nextNode() as Text | null;
    if (!node) return;
    const final = node.data;
    el.dataset.running = "1";
    // Hold the label's width while the glyphs run, so nothing beside it moves.
    const prev = { width: el.style.width, ws: el.style.whiteSpace, display: el.style.display };
    if (getComputedStyle(el).display === "inline") el.style.display = "inline-block";
    el.style.width = `${el.getBoundingClientRect().width}px`;
    el.style.whiteSpace = "nowrap";
    let frame = 0;
    const total = Math.min(16, 6 + final.length);
    const tick = () => {
        frame++;
        const done = Math.floor((frame / total) * final.length);
        node.data = final
            .split("")
            .map((ch, i) => (i < done || !/[A-Za-z0-9]/.test(ch) ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join("");
        if (frame < total) requestAnimationFrame(tick);
        else {
            node.data = final;
            el.style.width = prev.width;
            el.style.whiteSpace = prev.ws;
            el.style.display = prev.display;
            delete el.dataset.running;
        }
    };
    requestAnimationFrame(tick);
}

export default function Motion() {
    useEffect(() => {
        const root = document.documentElement;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const cleanups: Array<() => void> = [];

        // Titles are split into words and letters first, so wrapping and fitting measure the real thing.
        document.querySelectorAll<HTMLElement>("[data-chars]").forEach(splitChars);
        const titles = Array.from(document.querySelectorAll<HTMLElement>("[data-chars]:not([data-fit])"));

        // Giant type fills its line. Fonts change the measure, so fit again once they load.
        const fits = Array.from(document.querySelectorAll<HTMLElement>("[data-fit]"));
        const fitAll = () => {
            fits.forEach(fit);
            titles.forEach(settle);
        };
        const refit = () => {
            [...fits, ...titles].forEach((el) => delete el.dataset.fitKey);
            fitAll();
        };
        // Fit once the real font is in (or after a short wait), so giant type appears once, at its size.
        if (!document.fonts || document.fonts.status === "loaded") fitAll();
        else window.setTimeout(fitAll, 1200);
        document.fonts?.ready.then(refit);
        document.fonts?.addEventListener("loadingdone", refit);
        window.addEventListener("load", refit);
        cleanups.push(() => {
            document.fonts?.removeEventListener("loadingdone", refit);
            window.removeEventListener("load", refit);
        });
        const ro = new ResizeObserver(fitAll);
        fits.forEach((el) => el.parentElement && ro.observe(el.parentElement));
        titles.forEach((el) => el.parentElement && ro.observe(el.parentElement));
        cleanups.push(() => ro.disconnect());

        // Smooth scrolling.
        let lenis: Lenis | null = null;
        if (!still) {
            lenis = new Lenis({ duration: 1.15, smoothWheel: true });
            let raf = 0;
            const step = (time: number) => {
                lenis?.raf(time);
                raf = requestAnimationFrame(step);
            };
            raf = requestAnimationFrame(step);
            cleanups.push(() => {
                cancelAnimationFrame(raf);
                lenis?.destroy();
            });
        }
        const onClick = (e: MouseEvent) => {
            const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#'], a[data-top]");
            if (!a) return;
            const href = a.getAttribute("href") || "";
            const target = a.hasAttribute("data-top") ? 0 : href.length > 1 ? document.querySelector<HTMLElement>(href) : null;
            if (target === null) return;
            e.preventDefault();
            root.classList.remove("menu-open");
            if (lenis) lenis.scrollTo(target as HTMLElement | number, { offset: 0 });
            else if (typeof target === "number") window.scrollTo({ top: 0 });
            else target.scrollIntoView();
            if (typeof target !== "number") history.replaceState(null, "", href);
        };
        document.addEventListener("click", onClick);
        cleanups.push(() => document.removeEventListener("click", onClick));

        // Letters and blocks that enter once.
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-in");
                        io.unobserve(entry.target);
                    }
                }),
            { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
        );
        document.querySelectorAll<HTMLElement>("[data-chars], [data-reveal]").forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());

        // Statements light up word by word with the scroll.
        const statements = Array.from(document.querySelectorAll<HTMLElement>("[data-words]")).map((el) => ({ el, words: splitWords(el) }));
        const paint = () => {
            const vh = window.innerHeight;
            statements.forEach(({ el, words }) => {
                const box = el.getBoundingClientRect();
                const p = still ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - box.top) / (box.height + vh * 0.35)));
                const lit = Math.round(p * words.length);
                words.forEach((w, i) => w.classList.toggle("on", i < lit));
            });
        };
        paint();
        // A practice panel stops drawing its ground once the next panel has slid over it.
        const panels = Array.from(document.querySelectorAll<HTMLElement>(".panel"));
        const cover = () => {
            panels.forEach((p, i) => {
                const next = panels[i + 1];
                const hidden = Boolean(next && next.getBoundingClientRect().top <= 1);
                if (hidden) p.dataset.covered = "1";
                else delete p.dataset.covered;
            });
        };
        cover();
        // The header steps out of the way while reading down and returns on the way up.
        let lastY = window.scrollY;
        const header = () => {
            const y = window.scrollY;
            root.classList.toggle("hdr-solid", y > 40);
            if (Math.abs(y - lastY) > 6) {
                root.classList.toggle("hdr-hide", y > lastY && y > 120 && !root.classList.contains("menu-open"));
                lastY = y;
            }
        };
        header();
        let ticking = false;
        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                ticking = false;
                paint();
                header();
                cover();
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        cleanups.push(() => window.removeEventListener("scroll", onScroll));

        // Labels decode on hover.
        const onOver = (e: PointerEvent) => {
            if (still) return;
            const el = (e.target as HTMLElement).closest<HTMLElement>("[data-scramble]");
            if (el && !el.contains(e.relatedTarget as Node)) scramble(el);
        };
        document.addEventListener("pointerover", onOver);
        cleanups.push(() => document.removeEventListener("pointerover", onOver));

        // The menu on small screens.
        const onMenu = (e: MouseEvent) => {
            if ((e.target as HTMLElement).closest("[data-menu]")) {
                const open = root.classList.toggle("menu-open");
                document.querySelector("[data-menu]")?.setAttribute("aria-expanded", String(open));
                if (open) lenis?.stop();
                else lenis?.start();
            }
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape" && root.classList.contains("menu-open")) {
                root.classList.remove("menu-open");
                lenis?.start();
            }
        };
        document.addEventListener("click", onMenu);
        document.addEventListener("keydown", onKey);
        cleanups.push(() => {
            document.removeEventListener("click", onMenu);
            document.removeEventListener("keydown", onKey);
        });

        root.classList.add("is-ready");
        return () => cleanups.forEach((fn) => fn());
    }, []);

    return null;
}
