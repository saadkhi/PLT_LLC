import React from "react";
import type { Project, ProjectImage } from "@prisma/client";
import { safeHttpUrl } from "@/lib/utils";
import MediaImage from "./MediaImage";
import { Arrow } from "./ui";

/** One project: its first image, its name and summary, and the live link when it has one. */
export default function ProjectCard({ project, className = "span-4" }: { project: Project & { images: ProjectImage[] }; className?: string }) {
    const link = safeHttpUrl(project.link);
    const image = project.images[0];
    const body = (
        <>
            {image ? <MediaImage src={image.image} alt={image.alt_text || project.title} /> : <div className="tile__media tile__media--empty" aria-hidden="true" />}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {link && <span className="link">Visit the project<Arrow /></span>}
        </>
    );

    return link ? (
        <a className={`tile-card ${className}`} href={link} target="_blank" rel="noopener noreferrer">{body}</a>
    ) : (
        <article className={`tile-card ${className}`}>{body}</article>
    );
}
