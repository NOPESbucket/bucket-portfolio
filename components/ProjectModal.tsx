"use client";

import { useEffect } from "react";

export type Project = {
    num: number;
    tag: string;
    title: string;
    desc: string;
    img?: string;
    year?: string;
    month?: string;
    role?: string;
    link?: string;
    longDesc?: string;
};

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
    // close on escape key
    useEffect(() => {
        if (!project) return;
        const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
        window.addEventListener("keydown", handler);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", handler);
            document.body.style.overflow = "";
        };
    }, [project, onClose]);

    if (!project) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>

                {/* header image or gradient */}
                <div
                    className="modal-hero"
                    style={project.img ? { backgroundImage: `url(${project.img})` } : undefined}
                >
                    <div className="modal-hero-overlay" />
                    <div className="modal-hero-meta">
                        <span className="card-tag">{project.tag}</span>
                        {project.month && project.year && (
                            <span className="modal-year">{project.month} {project.year}</span>
                        )}
                    </div>
                </div>

                {/* body */}
                <div className="modal-body">
                    <div className="modal-num">{String(project.num).padStart(2, "0")}</div>
                    <h2 className="modal-title">{project.title}</h2>

                    {project.role && (
                        <p className="modal-role">{project.role}</p>
                    )}

                    <div 
                        className="modal-desc" 
                        dangerouslySetInnerHTML={{ __html: project.longDesc || project.desc }}
                    />

                    <div className="modal-actions">
                        {project.link && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                View Project ^
                            </a>
                        )}
                        <button className="btn btn-outline" onClick={onClose}>Close</button>
                    </div>
                </div>

                {/* close button */}
                <button className="modal-close" onClick={onClose} aria-label="Close">x</button>
            </div>
        </div>
    );
}