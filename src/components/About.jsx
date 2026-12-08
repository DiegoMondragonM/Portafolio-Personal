import { portfolioUrl } from '../data/projects.js';
import Icon from './Icon.jsx';

export default function About() {
  return <section id="sobre-mi" className="section">
    <div className="container split-section">
      <h2>Sobre mí</h2>
      <div className="about-content">
        <h3>Ingeniero en Sistemas Computacionales</h3>
        <p>Me formé en el Instituto Tecnológico de Tehuacán. En AT&T México descubrí cuánto puede aportar una herramienta pequeña al trabajo diario de un equipo: una consulta reutilizable, un dashboard o una alerta a tiempo.</p>
        <p>Me interesa desarrollar software backend y full stack, automatizar procesos y seguir aprendiendo sobre infraestructura Linux y cloud. Estoy abierto a oportunidades Junior o Entry Level en CDMX, Estado de México y remoto.</p>
        <address id="contacto" className="contact-list">
          <a href="mailto:momd0308@gmail.com"><Icon name="mail" />momd0308@gmail.com</a>
          <a href="tel:+522381212862">+52 238 121 2862</a>
          <a target="_blank" rel="noreferrer" href="https://github.com/DiegoMondragonM"><Icon name="github" />GitHub</a>
          <a href={portfolioUrl}>Portafolio <Icon name="arrow-up-right" size={15} /></a>
        </address>
      </div>
    </div>
  </section>;
}
