const experience = [
  {
    company: 'AT&T México', role: 'Practicante · Network Technology / Core Mobility', period: 'Ago 2026 – Dic 2026',
    work: [
      'Automaticé consultas con Python y Netmiko. Reuní el procesamiento de respuestas en una librería reutilizable y conecté los resultados a un dashboard operativo.',
      'Integré Linux y MySQL para monitorear certificados TLS y anticipar vencimientos. Apoyé el diagnóstico de conectividad y el seguimiento de incidentes.',
    ], stack: ['Python', 'Netmiko', 'MySQL', 'Linux'],
  },
  {
    company: 'Refaccionaria Caballito de la Fuerza', role: 'Auxiliar de Sistemas', period: 'Jun 2024 – Dic 2024',
    work: [
      'Instalé y organicé el rack de comunicaciones, implementé cableado estructurado para aproximadamente 24 equipos y configuré el switch de la red LAN.',
      'Di mantenimiento a equipos y atendí incidencias de hardware, software y conectividad.',
    ], stack: ['LAN', 'Cableado estructurado', 'Soporte técnico'],
  },
];

export default function Experience() {
  return <section id="experiencia" className="section">
    <div className="container split-section">
      <h2>Experiencia</h2>
      <div className="timeline">{experience.map(job => <article key={job.company}>
        <p className="mono">{job.period}</p><h3>{job.company}</h3><strong>{job.role}</strong>
        {job.work.map(line => <p key={line}>{line}</p>)}
        <div className="tags">{job.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      </article>)}</div>
    </div>
  </section>;
}
