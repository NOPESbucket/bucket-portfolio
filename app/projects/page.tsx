"use client";

import { useState, useEffect } from "react";
import NavBar from "@/components/NavBar";
import ProjectModal, { type Project } from "@/components/ProjectModal";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/projects" },
];

const projects: Project[] = [
    {
        num: 1,
        tag: "Comissioned System",
        title: "HydroEngine",
        desc: "Fully procedural, high performance ocean rendering system with buoyancy physics and support for multiplayer.",
        longDesc: `Have you ever found terrain water annoying, hard to customize with it's weird fluid physics? That frustration 
                    lead me to create my own ocean system with ported shaders from Godot with very heavy optimizations for LuauVM 
                    and with a cherry on top using custom buoyancy physics allowing physical asemblies to float. Overal rendering 
                    of the ocean takes on average 0.4 - 0.5 ms with many nice effects, while physics are offloaded to clients and 
                    throttled with simulation range.
                    <video controls>
                        <source src="/videos/ocean1.mp4" type="video/mp4">
                        Your browser does not support the video tag. Please use a newer version.
                    </video>
                    <video controls>
                        <source src="/videos/ocean2.mp4" type="video/mp4">
                        Your browser does not support the video tag. Please use a newer version.
                    </video>
                    `,
        year: "2026",
        month: "February",
        role: "Commissioner & Maintainer",
        img: "/images/ocean.png",
    },
    {
        num: 2,
        tag: "Comissioned System",
        title: "Precise surface mesh cutter",
        desc: "Commissioned system with aim to perform surface cuts on mesh in real-time using EditableMesh.",
        longDesc: `What seemed simple on paper turned out into one week project of hard labor. The system is cappable of producing 
                    geometrically precise cuts with any mesh using Roblox's EditableMesh.
                    <img src="/images/mesh_cut.png" />
                    <img src="/images/mesh_cut2.png" />
                    <img src="/images/mesh_cutdbg.png" />
                    `,
        year: "2025",
        month: "August",
        role: "Commissioner & Maintainer",
        img: "/images/mesh_cutting.png",
    },
    {
        num: 3,
        tag: "Plugin",
        title: "Luma Light",
        desc: "Free plugin for rendering fake volumetric fog and lights in Roblox.",
        longDesc: `A project with a lifespan of 1 year in development with a lot of research that had to be done to be available 
                    for everyone for <b>Free</b> with simple interface.
                    <img src="/gifs/volumetrics.gif" />
                    <img src="/images/volumetrics_shadows.png" />
                    <img src="/gifs/volumetrics2.gif" />
                    `,
        year: "2024",
        month: "August",
        role: "Plugin Developer",
        link: "https://devforum.roblox.com/t/luma-light-volumetric-lights-plugin/3126832",
        img: "/images/volumetrics.png",
    },
    {
        num: 4,
        tag: "Roblox Game",
        title: "RetroBox",
        desc: "An actively developed personal project where the main goal is to replicate the old era of 2010-2012 Roblox.",
        longDesc: `This project is still active in development where the main goal is to replicate the old era of 2010-2012 Roblox
                    with very fun and interesting gameplay. This game is in-development for 2 years now, but you can try out early build.
                    Game is built on special foundation with responsive gameplay using many techniques games like Quake laid as a foundation
                    for modern multiplayer games for high-octane gameplay.
                    <img src=/images/retrobox2.png>`,
        year: "2024",
        month: "June",
        role: "Lead Developer",
        img: "/images/retrobox.png",
        link: "https://www.roblox.com/games/16717248024/RetroBox",
    },
    {
        num: 5,
        tag: "Personal Project",
        title: "Custom Luau Video Codec",
        desc: "Custom video codec that runs in real-time on Roblox client using special encoded format via Java program.",
        longDesc: `Custom video codec that was created for <a href="https://www.roblox.com/games/129279692364812/Nullscape">NULLSCAPE</a> Skybox contest. 
                    This video codec runs in real-time on Roblox using EditableImage for rendering video output through power of software rendering. Video 
                    files are transcoded from .mp4 to special grayscale format and optimal compression algorithm by a Java program. Overal on average codec performs under 2-3 ms (combined with image rendering).
                    <br> Watch the demo: <a href="https://youtu.be/43czX412yEI" target="_blank" rel="noopener noreferrer">YouTube</a>
                    <img src="/gifs/videocodecv2.gif" />
                    `,
        year: "2026",
        month: "January",
        role: "Software Developer",
        img: "/images/videocodec.png",
    },
    {
        num: 6,
        tag: "Personal Project",
        title: "Procedural Cave Generation",
        desc: "Multithreaded, high-performance cave generation done through Roblox terrain.",
        longDesc: `A personal project relating to procuderal terrrain generation topic, but this time involved 
                    creating cave systems, while keeping it performant enough on server end. Using native code 
                    generation and Parallel Luau chunks are generated around players with optimal time of 5-7 ms 
                    with chunk batching on 4-8 threads that are dispatched by scheduller on server.
                    <img src="/gifs/terraingen.gif">`,
        year: "2025",
        month: "July",
        role: "Game Developer",
        link: "https://www.roblox.com/games/128201067634073/Voxel-Game",
        img: "/images/cave.png",
    },
    {
        num: 7,
        tag: "Personal Project",
        title: "Infinite Terrain Generation",
        desc: "Infinitely procedurallly generated terrain similar to Minecraft.",
        longDesc: `Served as a starting point of me trying out features that Roblox Developers tend to avoid. 
                    This is personal project that served as proof of skills as a cappable scripter. World is fully procedurally 
                    generated and supports multiplayer.`,
        year: "2023",
        month: "June",
        role: "Game Developer",
        link: "https://www.roblox.com/games/128201067634073/Voxel-Game",
        img: "/images/terrain_gen1.png",
    },
    {
        num: 8,
        tag: "Personal Project",
        title: "Software raytracer",
        desc: "Software raytracer in Roblox using Monte-Carlo method.",
        longDesc: `While raytracing is generally heavy in terms of compute, you can always rendering it offline. 
                    While Roblox doesn't have a native raytracer, you can always implent your own. This project is a proof 
                    of concept of offline Raytraced rendering in Roblox Studio.
                    <img src="/images/raytracing.png">`,
        year: "2025",
        month: "September",
        role: "Game Developer",
        link: "https://www.roblox.com/games/128201067634073/Voxel-Game",
        img: "/images/raytracing2.png",
    },
    {
        num: 9,
        tag: "Plugin",
        title: "Fusionify",
        desc: "Plugin for converting Roblox Instances into Fusion Code.",
        longDesc: `Fusion is a wonderful UI framework that allows you to create interactive UI really fast, but when you are working
                    with Rojo this can become really cumbersome process. Fusionify is a in-house built tool to speed up the conversion process
                    of Roblox UI to Fusion Code. Inspired by <a href="https://devforum.roblox.com/t/codify-convert-anything-to-luau-typescript-vide-fusion-react-rojo-and-more/473076" target="_blank" rel="noopener noreferrer">Codify Plugin</a>
                    <img src ="/images/fusionify2.png" />
                    <img src ="/images/fusionify1.png" />
                    `,
        year: "2025",
        month: "December",
        role: "Game Developer",
        img: "/images/fusionify1.png",
    },
];

function useReveal(dep: unknown) {
    useEffect(() => {
        const timer = setTimeout(() => {
            const els = document.querySelectorAll<Element>(".reveal");
            const obs = new IntersectionObserver(
                (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
                { threshold: 0.1 }
            );
            els.forEach(el => {
                el.classList.remove("visible");
                obs.observe(el);
            });
        }, 50);

        return () => clearTimeout(timer);
    }, [dep]);
}

export default function ProjectsPage() {
    const [selected, setSelected] = useState<Project | null>(null);
    const [filter, setFilter] = useState<string>("All");

    const tags = ["All", ...Array.from(new Set(projects.map(p => p.tag)))];
    const filtered = filter === "All" ? projects : projects.filter(p => p.tag === filter);

    useReveal(filter);

    return (
        <>
            <NavBar logo="NOPESbucket" links={navLinks} />

            <div className="projects-page-hero">
                <p className="hero-tag">// Work</p>
                <h1 className="projects-page-title">All Projects</h1>
                <p className="hero-sub">A full list of things I've built, shipped, and experimented with.</p>
            </div>

            {/* -- filter bar -- */}
            <div className="projects-filter-wrap">
                {tags.map(t => (
                    <button
                        key={t}
                        className={`projects-filter-btn${filter === t ? " active" : ""}`}
                        onClick={() => setFilter(t)}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <div className="projects-page-grid">
                {filtered.map((p, i) => (
                    <div
                        key={p.num}
                        className="project-card reveal"
                        style={{
                            transitionDelay: `${i * 0.07}s`,
                            backgroundImage: p.img ? `url(${p.img})` : undefined,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            cursor: "pointer",
                        }}
                        onClick={() => setSelected(p)}
                    >
                        {p.img && <div className="card-img-overlay" />}
                        <div className="card-num" style={{ position: "relative", zIndex: 1 }}>{String(p.num).padStart(2, "0")}</div>
                        {p.tag && <div className="card-tag" style={{ position: "relative", zIndex: 1 }}>{p.tag}</div>}
                        <h3 className="card-title" style={{ position: "relative", zIndex: 1 }}>{p.title}</h3>
                        <p className="card-desc" style={{ position: "relative", zIndex: 1 }}>{p.desc}</p>
                        {p.year && <span className="card-year" style={{ position: "relative", zIndex: 1 }}>{p.year}</span>}
                        <span className="card-arrow" style={{ zIndex: 1 }}>-&gt;</span>
                    </div>
                ))}
            </div>

            <ProjectModal project={selected} onClose={() => setSelected(null)} />
        </>
    );
}