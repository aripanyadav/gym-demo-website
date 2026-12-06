import { useEffect, useState } from 'react'
import Icon from './Icon'
import './Preloader.css'

export default function Preloader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setDone(true), reduceMotion ? 150 : 850)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className={`preloader${done ? ' is-done' : ''}`} aria-hidden="true">
      <div className="preloader__inner">
        <span className="preloader__mark">
          <Icon name="zap" size={26} />
        </span>
        <p className="preloader__brand">
          FORGEHAUS <span>FITNESS</span>
        </p>
        <span className="preloader__bar">
          <span />
        </span>
      </div>
    </div>
  )
}
