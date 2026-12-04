import React from "react";
import { getImageUrl } from "@/lib/utils";

/**
 * An image from the CMS. Uploaded photographs fill their frame; the older bundled icon PNGs
 * (bare file names such as "AI.png") sit centred on the panel at a smaller size.
 */
export default function MediaImage({ src, alt, className = "" }: { src?: string | null; alt: string; className?: string }) {
    if (!src) return null;
    const legacyIcon = !src.startsWith("/") && !src.startsWith("http") && !src.startsWith("data:");
    return (
        <div className={`tile__media${legacyIcon ? " tile__media--icon" : ""} ${className}`.trim()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getImageUrl(src)} alt={alt} loading="lazy" data-source="client" data-subject={alt} />
        </div>
    );
}
