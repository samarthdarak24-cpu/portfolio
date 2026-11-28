import { Heart, Rocket } from 'lucide-react'
import { portfolio, type Leadership as LeadershipItem } from '../data/portfolio'
import SectionHead from './SectionHead'

const iconMap: Record<LeadershipItem['icon'], typeof Rocket> = {
  rocket: Rocket,
  heart: Heart,
}

export default function Leadership() {
  return (
    <section id="leadership" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Experience & involvement"
          title="Leadership on campus"
          lede="Coordinating communities, events and initiatives at VIT Pune."
        />
        <div className="timeline">
          {portfolio.leadership.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <article className="timeline-item" key={item.organisation} data-reveal="left">
                <div className="timeline-head">
                  <span className="timeline-role"><Icon /> {item.role}</span>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <h3>{item.organisation}</h3>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
        <p className="timeline-note" data-reveal>
          Additional context: hackathon wins, research recognition and significant project milestones are listed in
          the Achievements and Projects sections. No formal internship is claimed.
        </p>
      </div>
    </section>
  )
}
