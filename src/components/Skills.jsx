import { skills } from '../data/projects.js';
import Icon from './Icon.jsx';

const icons = ['server', 'layout-dashboard', 'database', 'terminal', 'workflow', 'git-branch', 'smartphone', 'braces'];
export default function Skills() {
  return <section id="habilidades" className="section section-muted">
    <div className="container">
      <h2>Habilidades técnicas</h2>
      <div className="skills-grid">{skills.map((group, index) => <article className="skill-card" key={group.category}>
        <Icon name={icons[index]} size={22} /><h3>{group.category}</h3>
        <p>{group.items.join(' · ')}</p>
      </article>)}</div>
    </div>
  </section>;
}
