type ProjectCardProps = {
    num: number;
    tag: string;
    title: string;
    desc: string;
    img?: string;
    index?: number;
    arrowSide?: "left" | "right";
};

export default function ProjectCard({ num, tag, title, desc, img, index = 0, arrowSide = "right" }: ProjectCardProps) {
    return (
        <div
            className="project-card reveal"
            style={{
                transitionDelay: `${index * 0.1}s`,
                backgroundImage: img ? `url(${img})` : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {img && <div className="card-img-overlay" />}
            <div className="card-num">{String(num).padStart(2, "0")}</div>
            {tag && <div className="card-tag">{tag}</div>}
            <h3 className="card-title">{title}</h3>
            <p className="card-desc">{desc}</p>
            <span className="card-arrow" style={{ [arrowSide]: "2rem" }}>-&gt;</span>
        </div>
    );
}