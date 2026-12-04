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
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#*+=";

function fit(el: HTMLElement) {
    const max = Number(el.dataset.fitMax || 0);
    el.style.fontSize = "100px";
    const box = el.parentElement?.clientWidth || el.clientWidth;
    const lines = el.querySelectorAll<HTMLElement>("[data-line]");
    const widest = lines.length ? Math.max(...Array.from(lines, (l) => l.scrollWidth)) : el.scrollWidth;
    if (!widest) return;
    let size = (100 * box) / widest;
    if (max) size = Math.min(size, (max * window.innerWidth) / 100);
    el.style.fontSize = `${Math.floor(size * 100) / 100}px`;
}

function splitChars(el: HTMLElement) {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
            if (child.nodeType === Node.TEXT_NODE) {
                const frag = document.createDocumentFragment();
                Array.from(child.textContent || "").forEach((ch) => {
                    const s = document.createElement("span");
                    s.className = "ch";
                    s.textContent = ch;
                    if (ch === " ") s.style.whiteSpace = "pre";
                    frag.appendChild(s);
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
    const final = el.dataset.text || el.textContent || "";
    el.dataset.text = final;
    if (el.dataset.running) return;
    el.dataset.running = "1";
    let frame = 0;
    const total = Math.min(18, 6 + final.length);
    const tick = () => {
        frame++;
        const done = Math.floor((frame / total) * final.length);
        el.textContent = final
            .split("")
            .map((ch, i) => (i < done || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join("");
        if (frame < total) requestAnimationFrame(tick);
        else {
            el.textContent = final;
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

        // Giant type fills its line. Fonts change the measure, so fit again once they load.
        const fits = Array.from(document.querySelectorAll<HTMLElement>("[data-fit]"));
        const fitAll = () => fits.forEach(fit);
        fitAll();
        document.fonts?.ready.then(fitAll);
        document.fonts?.addEventListener("loadingdone", fitAll);
        window.addEventListener("load", fitAll);
        cleanups.push(() => {
            document.fonts?.removeEventListener("loadingdone", fitAll);
            window.removeEventListener("load", fitAll);
        });
        const ro = new ResizeObserver(fitAll);
        fits.forEach((el) => el.parentElement && ro.observe(el.parentElement));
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
        document.querySelectorAll<HTMLElement>("[data-chars]").forEach(splitChars);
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
        // The header steps out of the way while reading down and returns on the way up.
        let lastY = window.scrollY;
        const header = () => {
            const y = window.scrollY;
            if (Math.abs(y - lastY) > 6) {
                root.classList.toggle("hdr-hide", y > lastY && y > 120 && !root.classList.contains("menu-open"));
                lastY = y;
            }
        };
        const onScroll = () => requestAnimationFrame(() => {
            paint();
            header();
        });
        window.addEventListener("scroll", onScroll, { passive: true });
        lenis?.on("scroll", onScroll);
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
