import { useState } from 'react'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { brand, faqs } from '../../data/content'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__aside" data-reveal>
          <SectionHeading
            eyebrow="FAQ"
            id="faq-title"
            title={
              <>
                Questions,
                <br />
                answered
              </>
            }
            text="Membership, timing, cancellations and everything in between. If it is not here, our front desk is one call away."
          />

          <div className="faq__help card">
            <span className="faq__help-icon">
              <Icon name="phone" size={20} />
            </span>
            <h3>Still unsure?</h3>
            <p>Talk to a real coach — no sales script, no pressure.</p>
            <a className="btn btn--ghost btn--sm" href={brand.phoneHref}>
              {brand.phone}
            </a>
          </div>
        </div>

        <div className="faq__list" data-reveal style={{ transitionDelay: '90ms' }}>
          {faqs.map((item, index) => {
            const isOpen = open === index
            return (
              <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    className="faq__question"
                    id={`faq-button-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Icon name="plus" size={17} />
                    </span>
                  </button>
                </h3>
                <div
                  className="faq__panel"
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  aria-hidden={!isOpen}
                >
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
