type NavLink = {
    label: string;
    href: string;
};

export default function NavBar({ logo = "NB", links = [] }: { logo?: string; links?: NavLink[] }) {
    return (
        <nav className="nav">
            <a href="/" className="nav-logo">{logo}</a>
            <ul className="nav-links">
                {links.map(({ label, href }) => (
                    <li key={href}><a href={href}>{label}</a></li>
                ))}
            </ul>
        </nav>
    );
}