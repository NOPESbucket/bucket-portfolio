import { ReactNode } from "react";

type ButtonProps = {
    children: ReactNode;
    variant?: string;
    href?: string;
    onClick?: () => void;
};

export default function Button({ children, variant = "primary", href, onClick }: ButtonProps) {
    const cls = `btn btn-${variant}`;
    if (href) return <a href={href} className={cls}>{children}</a>;
    return <button className={cls} onClick={onClick}>{children}</button>;
}