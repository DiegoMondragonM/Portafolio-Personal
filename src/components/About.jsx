function About() {
  return (
    <section id="sobre-mi" className="section section-muted">
      <div className="container about-layout">
        <div className="section-heading">
          <h2>Sobre mi</h2>
        </div>
        <div id="contacto" className="about-content">
          <p>
            Soy estudiante de Ingenieria en Sistemas Computacionales, proximo a egresar, con
            experiencia practica en el desarrollo de aplicaciones backend, infraestructura Linux y
            soluciones IoT. He desarrollado proyectos utilizando Node.js, Express, PostgreSQL,
            MySQL, Docker, Nginx, PM2, Flutter y ESP32. Me motiva aprender nuevas tecnologias,
            resolver problemas reales y contribuir al desarrollo de soluciones que generen valor.
          </p>
          <div className="about-details" aria-label="Resumen profesional">
            <div>
              <h3>Experiencia</h3>
              <p>
                Auxiliar de Sistemas en Refaccionaria Caballito de la Fuerza, con trabajo en
                redes, racks, servidores, cableado estructurado y soporte tecnico.
              </p>
            </div>
            <div>
              <h3>Educacion</h3>
              <p>
                Ingenieria en Sistemas Computacionales en el Instituto Tecnologico de Tehuacan.
              </p>
            </div>
          </div>
          <div className="contact-list" aria-label="Datos de contacto">
            <a href="mailto:momd0308@gmail.com">momd0308@gmail.com</a>
            <a href="tel:+522381212862">+52 238 121 2862</a>
            <span>Tehuacan, Puebla</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
