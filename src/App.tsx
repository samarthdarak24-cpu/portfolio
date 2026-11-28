import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import BuildAreas from './components/BuildAreas'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ResearchSection from './components/ResearchSection'
import Achievements from './components/Achievements'
import Leadership from './components/Leadership'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Cursor from './components/Cursor'
import Toast from './components/Toast'

export default function App() {
  const [ready, setReady] = useState(false)
  const [toast, setToast] = useState('')
  const [activeId, setActiveId] = useState('home')
  const toastTimer = useRef<number | undefined>(undefined)

  const handleReady = useCallback(() => setReady(true), [])

  const showToast = useCallback((message: string) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 3200)
  }, [])

  useEffect(() => {
    if (!ready) return
    document.body.classList.add('is-ready')

    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' },
    )
    elements.forEach((element) => revealObserver.observe(element))

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll<HTMLElement>('section[id]').forEach((section) => spy.observe(section))

    return () => {
      revealObserver.disconnect()
      spy.disconnect()
      window.clearTimeout(toastTimer.current)
    }
  }, [ready])

  return (
    <>
      {!ready && <Preloader onDone={handleReady} />}
      <Cursor />
      <Header activeId={activeId} />
      <main>
        <Hero />
        <Stats />
        <About />
        <BuildAreas />
        <SkillsSection />
        <ProjectsSection />
        <ResearchSection />
        <Achievements />
        <Leadership />
        <Education />
        <Contact showToast={showToast} />
      </main>
      <Footer />
      <BackToTop />
      <Toast message={toast} />
    </>
  )
}
