import { portfolio } from '../data/portfolio'
import SectionHead from './SectionHead'

export default function Education() {
  return (
    <section id="education" className="section alt">
      <div className="container">
        <SectionHead
          eyebrow="Education"
          title="Academic foundation"
          lede="Computer Engineering at VIT Pune, with a strong school background in Maharashtra."
        />
        <div className="education-grid">
          {portfolio.education.map((item, index) => (
            <article
              className={`education-card${item.kind === 'university' ? ' primary' : ''}`}
              key={item.school}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span className="edu-period">{item.period}</span>
              <h3>{item.school}</h3>
              <p className="edu-degree">{item.degree}</p>
              <span className="edu-score">{item.score}</span>
              <p className="edu-location">{item.location}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
