import { skills } from '../data/projects.js';

function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Stack tecnico</p>
          <h2>Habilidades</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <article className="skill-card" key={skillGroup.category}>
              <h3>{skillGroup.category}</h3>
              <ul>
                {skillGroup.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
