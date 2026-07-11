import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';

function Projects() {
  const [repoModalProject, setRepoModalProject] = useState(null);

  const closeRepoModal = () => {
    setRepoModalProject(null);
  };

  return (
    <section id="proyectos" className="section section-muted">
      <div className="container">
        <div className="section-heading">
          <h2>Proyectos</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="tags" aria-label={`Stack de ${project.title}`}>
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-actions">
                <Link className="card-link-primary" to={`/projects/${project.id}`}>
                  Ver proyecto
                </Link>
                {project.repoLinks || project.repoNote ? (
                  <button className="repo-trigger" type="button" onClick={() => setRepoModalProject(project)}>
                    Ver repositorio
                  </button>
                ) : (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    Ver repositorio
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {repoModalProject && (
        <div className="modal-backdrop" role="presentation" onClick={closeRepoModal}>
          <div
            className="repo-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="repo-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="repo-modal-header">
              <div>
                <h3 id="repo-modal-title">{repoModalProject.title}</h3>
              </div>
              <button className="modal-close" type="button" onClick={closeRepoModal} aria-label="Cerrar ventana">
                ×
              </button>
            </div>
            {repoModalProject.repoNote && <p className="repo-note">{repoModalProject.repoNote}</p>}
            <div className="repo-options">
              {(repoModalProject.repoLinks ?? [
                {
                  label: 'Repositorio',
                  url: repoModalProject.repoUrl,
                },
              ]).map((repo) => (
                  <a key={repo.url} href={repo.url} target="_blank" rel="noreferrer">
                    <span>{repo.label}</span>
                    <small>{repo.url.replace('https://github.com/', '')}</small>
                  </a>
                ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
