import React from "react";
import type { Project, ProjectImage } from "@prisma/client";
import { safeHttpUrl } from "@/lib/utils";
import MediaImage from "./MediaImage";
import Shader from "./Shader";
import { Arrow } from "./ui";

/** One project: its first image (or a lit ground), its name and summary, and the live link. */
export default function ProjectCard({ project, variant = 0, index }: { project: Project & { images: ProjectImage[] }; variant?: number; index?: number }) {
    const link = safeHttpUrl(project.link);
    const image = project.images[0];
    const body = (
        <>
            {image ? (
                <MediaImage src={image.image} alt={image.alt_text || project.title} />
            ) : (
                <div className="card__media" aria-hidden="true"><Shader variant={variant} /></div>
            )}
            <div className="card__top">
                <span className="lbl dim">{index !== undefined ? String(index + 1).padStart(2, "0") : "Project"}</span>
                {link && <span className="lbl">See live<Arrow /></span>}
            </div>
            <h3>{project.title}</h3>
            <p className="clamp-3">{project.description}</p>
        </>
    );

    return link ? (
        <a className="card" href={link} target="_blank" rel="noopener noreferrer" data-reveal>{body}</a>
    ) : (
        <article className="card" data-reveal>{body}</article>
    );
}
