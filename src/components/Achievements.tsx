import { Award, BadgeCheck, Medal, Trophy } from 'lucide-react'
import { portfolio, type Achievement } from '../data/portfolio'
import SectionHead from './SectionHead'

const iconMap: Record<Achievement['icon'], typeof Trophy> = {
  trophy: Trophy,
  award: Award,
  medal: Medal,
  badge: BadgeCheck,
}

export default function Achievements() {
  return (
    <section id="achievements" className="section alt">
      <div className="container">
        <SectionHead
          eyebrow="Recognition"
          title="Achievements"
          lede="Hackathon wins, research recognition and best-paper honours — verified from the supplied resume."
        />
        <div className="achievements-grid">
          {portfolio.achievements.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <article className="achievement-card" key={item.title} data-reveal style={{ transitionDelay: `${index * 70}ms` }}>
                <span className="achievement-icon"><Icon size={21} /></span>
                <span className="achievement-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p className="achievement-org">{item.organisation}</p>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
