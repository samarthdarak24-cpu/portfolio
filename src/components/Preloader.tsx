import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'

interface Props {
  onDone: () => void
}

export default function Preloader({ onDone }: Props) {
  const [count, setCount] = useState(0)
  const [hidden, setHidden] = useState(false)
  const finished = useRef(false)

  useEffect(() => {
    document.body.classList.add('loading')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduce ? 120 : 1150
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        const finish = () => {
          if (finished.current) return
          finished.current = true
          setHidden(true)
          document.body.classList.remove('loading')
          window.setTimeout(onDone, reduce ? 0 : 520)
        }
        if (document.readyState === 'complete') finish()
        else window.addEventListener('load', finish, { once: true })
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove('loading')
    }
  }, [onDone])

  return (
    <div className={`preloader${hidden ? ' is-hidden' : ''}`} aria-hidden={hidden}>
      <div className="preloader-inner">
        <div className="preloader-mark">{portfolio.personal.initials}</div>
        <div className="preloader-count">LOADING {String(count).padStart(3, '0')}</div>
      </div>
    </div>
  )
}
