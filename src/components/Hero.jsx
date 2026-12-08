import Icon from './Icon.jsx';

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-name">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="location"><Icon name="map-pin" size={15} />Tlalnepantla, Estado de México</p>
          <h1 id="hero-name">Diego<br />Mondragón Montes<span className="title-dot">.</span></h1>
          <h2>Desarrollador de Software <span className="role-divider">|</span> <span>Backend · Full Stack · Automatización</span></h2>
          <p className="hero-description">Soy egresado de Ingeniería en Sistemas Computacionales, con experiencia práctica en desarrollo Backend, aplicaciones Full Stack y automatización de procesos. He trabajado con JavaScript, React, Node.js, Python, PostgreSQL, Linux y herramientas cloud. Me apasiona construir soluciones tecnológicas, aprender nuevas herramientas y resolver problemas reales.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">Ver proyectos <Icon name="arrow-down" size={16} /></a>
            <a className="button button-secondary" href="/CV_Diego_Mondragon_Montes.pdf" target="_blank" rel="noreferrer"><Icon name="file-text" size={16} />Ver CV actualizado</a>
            <a className="text-link" href="#contacto">Contactarme <Icon name="arrow-up-right" size={15} /></a>
          </div>
        </div>
        <figure className="hero-art">
          <img src="/server-layers.webp" width="600" height="600" alt="" />
          <figcaption><Icon name="terminal" size={16} /> Node.js <i> / </i> PostgreSQL <i> / </i> Linux</figcaption>
        </figure>
      </div>
    </section>
  );
}
