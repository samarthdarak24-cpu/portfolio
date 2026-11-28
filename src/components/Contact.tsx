import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHead from './SectionHead'

interface Props {
  showToast: (message: string) => void
}

interface Fields {
  name: string
  email: string
  subject: string
  message: string
}

const empty: Fields = { name: '', email: '', subject: '', message: '' }

export default function Contact({ showToast }: Props) {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})

  const validate = () => {
    const next: Partial<Record<keyof Fields, string>> = {}
    if (!fields.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = 'Enter a valid email address.'
    if (!fields.message.trim()) next.message = 'Please write a short message.'
    return next
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) {
      showToast('Please complete the highlighted fields')
      return
    }
    const subject = fields.subject.trim() || `Portfolio enquiry from ${fields.name.trim()}`
    const body = [
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      '',
      fields.message.trim(),
    ].join('\n')
    window.location.href = `mailto:${portfolio.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    showToast('Opening your email app with the message')
  }

  const rows = [
    { label: 'Email', value: portfolio.contact.email, href: `mailto:${portfolio.contact.email}`, icon: Mail },
    { label: 'LinkedIn', value: 'Connect on LinkedIn', href: portfolio.links.linkedin, icon: Linkedin },
    { label: 'GitHub', value: 'github.com/samarthdarak24-cpu', href: portfolio.links.github, icon: Github },
    { label: 'Location', value: portfolio.personal.location, href: portfolio.links.maps, icon: MapPin },
  ]

  if (portfolio.contact.showPhone) {
    rows.push({
      label: 'Phone',
      value: portfolio.contact.phone,
      href: `tel:${portfolio.contact.phone.replace(/\s/g, '')}`,
      icon: Phone,
    })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead eyebrow="Get in touch" title="Let's work together" lede={portfolio.contact.message} />
        <div className="contact-grid">
          <div data-reveal="left">
            <ul className="contact-list">
              {rows.map((row) => {
                const Icon = row.icon
                return (
                  <li key={row.label}>
                    <a className="contact-row" href={row.href} target={row.href.startsWith('http') ? '_blank' : undefined} rel="noopener">
                      <span className="contact-icon"><Icon size={19} /></span>
                      <span>
                        <small>{row.label}</small>
                        <strong>{row.value}</strong>
                      </span>
                      <span className="arrow"><ArrowUpRight /></span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <form className="contact-form" onSubmit={submit} noValidate data-reveal="right">
            <h3>Send a message</h3>
            <p>This opens your email app with everything filled in — no backend, no fake submission.</p>
            <div className="form-row">
              <div className={`field${errors.name ? ' is-error' : ''}`}>
                <input
                  id="fieldName"
                  placeholder=" "
                  value={fields.name}
                  onChange={(e) => setFields({ ...fields, name: e.target.value })}
                  aria-invalid={!!errors.name}
                />
                <label htmlFor="fieldName">Your name</label>
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className={`field${errors.email ? ' is-error' : ''}`}>
                <input
                  id="fieldEmail"
                  type="email"
                  placeholder=" "
                  value={fields.email}
                  onChange={(e) => setFields({ ...fields, email: e.target.value })}
                  aria-invalid={!!errors.email}
                />
                <label htmlFor="fieldEmail">Your email</label>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>
            <div className="field">
              <input
                id="fieldSubject"
                placeholder=" "
                value={fields.subject}
                onChange={(e) => setFields({ ...fields, subject: e.target.value })}
              />
              <label htmlFor="fieldSubject">Subject (optional)</label>
            </div>
            <div className={`field${errors.message ? ' is-error' : ''}`}>
              <textarea
                id="fieldMessage"
                placeholder=" "
                value={fields.message}
                onChange={(e) => setFields({ ...fields, message: e.target.value })}
                aria-invalid={!!errors.message}
              />
              <label htmlFor="fieldMessage">Your message</label>
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>
            <button className="btn btn-primary" type="submit">
              Send Message <Send />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
