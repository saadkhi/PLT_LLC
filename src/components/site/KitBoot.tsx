"use client";

import { useEffect } from "react";

// The design kit's behaviour (nav sheet, forms, motion, moments, UI loops, diagrams) runs as plain
// ES modules from /public/assets. They change the DOM, so they start only after React has hydrated.
const MODULES = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
];

export default function KitBoot() {
  useEffect(() => {
    const added: HTMLScriptElement[] = [];
    for (const src of MODULES) {
      if (document.querySelector(`script[data-kit="${src}"]`)) continue;
      const script = document.createElement("script");
      script.type = "module";
      script.src = src;
      script.dataset.kit = src;
      document.body.appendChild(script);
      added.push(script);
    }
  }, []);

  return null;
}
