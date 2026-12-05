"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A support agent at work, written out line by line: it reads a message, looks up the order,
 * drafts a reply and hands the unusual case to a person. It loops while on screen.
 */
const SCRIPT: Array<{ who: "in" | "run" | "ok" | "out" | "hand"; text: string }> = [
    { who: "in", text: "Inbox: \"Can you move my delivery to Friday?\"" },
    { who: "run", text: "Reading the message, intent: change delivery (0.97)" },
    { who: "run", text: "Looking up order 4821 in Shopify" },
    { who: "ok", text: "Order found, Friday slot free between 10 and 12" },
    { who: "run", text: "Moving the delivery and updating the ticket" },
    { who: "out", text: "Reply drafted: \"Done. Order 4821 now arrives Friday between 10 and 12.\"" },
    { who: "in", text: "Inbox: \"I was charged twice for my order.\"" },
    { who: "run", text: "Intent: refund (0.62), below the confidence line" },
    { who: "hand", text: "Handed to a person with the order and both payments attached" },
];

const TAG: Record<string, string> = { in: "IN", run: "RUN", ok: "OK", out: "OUT", hand: "HUMAN" };

export default function AgentLog() {
    const box = useRef<HTMLDivElement>(null);
    // Each line keeps one id for its life, so only the new line animates in and the rest stay put.
    const [lines, setLines] = useState<Array<{ id: number; who: string; text: string }>>([]);
    const [typing, setTyping] = useState({ who: "in", text: "" });

    useEffect(() => {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (still) {
            setLines(SCRIPT.map((l, id) => ({ ...l, id })));
            return;
        }
        let visible = false;
        let line = 0;
        let ch = 0;
        let timer = 0;
        let done: Array<{ id: number; who: string; text: string }> = [];
        let nextId = 0;

        const tick = () => {
            timer = 0;
            if (!visible) return;
            const cur = SCRIPT[line];
            if (ch < cur.text.length) {
                ch += 2;
                setTyping({ who: cur.who, text: cur.text.slice(0, ch) });
                timer = window.setTimeout(tick, 22);
                return;
            }
            done = [...done, { ...cur, id: nextId++ }].slice(-7);
            setLines(done);
            setTyping({ who: "in", text: "" });
            ch = 0;
            line++;
            if (line >= SCRIPT.length) {
                line = 0;
                timer = window.setTimeout(() => {
                    done = [];
                    setLines([]);
                    tick();
                }, 2600);
                return;
            }
            timer = window.setTimeout(tick, cur.who === "out" ? 1400 : 420);
        };

        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !timer) tick();
        });
        if (box.current) io.observe(box.current);
        return () => {
            io.disconnect();
            if (timer) clearTimeout(timer);
        };
    }, []);

    return (
        <div ref={box} className="agent-log" aria-hidden="true">
            <div className="agent-log__head">
                <span>Support agent</span>
                <span className="agent-log__live">Live</span>
            </div>
            <ol>
                {lines.map((l) => (
                    <li key={l.id} className={`is-${l.who}`}>
                        <b>{TAG[l.who]}</b>
                        <span>{l.text}</span>
                    </li>
                ))}
                {typing.text && (
                    <li className={`is-${typing.who} is-typing`}>
                        <b>{TAG[typing.who]}</b>
                        <span>{typing.text}</span>
                    </li>
                )}
            </ol>
        </div>
    );
}
