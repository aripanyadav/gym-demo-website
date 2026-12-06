import { useState } from 'react'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { plans } from '../../data/content'
import './Plans.css'

const scrollToContact = () => {
  const form = document.getElementById('contact-form')
  form?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Plans() {
  const [yearly, setYearly] = useState(false)

  return (
    <section className="section plans" id="plans" aria-labelledby="plans-title">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Membership"
          id="plans-title"
          title="Plans that fit your ambition"
          text="No joining fee, no lock-in traps. Pick a plan, train with a coach and cancel whenever life demands it."
        />

        <div className="plans__toggle-wrap" data-reveal>
          <div className="plans__toggle" role="group" aria-label="Choose billing period">
            <button
              type="button"
              className={!yearly ? 'is-active' : ''}
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={yearly ? 'is-active' : ''}
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
            >
              Yearly
              <span>Save 2 months</span>
            </button>
          </div>
        </div>

        <div className="plans__grid">
          {plans.map((plan, index) => {
            const price = yearly ? Math.round((plan.monthly * 10) / 12) : plan.monthly
            return (
              <article
                key={plan.name}
                className={`plan card${plan.popular ? ' plan--popular' : ''}`}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {plan.popular ? <span className="plan__badge">Most popular</span> : null}

                <header className="plan__head">
                  <h3>{plan.name}</h3>
                  <p>{plan.tagline}</p>
                </header>

                <p className="plan__price">
                  <span className="plan__currency">रू</span>
                  <span className="plan__amount">{price.toLocaleString('en-US')}</span>
                  <span className="plan__per">/mo</span>
                </p>
                <p className="plan__billing">
                  {yearly
                    ? `रू${(plan.monthly * 10).toLocaleString('en-US')} billed yearly`
                    : 'Billed monthly · cancel anytime'}
                </p>

                <ul className="plan__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" size={15} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn ${plan.popular ? 'btn--primary' : 'btn--ghost'} btn--block`}
                  onClick={scrollToContact}
                >
                  Choose {plan.name}
                </button>
              </article>
            )
          })}
        </div>

        <p className="plans__note">
          All plans include a free onboarding session, app access and locker use. Prices in NPR.
        </p>
      </div>
    </section>
  )
}
