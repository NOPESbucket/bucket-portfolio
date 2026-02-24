import { ReactNode } from "react";

export default function SkillPill({ children }: { children: ReactNode }) {
    return <span className="skill-pill">{children}</span>;
}