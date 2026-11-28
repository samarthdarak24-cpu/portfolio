import { Eye, FlaskConical, LayoutGrid, Server, Sparkles } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHead from './SectionHead'

const iconMap: Record<string, typeof Server> = {
  server: Server,
  layout: LayoutGrid,
  sparkles: Sparkles,
  eye: Eye,
  flask: FlaskConical,
}

export default function BuildAreas() {
  return (
    <section className="section alt" id="what-i-build">
      <div className="container">
        <SectionHead
          eyebrow="What I build"
          title="From idea to working software"
          lede="Five areas I work across — described as practice, not as commercial services."
        />
        <div className="build-grid">
          {portfolio.buildAreas.map((area, index) => {
            const Icon = iconMap[area.icon] || Server
            return (
              <article
                className="build-card"
                key={area.title}
                data-reveal
                onMouseMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect()
                  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
                  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
                }}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <span className="build-icon"><Icon size={21} /></span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <div className="build-tech">
                  {area.tech.map((tech) => <span className="tag" key={tech}>{tech}</span>)}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
