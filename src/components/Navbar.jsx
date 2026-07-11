const navLinks = [
  { href: '/#proyectos', label: 'Proyectos' },
  { href: '/#habilidades', label: 'Habilidades' },
  { href: '/#sobre-mi', label: 'Sobre mi' },
  { href: '/#contacto', label: 'Contacto' },
];

function Navbar() {
  return (
    <header className="navbar">
      <nav className="nav-container" aria-label="Navegacion principal">
        <a className="brand" href="/#inicio">
          Diego Mondragon
        </a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
