import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState(() => portfolio.stats.map(() => 0))

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setValues(portfolio.stats.map((s) => s.value))
      return
    }

    let started = false
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return
        started = true
        const duration = 1400
        const start = performance.now()
        let raf = 0
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setValues(portfolio.stats.map((s) => Number((s.value * eased).toFixed(s.decimals || 0))))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        observer.disconnect()
        return () => cancelAnimationFrame(raf)
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-band" aria-label="Portfolio at a glance">
      <div className="container">
        <div className="stats-grid" ref={ref}>
          {portfolio.stats.map((stat, index) => (
            <div className="stat" key={stat.label} data-reveal>
              <span className="stat-value">
                {values[index].toFixed(stat.decimals || 0)}
                <span>{stat.suffix}</span>
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
