function Hero() {
  return (
    <section id="inicio" className="hero section">
      <div className="container hero-content">
        <p className="eyebrow">Portafolio personal</p>
        <h1>Diego Mondragon Montes</h1>
        <h2>Estudiante de Ingenieria en Sistemas Computacionales | Backend · Cloud · IoT</h2>
        <p className="hero-description">
          Proximo a egresar, con experiencia practica en desarrollo backend, APIs REST,
          infraestructura Linux, bases de datos, aplicaciones moviles e IoT.
        </p>
        <div className="hero-actions" aria-label="Enlaces principales">
          <a
            className="button button-primary"
            href="https://github.com/DiegoMondragonM"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="button button-secondary"
            href="/CV_Diego_Mondragon_Montes.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Ver CV
          </a>
          <a className="button button-secondary" href="#contacto">
            Contacto
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
