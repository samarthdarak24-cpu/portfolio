import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Github } from 'lucide-react'
import { portfolio, type Project, type ProjectCategory } from '../data/portfolio'
import SectionHead from './SectionHead'
import ProjectModal from './ProjectModal'

const categories: Array<'All' | ProjectCategory> = [
  'All',
  'Full Stack',
  'Backend',
  'AI & Machine Learning',
  'Computer Vision',
  'Research',
  'Hackathons',
]

export default function ProjectsSection() {
  const [active, setActive] = useState<'All' | ProjectCategory>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const counts = useMemo(() => {
    const result: Record<string, number> = { All: portfolio.projects.length }
    categories.filter((cat): cat is ProjectCategory => cat !== 'All').forEach((cat) => {
      result[cat] = portfolio.projects.filter((project) => project.categories.includes(cat)).length
    })
    return result
  }, [])

  const visible = portfolio.projects.filter(
    (project) => active === 'All' || project.categories.includes(active),
  )

  const moveIndicator = () => {
    const button = buttonRefs.current[active]
    const indicator = indicatorRef.current
    if (!button || !indicator || !barRef.current) return
    indicator.style.left = `${button.offsetLeft}px`
    indicator.style.top = `${button.offsetTop}px`
    indicator.style.width = `${button.offsetWidth}px`
    indicator.style.height = `${button.offsetHeight}px`
  }

  useLayoutEffect(() => {
    moveIndicator()
    window.addEventListener('resize', moveIndicator)
    if (document.fonts?.ready) document.fonts.ready.then(moveIndicator)
    return () => window.removeEventListener('resize', moveIndicator)
  }, [active])

  return (
    <section id="projects" className="section alt">
      <div className="container">
        <SectionHead
          eyebrow="Selected work"
          title="Projects"
          lede="A focused set of products, prototypes and research builds. Status is shown on every card."
        />

        <div className="filters" role="group" aria-label="Filter projects" ref={barRef}>
          <span className="filter-indicator" ref={indicatorRef} aria-hidden="true" />
          {categories.map((category) => {
            const count = counts[category] || 0
            if (!count) return null
            return (
              <button
                key={category}
                ref={(node) => { buttonRefs.current[category] = node }}
                type="button"
                className={`filter-btn${active === category ? ' active' : ''}`}
                onClick={() => setActive(category)}
                aria-pressed={active === category}
              >
                {category}<sup>{count}</sup>
              </button>
            )
          })}
        </div>

        <div className="projects-grid">
          {visible.map((project) => (
            <article
              className={`project-card${project.featured ? ' featured' : ''}`}
              key={project.id}
              data-reveal
            >
              <div className="project-cover">
                <img src={project.cover} alt={project.coverAlt} loading="lazy" />
                <span className="project-status" data-status={project.status}>
                  <i aria-hidden="true" />{project.status}
                </span>
              </div>
              <div className="project-body">
                <span className="project-kicker">
                  {project.categories[0]} · {project.year}{project.team ? ' · Team' : ''}
                </span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-summary">{project.summary}</p>
                <div className="project-tags">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span className="tag" key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <button className="project-link" type="button" onClick={() => setSelected(project)}>
                    <BookOpen /> Case study
                  </button>
                  {project.github && (
                    <a className="project-link" href={project.github} target="_blank" rel="noopener">
                      <Github /> GitHub <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
