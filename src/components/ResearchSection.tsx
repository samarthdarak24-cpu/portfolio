import { ArrowUpRight, FileText, Github } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHead from './SectionHead'

export default function ResearchSection() {
  return (
    <section id="research" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Research & publications"
          title="Research with a practical edge"
          lede="Work that starts from a real problem and ends with a documented, testable approach."
        />
        <div className="research-grid">
          {portfolio.research.map((item, index) => (
            <article className={`research-card${index === 0 ? ' featured' : ''}`} key={item.title} data-reveal>
              <div className="research-meta">
                <span className="tag">{item.type}</span>
                <span className="tag">{item.status}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <ul className="research-list">
                {item.approach.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <div className="modal-section">
                <h4>Contribution</h4>
                <p>{item.contribution}</p>
              </div>
              <div className="modal-section">
                <h4>Recognition</h4>
                <p>{item.recognition}</p>
              </div>
              {item.note && <p className="research-note">{item.note}</p>}
              {item.link && (
                <div className="modal-actions">
                  <a className="project-link" href={item.link} target="_blank" rel="noopener">
                    <Github /> View repository <ArrowUpRight />
                  </a>
                  <span className="project-link muted"><FileText size={15} /> Paper PDF pending</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
