import { GraduationCap, MapPin, Sparkles, Workflow } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHead from './SectionHead'

export default function About() {
  const facts = [
    { label: 'Studying', value: 'B.Tech Computer Engineering, VIT Pune', icon: GraduationCap },
    { label: 'Performance', value: 'CGPA 8.8/10', icon: Sparkles },
    { label: 'Building', value: 'Backend systems, full-stack apps & applied AI', icon: Workflow },
    { label: 'Based in', value: portfolio.personal.location, icon: MapPin },
  ]

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead eyebrow="Who I am" title="About Me" lede="Engineering student, builder and curious problem-solver." />
        <div className="about-grid">
          <div data-reveal="left">
            <ul className="about-facts">
              {facts.map(({ label, value, icon: Icon }) => (
                <li className="fact-row" key={label}>
                  <span className="fact-icon"><Icon size={18} /></span>
                  <div>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-copy" data-reveal="right">
            <p className="about-quote">{portfolio.personal.tagline}</p>
            <p>{portfolio.personal.intro}</p>
            <p>
              My work spans Java and Spring-based services, React interfaces and computer-vision experiments.
              I am especially interested in where applied AI meets dependable backend engineering — and in
              prototypes that are documented honestly rather than overstated.
            </p>
            <div className="about-meta">
              {portfolio.skillGroups.slice(0, 4).map((group) => (
                <span className="tag" key={group.title}>{group.title}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
