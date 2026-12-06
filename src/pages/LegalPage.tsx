import { useEffect } from 'react'
import DemoBanner from '../components/ui/DemoBanner'
import Footer from '../components/layout/Footer'
import ScrollToTop from '../components/ui/ScrollToTop'
import { handleNavClick, withBase } from '../router'
import './LegalPage.css'

type Props = {
  title: string
  eyebrow: string
  intro: string
  children: React.ReactNode
}

export default function LegalPage({ title, eyebrow, intro, children }: Props) {
  useEffect(() => {
    const previous = document.title
    document.title = `${title} — Demo website`
    return () => {
      document.title = previous
    }
  }, [title])

  return (
    <>
      <DemoBanner />
      <main className="page legal" id="main">
        <div className="container legal__inner">
          <a className="legal__back" href={withBase('/')} onClick={handleNavClick('/')}>
            ← Back to home
          </a>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="legal__title">{title}</h1>
          <p className="legal__intro">{intro}</p>
          <div className="legal__body">{children}</div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
