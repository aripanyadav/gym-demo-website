import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { services } from '../../data/content'
import './Services.css'

export default function Services() {
  return (
    <section className="section section--soft services" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="What we do"
          id="services-title"
          title={
            <>
              Everything you need
              <br />
              under one roof
            </>
          }
          text="Seven disciplines, one coaching team. Mix and match what your body needs — from your first squat to your next personal best."
        />

        <div className="services__grid">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`service card${service.wide ? ' service--wide' : ''}`}
              data-reveal
              style={{ transitionDelay: `${Math.min(index * 60, 300)}ms` }}
            >
              <div className="service__top">
                <span className="service__icon">
                  <Icon name={service.icon} size={22} />
                </span>
                <span className="service__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="service__text">
                <h3>{service.title}</h3>
                <p className="service__desc">{service.description}</p>
              </div>

              <div className="service__foot">
                <span className="service__meta">{service.meta}</span>
                <a href="#contact" className="service__link">
                  Enquire
                  <Icon name="arrowUpRight" size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="services__note" data-reveal>
          <p>
            <Icon name="sparkles" size={18} />
            Not sure where to start? Every membership begins with a free movement assessment.
          </p>
          <a className="btn btn--ghost btn--sm" href="#plans">
            See plans
            <Icon name="arrowRight" size={16} className="btn__icon" />
          </a>
        </div>
      </div>
    </section>
  )
}
