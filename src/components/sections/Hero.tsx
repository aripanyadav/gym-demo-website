import Icon from '../ui/Icon'
import { heroStats } from '../../data/content'
import { asset } from '../../router'
import './Hero.css'

type Props = {
  onJoin: () => void
}

export default function Hero({ onJoin }: Props) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <img
          src={asset('images/hero.svg')}
          alt=""
          width={1200}
          height={800}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content" data-reveal>
          <p className="hero__badge">
            <span className="hero__dot" aria-hidden="true" />
            Now open in Kathmandu
          </p>

          <h1 className="hero__title" id="hero-title">
            Build the
            <br />
            <span className="hero__accent">strongest</span>
            <br />
            version of you.
          </h1>

          <p className="hero__lead">
            Elite coaching, premium equipment and a community that shows up. Your first week is
            on us — no contracts, no pressure.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onJoin}>
              Join Now
              <Icon name="arrowRight" size={18} className="btn__icon" />
            </button>
            <a className="btn btn--ghost" href="#plans">
              View Plans
            </a>
          </div>

          <div className="hero__proof">
            <span className="hero__stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Icon key={index} name="star" size={15} />
              ))}
            </span>
            <p>
              <strong>4.9/5</strong> from 600+ member reviews{' '}
              <span className="hero__sample">(sample)</span>
            </p>
          </div>
        </div>

        <dl className="hero__stats" data-reveal style={{ transitionDelay: '140ms' }}>
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to the about section">
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}
