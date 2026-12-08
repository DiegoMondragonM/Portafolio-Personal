import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects.js';
import ProjectLinks from '../components/ProjectLinks.jsx';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === id);
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const galleryRef = useRef(null);
  const imageRefs = useRef([]);
  const lightbox = useRef(null);

  const images = useMemo(() => project?.images ?? [], [project]);
  const hasImages = images.length > 0;
  const isVideo = (item) => item.type === 'video' || item.src.toLowerCase().endsWith('.mp4');

  useEffect(() => {
    setCurrentImage(0);
    setLightboxImage(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
    galleryRef.current?.scrollTo({ top: 0 });
  }, [id]);

  useEffect(() => {
    if (!lightboxImage) {
      return undefined;
    }

    lightbox.current?.showModal();
  }, [lightboxImage]);

  const handleGalleryScroll = () => {
    const gallery = galleryRef.current;

    if (!gallery || images.length <= 1) {
      return;
    }

    const galleryCenter = gallery.scrollTop + gallery.clientHeight / 2;
    const closestIndex = imageRefs.current.reduce((closest, element, index) => {
      if (!element) {
        return closest;
      }

      const elementCenter = element.offsetTop + element.offsetHeight / 2;
      const currentDistance = Math.abs(elementCenter - galleryCenter);
      const closestElement = imageRefs.current[closest];
      const closestDistance = closestElement
        ? Math.abs(closestElement.offsetTop + closestElement.offsetHeight / 2 - galleryCenter)
        : Number.POSITIVE_INFINITY;

      return currentDistance < closestDistance ? index : closest;
    }, 0);

    setCurrentImage(closestIndex);
  };

  const selectImage = (index) => {
    const gallery = galleryRef.current;
    const image = imageRefs.current[index];

    setCurrentImage(index);

    if (gallery && image) {
      gallery.scrollTo({ top: image.offsetTop, behavior: 'smooth' });
    }
  };

  if (!project) {
    return (
      <section className="project-detail section">
        <div className="container detail-narrow">
          <h1>No encontramos este proyecto</h1>
          <p className="detail-description">
            La ruta no coincide con ningun proyecto disponible en el portafolio.
          </p>
          <Link className="button button-primary" to="/#proyectos">
            Volver a proyectos
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="project-detail section">
      <div className="container detail-layout">
        <button className="back-button" type="button" onClick={() => window.history.state?.idx > 0 ? navigate(-1) : navigate('/#proyectos')}>
          ← Regresar
        </button>

        <div className="detail-header">
          <div className="card-meta"><span>{project.category}</span><span className="status">{project.status}</span></div>
          <h1>{project.title}</h1>
          <p className="detail-description">{project.description}</p>
        </div>

        <div className="detail-tags tags" aria-label={`Stack de ${project.title}`}>
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="case-notes">
          <div><h2>Funcionalidades implementadas</h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
          <div><h2>Mi contribución</h2><p>{project.contribution}</p></div>
          {project.challenge && <div><h2>Reto técnico</h2><p>{project.challenge}</p></div>}
        </div>
        <div className="gallery" aria-label={`Galería de ${project.title}`}>
          <div
            className="gallery-stage"
            ref={galleryRef}
            onScroll={handleGalleryScroll}
            tabIndex={hasImages ? 0 : undefined}
            aria-label="Contenedor con scroll de imagenes del proyecto"
          >
            {hasImages ? (
              images.map((image, index) => (
                <figure
                  className="gallery-slide"
                  key={image.src}
                  ref={(element) => {
                    imageRefs.current[index] = element;
                  }}
                >
                  {isVideo(image) ? (
                    <div className="gallery-image-button">
                      <video className="gallery-image gallery-video" aria-label={image.alt} src={image.src} controls playsInline preload="metadata" />
                      <button
                        className="media-open-button"
                        type="button"
                        onClick={event => { event.currentTarget.parentElement.querySelector('video')?.pause(); setLightboxImage(image); }}
                        aria-label={`Ver en pantalla completa: ${image.alt}`}
                      >
                        Ver video completo
                      </button>
                    </div>
                  ) : (
                    <button
                      className="gallery-image-button"
                      type="button"
                      onClick={() => setLightboxImage(image)}
                      aria-label={`Ver en pantalla completa: ${image.alt}`}
                    >
                      <img className="gallery-image" loading="lazy" src={image.src} alt={image.alt} />
                    </button>
                  )}
                </figure>
              ))
            ) : (
              <div className="gallery-placeholder">
                <span>Sin capturas disponibles</span>
              </div>
            )}
          </div>

          {hasImages && (
            <div className="gallery-thumbnails" aria-label="Miniaturas">
              {images.map((image, index) => (
                <button
                  className={index === currentImage ? 'thumbnail is-active' : 'thumbnail'}
                  type="button"
                  key={image.src}
                  onClick={() => selectImage(index)}
                  aria-label={`Ver imagen ${index + 1}`}
                >
                  {isVideo(image) ? (
                    <span className="thumbnail-video">Video</span>
                  ) : (
                    <img src={image.src} alt={image.alt} />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="project-actions"><ProjectLinks project={project} /></div>
      </div>

      {lightboxImage && (
        <dialog ref={lightbox} className="image-lightbox" aria-label="Vista ampliada" onClose={() => setLightboxImage(null)} onClick={event => { if (event.target === lightbox.current) lightbox.current.close(); }}>
          <div
            className="image-lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="lightbox-close"
              type="button"
              onClick={() => lightbox.current.close()}
              aria-label="Cerrar vista ampliada"
            >
              ×
            </button>
            {isVideo(lightboxImage) ? (
              <video src={lightboxImage.src} aria-label={lightboxImage.alt} controls playsInline autoPlay />
            ) : (
              <img src={lightboxImage.src} alt={lightboxImage.alt} />
            )}
          </div>
        </dialog>
      )}
    </section>
  );
}

export default ProjectDetail;
