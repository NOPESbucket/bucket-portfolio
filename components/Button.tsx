export default function Button({ children, variant = "primary", href, onClick }) {
    const cls = `btn btn-${variant}`;
    if (href) return <a href={href} className={cls}>{children}</a>;
    return <button className={cls} onClick={onClick}>{children}</button>;
}