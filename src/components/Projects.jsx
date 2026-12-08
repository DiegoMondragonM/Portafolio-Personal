import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, projects } from '../data/projects.js';
import Icon from './Icon.jsx';
import ProjectLinks from './ProjectLinks.jsx';

function ProjectCard({ project }) {
  const { id, title, description, status, category, stack, images, cover } = project;
  const preview = cover ?? images[0];
  const path = '/projects/' + id;
  return <article className="project-card">
    {preview && <Link className="project-preview" to={path} aria-label={'Ver proyecto ' + title}>
      <img loading="lazy" decoding="async" src={'/previews/' + id + '.webp'} alt={preview.alt} />
    </Link>}
    <div className="card-content">
      <div className="card-meta"><span>{category}</span><span className={'status' + (status === 'Terminado' ? ' complete' : '')}>{status}</span></div>
      <h3><Link to={path}>{title}</Link></h3><p>{description}</p>
      <div className="tags">{stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <details className="card-details"><summary>Contribución técnica</summary><p>{project.contribution}</p>
        <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        {project.challenge && <p>{project.challenge}</p>}
      </details>
      <div className="project-actions"><Link className="card-link-primary" to={path}>Ver proyecto <Icon name="arrow-up-right" size={14} /></Link><ProjectLinks project={project} /></div>
    </div>
  </article>;
}

export default function Projects() {
  const [category, setCategory] = useState('Todos');
  const visible = category === 'Todos' ? projects : projects.filter(project => project.category === category);
  return <section id="proyectos" className="section project-section">
    <div className="container">
      <div className="section-bar"><h2>Proyectos</h2><span className="project-count" aria-live="polite">{visible.length} proyectos</span></div>
      <div className="category-filter" role="group" aria-label="Filtrar proyectos por categoría">
        {['Todos', ...categories].map(name => <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>)}
      </div>
      <div className="projects-grid">{visible.map(project => <ProjectCard key={project.id} project={project} />)}</div>
    </div>
  </section>;
}
