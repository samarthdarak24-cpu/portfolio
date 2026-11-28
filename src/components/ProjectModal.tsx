import { useEffect, useRef } from 'react'
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react'
import type { Project } from '../data/portfolio'

interface Props {
  project: Project
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    document.body.classList.add('modal-open')
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('modal-open')
      previous?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={dialogRef}>
        <button className="modal-close" ref={closeRef} type="button" onClick={onClose} aria-label="Close case study">
          <X />
        </button>
        <div className="modal-cover">
          <img src={project.cover} alt={project.coverAlt} />
        </div>
        <div className="modal-content">
          <div className="modal-head">
            <span className="tag">{project.status}</span>
            <span className="tag">{project.year}</span>
            {project.team && <span className="tag">Team project</span>}
          </div>
          <h2 id="modal-title">{project.title}</h2>
          <p className="modal-subtitle">{project.subtitle}</p>

          <div className="modal-section">
            <h4>Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div className="modal-section">
            <h4>Solution</h4>
            <p>{project.solution}</p>
          </div>
          <div className="modal-section">
            <h4>Architecture</h4>
            <p>{project.architecture}</p>
          </div>

          <div className="modal-columns">
            <div className="modal-section">
              <h4>Key features</h4>
              <ul className="modal-features">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
            {project.planned && (
              <div className="modal-section">
                <h4>Planned / not yet implemented</h4>
                <ul className="modal-features planned">
                  {project.planned.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="modal-section">
            <h4>Technologies</h4>
            <div className="project-tags">
              {project.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}
            </div>
          </div>

          <div className="modal-section">
            <h4>Outcome</h4>
            <p>{project.outcome}</p>
          </div>

          {project.note && <p className="modal-note">{project.note}</p>}

          <div className="modal-actions">
            {project.github && (
              <a className="btn btn-primary" href={project.github} target="_blank" rel="noopener">
                <Github /> View on GitHub <ArrowUpRight />
              </a>
            )}
            {project.live && (
              <a className="btn btn-ghost" href={project.live} target="_blank" rel="noopener">
                <ExternalLink /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
