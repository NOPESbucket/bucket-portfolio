"use client";

import { useEffect } from "react";
import NavBar from "@/components/NavBar"
import Button from "@/components/Button"
import ProjectCard from "@/components/ProjectCard"
import SkillPill from "@/components/SkillPill"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "/projects" },
];

const projects = [
    { tag: "Comissioned System", title: "HydroEngine", desc: "Fully procedural, high performance ocean rendering system with buoyancy physics and support for multiplayer.", img: "/images/ocean.png" },
    { tag: "Comissioned System", title: "Precise surface mesh cutter", desc: "Commissioned system with aim to perform surface cuts on mesh in real-time using EditableMesh.", img: "/images/mesh_cutting.png" },
    { tag: "Plugin", title: "Luma Light", desc: "Free plugin for rendering fake volumetric fog and lights in Roblox.", img: "/images/volumetrics.png" },
    { tag: "Roblox Game", title: "RetroBox", desc: "An actively developed personal project where the main goal is to replicate the old era of 2010-2012 Roblox.", img: "/images/retrobox.png" },
    { tag: "Personal Project", title: "Custom Luau Video Codec", desc: "Custom video codec that runs in real-time on Roblox client using special encoded format via Java program.", img: "/images/videocodec.png" },
    { tag: "Personal Project", title: "Procedural Cave Generation", desc: "Multithreaded, high-performance cave generation done through Roblox terrain.", img: "/images/cave.png" },
];

const skills = ["Luau", "Front-End", "Back-End", "Roblox Engine", "UI", "Physics", "Java", "GDScript"];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Portfolio() {
    useReveal();
    return (
        <>
            <NavBar logo="NOPESbucket" links={navLinks} />
            <section className="hero">
                <p className="hero-tag">// Game Developer - Programmer - Scripter</p>
                <h1 className="hero-title">
                    Creating art with <em>software.</em>
                </h1>
                <p className="hero-sub">
                    I build games and software with love because I truly care about the art I create in the process.
                </p>
                <div className="hero-cta">
                    <Button href="/projects">View Work</Button>
                    <Button variant="outline" href="#contact">Contact me</Button>
                </div>
            </section>

            <div className="divider" />

            {/* -- About -- */}
            <div className="section" id="about">
                <p className="section-label reveal">// About</p>
                <h2 className="section-title reveal">A little about me</h2>
                <p className="reveal" style={{ color: "var(--muted)", lineHeight: 1.8, maxWidth: "56ch", fontSize: "1rem" }}>
                    I'm a <b>Roblox</b> full-stack developer who is really passionate about his work. My main specialty is programming.
                    I have used Luau and the Roblox Engine for 3.5 years. I developed a lot of systems using Roblox, so I'm quite familiar
                    with the engine and its OpenCloud counterpart as well. I also develop outside of Roblox, including web development,
                    Java development, and creating games (2D & 3D) using the Godot Engine.
                    I can work using Roblox Studio alone, as well as through Rojo/Argon & Git.
                </p>
                <div className="skills-wrap">
                    {skills.map(s => <SkillPill key={s}>{s}</SkillPill>)}
                </div>
            </div>

            <div className="divider" />

            {/* -- Projects -- */}
            <div className="section">
                <p className="section-label reveal">// Selected Work</p>
                <h2 className="section-title reveal">Projects and Collaborations</h2>
                <p className="reveal" style={{ color: "var(--muted)", lineHeight: 1.8, maxWidth: "56ch", fontSize: "1rem" }}>
                    Presented projects that I created on my own or contributed to with other people that I'm genuinely proud of.
                </p>
            </div>

            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2.5rem 6rem" }}>
                <div className="cards-grid">
                    {projects.map((p, i) => (
                        <ProjectCard key={i} num={i + 1} {...p} index={i} arrowSide="right" />
                    ))}
                </div>
            </div>

            <div className="divider" />

            {/* -- Contact -- */}
            <div className="section" id="contact">
                <div className="contact-block reveal">
                    <p className="section-label">// Contact</p>
                    <h2 className="section-title" style={{ marginBottom: "1rem" }}>Let's build something.</h2>
                    <p style={{ color: "var(--muted)", marginBottom: "0.5rem" }}>Have an intersting project in mind?</p>
                    <p style={{ color: "var(--muted)", marginBottom: "0.25rem" }}>Time zone: GMT+2</p>
                    <a href="mailto:nopesbucketdev@gmail.com" className="contact-email">
                        nopesbucketdev@gmail.com
                    </a>
                    <br />
                    <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1rem" }}>
                        <Button href="https://www.roblox.com/users/530285394/profile" variant="outline">Roblox ^</Button>
                        <Button href="https://devforum.roblox.com/u/nopesbucket/activity" variant="outline">DevForum ^</Button>
                    </div>
                </div>
            </div>
        </>
    )
}