import { profile } from "../data";

// Barra fixa no topo: nome, links de navegação e botão de tema.
export default function Header({ theme, onToggleTheme }) {
  const links = [
    ["Projetos", "#projetos"],
    ["Sobre", "#sobre"],
    ["Contato", "#contato"],
  ];
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="logo">{profile.name}</a>
        <nav className="nav">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <button
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label="Alternar tema"
          >
            {theme === "light" ? "Escuro" : "Claro"}
          </button>
        </nav>
      </div>
    </header>
  );
}
