import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { portfolio } from '../data/portfolio'

export default function Hero() {
  const { personal, links } = portfolio
  const [roleIndex, setRoleIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(personal.roles[0])
      return
    }
    const word = personal.roles[roleIndex]
    const done = typed === word
    let delay = deleting ? 42 : 88
    if (done && !deleting) delay = 1500
    const timer = window.setTimeout(() => {
      if (done && !deleting) {
        setDeleting(true)
      } else if (deleting && typed === '') {
        setDeleting(false)
        setRoleIndex((i) => (i + 1) % personal.roles.length)
      } else {
        setTyped(deleting ? word.slice(0, typed.length - 1) : word.slice(0, typed.length + 1))
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [typed, deleting, roleIndex, personal.roles])

  const codeLines: ReactNode[] = [
    <><span className="code-keyword">@RestController</span></>,
    <><span className="code-keyword">public class</span> <span className="code-type">EngineerService</span> {'{'}</>,
    <>&nbsp;&nbsp;<span className="code-keyword">private final</span> <span className="code-type">SkillSet</span> skills;</>,
    <>&nbsp;&nbsp;<span className="code-comment">// backend · full-stack · applied AI</span></>,
    <>&nbsp;&nbsp;<span className="code-keyword">public</span> <span className="code-type">Impact</span> <span className="code-fn">build</span>(Problem p) {'{'}</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">return</span> skills.<span className="code-fn">solve</span>(p)</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="code-fn">with</span>(<span className="code-string">"craft"</span>);</>,
    <>&nbsp;&nbsp;{'}'}</>,
    <>{'}'}</>,
  ]

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          {personal.availability && (
            <span className="hero-badge hero-anim" style={{ '--delay': '.05s' } as CSSProperties}>
              <span className="status-dot" />
              {personal.availability}
            </span>
          )}

          <h1 className="hero-name hero-anim" style={{ '--delay': '.12s' } as CSSProperties}>
            {personal.name.split(' ')[0]} <span className="accent">{personal.name.split(' ')[1]}</span>
          </h1>

          <div className="hero-roles hero-anim" style={{ '--delay': '.2s' } as CSSProperties} aria-label={personal.roles.join(', ')}>
            <span>{typed}</span>
            <span className="caret" aria-hidden="true" />
          </div>

          <p className="hero-tagline hero-anim" style={{ '--delay': '.28s' } as CSSProperties}>
            {personal.tagline}
          </p>
          <p className="hero-intro hero-anim" style={{ '--delay': '.34s' } as CSSProperties}>
            {personal.intro}
          </p>

          <div className="hero-actions hero-anim" style={{ '--delay': '.42s' } as CSSProperties}>
            <a className="btn btn-primary" href="#projects">
              Explore My Work <ArrowDownRight />
            </a>
            <a className="btn btn-ghost" href={personal.resume} download>
              <Download /> Download Resume
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact Me <ArrowUpRight />
            </a>
          </div>

          <div className="hero-socials hero-anim" style={{ '--delay': '.5s' } as CSSProperties}>
            <a href={links.github} target="_blank" rel="noopener" aria-label="GitHub"><Github /></a>
            <a href={links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Linkedin /></a>
            <a href={`mailto:${links.email}`} aria-label="Email"><Mail /></a>
            <a className="hero-location" href={links.maps} target="_blank" rel="noopener">
              <MapPin /> {personal.location}
            </a>
          </div>
        </div>

        <div className="hero-visual hero-anim" style={{ '--delay': '.32s' } as CSSProperties}>
          <div className="hero-visual-glow" aria-hidden="true" />
          <div className="code-window" aria-label="Illustrative code editor visual">
            <div className="code-topbar">
              <div className="code-dots" aria-hidden="true"><i /><i /><i /></div>
              <span className="code-tab active">EngineerService.java</span>
              <span className="code-tab">— VIT Pune</span>
            </div>
            <div className="code-body" aria-hidden="true">
              {codeLines.map((line, index) => (
                <div className="code-line" key={index}>
                  <span className="code-num">{index + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
          <picture>
            <source srcSet="/assets/profile/sam123.jpeg" type="image/jpeg" />
            <img
              src="/assets/profile/samarth-avatar.svg"
              alt={`${personal.name} — SD monogram`}
              className="hero-monogram"
              aria-label={`${personal.name}'s avatar`}
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
