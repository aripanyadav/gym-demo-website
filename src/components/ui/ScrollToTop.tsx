import { useEffect, useState } from 'react'
import Icon from './Icon'
import './ScrollToTop.css'

const RADIUS = 21
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const value = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0
      setProgress(value)
      setVisible(window.scrollY > 560)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const handleClick = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={`to-top${visible ? ' is-visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll back to top"
    >
      <svg className="to-top__ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="to-top__track" cx="24" cy="24" r={RADIUS} />
        <circle
          className="to-top__bar"
          cx="24"
          cy="24"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <Icon name="arrowUp" size={18} />
    </button>
  )
}
