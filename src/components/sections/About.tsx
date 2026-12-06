import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { aboutPoints, aboutStats, brand } from '../../data/content'
import { asset } from '../../router'
import './About.css'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media" data-reveal>
          <div className="about__frame">
            <img
              src={asset('images/about.svg')}
              alt="The Forgehaus training floor"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about__badge">
            <strong>Est. 2018</strong>
            <span>{brand.addressShort}</span>
          </div>
          <div className="about__mini">
            <img
              src={asset('images/about-2.svg')}
              alt="Another view inside the Forgehaus training floor"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about__body" data-reveal style={{ transitionDelay: '100ms' }}>
          <SectionHeading
            eyebrow="About Forgehaus"
            id="about-title"
            title={
              <>
                More than a gym.
                <br />A performance culture.
              </>
            }
            text="We opened Forgehaus because good coaching should not be a luxury. Eight years later, the same idea runs everything: small groups, honest programming and a floor where nobody trains alone."
          />

          <ul className="about__points">
            {aboutPoints.map((point) => (
              <li key={point.title}>
                <span className="about__icon">
                  <Icon name={point.icon} size={20} />
                </span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="about__foot">
            <div className="about__sign">
              <strong>RAJ RAI</strong>
              <span>Founder &amp; Head Coach</span>
            </div>
            <a className="btn btn--ghost btn--sm" href="#trainers">
              Meet the team
              <Icon name="arrowRight" size={16} className="btn__icon" />
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="about__stats" data-reveal>
          {aboutStats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
