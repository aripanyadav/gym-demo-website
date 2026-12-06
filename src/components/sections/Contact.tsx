import { useState, type ChangeEvent, type FormEvent } from 'react'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { brand, socials } from '../../data/content'
import './Contact.css'

type Fields = {
  name: string
  email: string
  phone: string
  interest: string
  message: string
}

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>

const EMPTY: Fields = {
  name: '',
  email: '',
  phone: '',
  interest: 'Membership',
  message: '',
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const interests = [
  'Membership',
  'Personal training',
  'Group classes',
  'Nutrition coaching',
  'Physiotherapy',
  'Corporate wellness',
]

export default function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const update =
    (key: keyof Fields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { value } = event.target
      setFields((previous) => ({ ...previous, [key]: value }))
      if (key === 'name' || key === 'email' || key === 'phone' || key === 'message') {
        setErrors((previous) => ({ ...previous, [key]: undefined }))
      }
    }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Errors = {}

    if (fields.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!EMAIL.test(fields.email.trim())) next.email = 'Enter a valid email address.'
    if (fields.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid 10-digit phone number.'
    }
    if (fields.message.trim().length < 10) {
      next.message = 'Tell us a little more — at least 10 characters.'
    }

    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    setSent(true)
  }

  return (
    <section className="section section--soft contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          eyebrow="Get started"
          id="contact-title"
          title="Your first session is on us"
          text="Tell us what you are working towards. A coach will call you within one working day with a plan for your free trial week."
        />

        <div className="contact__grid">
          <div className="contact__info" data-reveal>
            <div className="contact__item">
              <span className="contact__icon">
                <Icon name="pin" size={19} />
              </span>
              <div>
                <strong>Visit the studio</strong>
                <p>{brand.address}</p>
                <a
                  className="contact__link"
                  href="https://www.google.com/maps/search/?api=1&query=Kathmandu"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions
                  <Icon name="arrowUpRight" size={13} />
                </a>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon">
                <Icon name="phone" size={19} />
              </span>
              <div>
                <strong>Call or WhatsApp</strong>
                <a className="contact__value" href={brand.phoneHref}>
                  {brand.phone}
                </a>
                <p>Front desk answers 6 AM – 10 PM, every day.</p>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon">
                <Icon name="mail" size={19} />
              </span>
              <div>
                <strong>Email</strong>
                <a className="contact__value" href={brand.emailHref}>
                  {brand.email}
                </a>
                <p>We reply within one working day.</p>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon">
                <Icon name="clock" size={19} />
              </span>
              <div>
                <strong>Opening hours</strong>
                <p>{brand.hours}</p>
                <p>{brand.hoursSunday}</p>
              </div>
            </div>

            <div className="contact__socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Forgehaus Fitness on ${social.label}`}
                >
                  <Icon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="contact__form-wrap card" data-reveal style={{ transitionDelay: '90ms' }}>
            <p className="demo-form-note">Demo form — messages are not sent or stored.</p>
            {sent ? (
              <div className="contact__success" role="status">
                <span className="contact__success-icon">
                  <Icon name="check" size={26} />
                </span>
                <h3>Demo submission</h3>
                <p>
                  Thanks {fields.name.trim().split(' ')[0]}. This is a demo form — your message was
                  not sent or stored, and no one will contact you.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    setFields(EMPTY)
                    setSent(false)
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form id="contact-form" className="contact__form" onSubmit={handleSubmit} noValidate>
                <h3>Send an enquiry</h3>

                <div className="contact__row">
                  <div className="field">
                    <label htmlFor="contact-name">Full name</label>
                    <input
                      id="contact-name"
                      className="input"
                      type="text"
                      autoComplete="name"
                      placeholder="Aarav Sharma"
                      value={fields.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    />
                    {errors.name ? (
                      <p className="field__error" id="contact-name-error">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      className="input"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={fields.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    />
                    {errors.email ? (
                      <p className="field__error" id="contact-email-error">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="contact__row">
                  <div className="field">
                    <label htmlFor="contact-phone">Phone</label>
                    <input
                      id="contact-phone"
                      className="input"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="00000 00000"
                      value={fields.phone}
                      onChange={update('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    />
                    {errors.phone ? (
                      <p className="field__error" id="contact-phone-error">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-interest">I am interested in</label>
                    <select
                      id="contact-interest"
                      className="select"
                      value={fields.interest}
                      onChange={update('interest')}
                    >
                      {interests.map((interest) => (
                        <option key={interest} value={interest}>
                          {interest}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    className="textarea"
                    rows={5}
                    placeholder="Tell us about your goals, experience and preferred training times…"
                    value={fields.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message ? (
                    <p className="field__error" id="contact-message-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button type="submit" className="btn btn--primary">
                  Send enquiry
                  <Icon name="send" size={17} />
                </button>
                <p className="form-note">Demo only.</p>
              </form>
            )}
          </div>
        </div>

        <div className="contact__map" data-reveal>
          <iframe
            title="Map showing Forgehaus Fitness on Kathmandu"
            src="https://www.google.com/maps?q=Kathmandu&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
