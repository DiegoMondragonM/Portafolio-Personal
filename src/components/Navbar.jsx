import { useState } from 'react';
import Icon from './Icon.jsx';

const sections = [['Proyectos', 'proyectos'], ['Experiencia', 'experiencia'], ['Habilidades', 'habilidades'], ['Sobre mí', 'sobre-mi']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar" onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); event.currentTarget.querySelector('button')?.focus(); } }}>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <nav className="nav-container" aria-label="Navegación principal">
        <a className="brand" href="/#inicio" onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true"><Icon name="terminal" size={21} /></span>Diego Mondragón</a>
        <div className={'nav-links' + (open ? ' is-open' : '')} id="main-menu">
          {sections.map(([label, id]) => <a key={id} href={'/#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        </div>
        <div className="nav-tools">
          <a className="nav-contact" href="/#contacto" onClick={() => setOpen(false)}>Contacto <Icon name="arrow-up-right" size={15} /></a>
          <button className="menu-toggle" aria-controls="main-menu" aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}><Icon name={open ? 'x' : 'menu'} /></button>
        </div>
      </nav>
    </header>
  );
}
