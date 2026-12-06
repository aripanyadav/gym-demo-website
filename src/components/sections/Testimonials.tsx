import { useEffect, useState } from 'react'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/content'
import './Testimonials.css'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = testimonials.length

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [paused, count])

  const go = (direction: number) => {
    setIndex((current) => (current + direction + count) % count)
  }

  return (
    <section className="section testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Member stories"
          id="testimonials-title"
          title="Loved by the people who train here"
          text="Six hundred reviews, one recurring theme: the coaching and the community keep people coming back."
        />

        <div
          className="carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Member testimonials"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              go(-1)
            }
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              go(1)
            }
          }}
          data-reveal
        >
          <div className="carousel__viewport">
            <div className="carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {testimonials.map((item, slideIndex) => (
                <figure
                  className="testimonial"
                  key={item.name}
                  aria-hidden={slideIndex !== index}
                >
                  <span className="testimonial__quote" aria-hidden="true">
                    <Icon name="quote" size={44} />
                  </span>

                  <div
                    className="testimonial__stars"
                    role="img"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <Icon
                        key={starIndex}
                        name="star"
                        size={16}
                        className={starIndex < item.rating ? undefined : 'is-empty'}
                      />
                    ))}
                  </div>

                  <blockquote>{item.quote}</blockquote>

                  <figcaption className="testimonial__person">
                    <span className="testimonial__avatar" aria-hidden="true">
                      {initials(item.name)}
                    </span>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                    <span className="testimonial__plan">{item.plan}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="carousel__controls">
            <button
              type="button"
              className="carousel__arrow"
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
            >
              <Icon name="chevronLeft" size={18} />
            </button>

            <div className="carousel__dots">
              {testimonials.map((item, dotIndex) => (
                <button
                  key={item.name}
                  type="button"
                  className={`carousel__dot${dotIndex === index ? ' is-active' : ''}`}
                  aria-label={`Show testimonial ${dotIndex + 1} of ${count}`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                  onClick={() => setIndex(dotIndex)}
                />
              ))}
            </div>

            <span className="carousel__counter" aria-hidden="true">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>

            <button
              type="button"
              className="carousel__arrow"
              aria-label="Next testimonial"
              onClick={() => go(1)}
            >
              <Icon name="chevronRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
