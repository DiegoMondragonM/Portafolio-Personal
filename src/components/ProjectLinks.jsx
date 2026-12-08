import { useId, useRef } from 'react';
import Icon from './Icon.jsx';

export default function ProjectLinks({ project }) {
  const dialog = useRef(null);
  const titleId = useId();
  const { repoLinks, repoUrl, repoNote, demoUrl } = project;
  const links = repoLinks ?? (repoUrl ? [{ label: 'Repositorio', url: repoUrl }] : []);
  const hasDialog = links.length > 0 && (repoLinks || repoNote);
  return <>
    {hasDialog ? <>
      <button type="button" className="repo-trigger" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}><Icon name="github" size={16} />Ver repositorio</button>
      <dialog ref={dialog} className="repo-modal" aria-labelledby={titleId} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="repo-modal-header"><h3 id={titleId}>{project.title}</h3><button className="modal-close" aria-label="Cerrar ventana" onClick={() => dialog.current.close()}><Icon name="x" /></button></div>
        {repoNote && <p className="repo-note">{repoNote}</p>}
        <div className="repo-options">{links.map(({label, url}) => <a key={url} href={url} target="_blank" rel="noreferrer"><strong>{label}</strong><small>{url.replace('https://github.com/', '')}</small></a>)}</div>
      </dialog>
    </> : repoUrl && <a className="text-link" href={repoUrl} target="_blank" rel="noreferrer"><Icon name="github" size={16} />GitHub</a>}
    {demoUrl && <a className="text-link" href={demoUrl} target="_blank" rel="noreferrer">Ver sitio <Icon name="arrow-up-right" size={14} /></a>}
  </>;
}
