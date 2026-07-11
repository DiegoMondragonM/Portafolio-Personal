function About() {
  return (
    <section id="sobre-mi" className="section section-muted">
      <div className="container about-layout">
        <div className="section-heading">
          <p className="eyebrow">Perfil</p>
          <h2>Sobre mi</h2>
        </div>
        <div id="contacto" className="about-content">
          <p>
            Soy estudiante de Ingenieria en Sistemas Computacionales proximo a egresar. He
            desarrollado proyectos con Node.js, Express, PostgreSQL, MySQL, Nginx, PM2, Docker,
            Flutter y ESP32. Busco residencia profesional o practicas en backend, cloud,
            infraestructura, soporte TI o IoT.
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
