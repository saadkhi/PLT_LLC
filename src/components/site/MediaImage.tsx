import React from "react";
import { getImageUrl } from "@/lib/utils";
import { isLegacyIcon } from "./ui";

/**
 * An image from the CMS in a dark frame. Uploaded photographs fill it in greyscale and take their
 * colour on hover; the older bundled clip-art PNGs sit small in the middle of a lit ground.
 */
export default function MediaImage({ src, alt, className = "" }: { src?: string | null; alt: string; className?: string }) {
    if (!src) return null;
    return (
        <div className={`card__media${isLegacyIcon(src) ? " is-icon" : ""} ${className}`.trim()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getImageUrl(src)} alt={alt} loading="lazy" />
        </div>
    );
}
