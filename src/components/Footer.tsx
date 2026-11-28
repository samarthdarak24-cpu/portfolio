import { Github, Linkedin, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand" href="#home" aria-label="Back to top">
          <span className="brand-mark">{portfolio.personal.initials}</span>
          <span className="brand-copy">
            {portfolio.personal.name}
            <small>Software Engineer</small>
          </span>
        </a>
        <p>© {new Date().getFullYear()} {portfolio.personal.name} · Built with care in Pune.</p>
        <div className="footer-socials hero-socials">
          <a href={portfolio.links.github} target="_blank" rel="noopener" aria-label="GitHub"><Github /></a>
          <a href={portfolio.links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Linkedin /></a>
          <a href={`mailto:${portfolio.links.email}`} aria-label="Email"><Mail /></a>
        </div>
      </div>
    </footer>
  )
}
