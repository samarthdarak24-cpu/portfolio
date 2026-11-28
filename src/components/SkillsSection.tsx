import { BookOpen, BrainCircuit, Code2, Database, LayoutGrid, Server, Wrench } from 'lucide-react'
import { portfolio, type SkillGroup } from '../data/portfolio'
import SectionHead from './SectionHead'

const iconMap: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  server: Server,
  layout: LayoutGrid,
  database: Database,
  ai: BrainCircuit,
  book: BookOpen,
  tools: Wrench,
}

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Toolkit"
          title="Technical Skills"
          lede="Grouped by how I use them. No invented proficiency scores — just honest categories."
        />
        <div className="skills-legend" data-reveal>
          <span className="legend-item"><i className="legend-dot" /> Core</span>
          <span className="legend-item"><i className="legend-dot practical" /> Practical project experience</span>
          <span className="legend-item"><i className="legend-dot developing" /> Currently developing</span>
        </div>
        <div className="skills-grid">
          {portfolio.skillGroups.map((group) => {
            const Icon = iconMap[group.icon]
            return (
              <article className="skill-group" key={group.title} data-reveal>
                <div className="skill-head">
                  <span className="skill-icon"><Icon size={18} /></span>
                  <h3>{group.title}</h3>
                </div>
                <p>{group.description}</p>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-chip" data-level={skill.level} key={skill.name}>
                      {skill.name}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
