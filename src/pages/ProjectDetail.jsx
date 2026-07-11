import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects.js';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === id);
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const galleryRef = useRef(null);
  const imageRefs = useRef([]);

  const images = useMemo(() => project?.images ?? [], [project]);
  const hasImages = images.length > 0;
  const isVideo = (item) => item.type === 'video' || item.src.toLowerCase().endsWith('.mp4');

  useEffect(() => {
    setCurrentImage(0);
    galleryRef.current?.scrollTo({ top: 0 });
  }, [id]);

  useEffect(() => {
    if (!lightboxImage) {
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setLightboxImage(null);
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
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
        <button className="back-button" type="button" onClick={() => navigate(-1)}>
          ← Regresar
        </button>

        <div className="detail-header">
          <h1>{project.title}</h1>
          <p className="detail-description">{project.fullDescription}</p>
        </div>

        <div className="detail-tags tags" aria-label={`Stack de ${project.title}`}>
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="gallery" aria-label={`Galeria de ${project.title}`}>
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
                      <video className="gallery-image gallery-video" src={image.src} controls preload="metadata">
                        <track kind="captions" />
                      </video>
                      <button
                        className="media-open-button"
                        type="button"
                        onClick={() => setLightboxImage(image)}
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
                      <img className="gallery-image" src={image.src} alt={image.alt} />
                    </button>
                  )}
                </figure>
              ))
            ) : (
              <div className="gallery-placeholder">
                <span>Sin imagenes disponibles</span>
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

        <a className="button button-secondary detail-repo" href={project.repoUrl} target="_blank" rel="noreferrer">
          Ver repositorio
        </a>
      </div>

      {lightboxImage && (
        <div className="image-lightbox" role="presentation" onClick={() => setLightboxImage(null)}>
          <div
            className="image-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Vista ampliada de captura de pantalla"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="lightbox-close"
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Cerrar vista ampliada"
            >
              ×
            </button>
            {isVideo(lightboxImage) ? (
              <video src={lightboxImage.src} controls autoPlay>
                <track kind="captions" />
              </video>
            ) : (
              <img src={lightboxImage.src} alt={lightboxImage.alt} />
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectDetail;
