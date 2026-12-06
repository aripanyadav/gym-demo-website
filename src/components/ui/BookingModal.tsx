import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import Icon from './Icon'
import './BookingModal.css'

type Props = {
  plan: string | null
  onClose: () => void
}

type Fields = {
  name: string
  email: string
  phone: string
  slot: string
  note: string
}

type Errors = Partial<Record<'name' | 'email' | 'phone', string>>

const EMPTY: Fields = {
  name: '',
  email: '',
  phone: '',
  slot: 'Morning (6–10 AM)',
  note: '',
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const slots = ['Morning (6–10 AM)', 'Afternoon (12–4 PM)', 'Evening (5–9 PM)']

export default function BookingModal({ plan, onClose }: Props) {
  const open = plan !== null
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    restoreRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.classList.add('is-locked')
    const timer = window.setTimeout(() => nameRef.current?.focus(), 80)

    return () => {
      document.body.classList.remove('is-locked')
      window.clearTimeout(timer)
      restoreRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const update =
    (key: keyof Fields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { value } = event.target
      setFields((previous) => ({ ...previous, [key]: value }))
      if (key === 'name' || key === 'email' || key === 'phone') {
        setErrors((previous) => ({ ...previous, [key]: undefined }))
      }
    }

  const validate = () => {
    const next: Errors = {}
    if (fields.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!EMAIL.test(fields.email.trim())) next.email = 'Enter a valid email address.'
    if (fields.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid 10-digit phone number.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (validate()) setSent(true)
  }

  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !panelRef.current) return
    const nodes = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]',
      ),
    )
    if (nodes.length === 0) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  if (!open) return null

  return (
    <div
      className="modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        ref={panelRef}
        onKeyDown={trapFocus}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close booking form">
          <Icon name="close" size={18} />
        </button>

        {sent ? (
          <div className="modal__success" role="status">
            <span className="modal__success-icon">
              <Icon name="check" size={26} />
            </span>
            <h2 id="booking-title">You are on the list</h2>
            <p>
              Thanks {fields.name.trim().split(' ')[0]}. A coach will call you within one working
              day to confirm your {plan} and book your free movement assessment.
            </p>
            <dl className="modal__summary">
              <div>
                <dt>Enquiry</dt>
                <dd>{plan}</dd>
              </div>
              <div>
                <dt>Preferred time</dt>
                <dd>{fields.slot}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{fields.phone}</dd>
              </div>
            </dl>
            <button type="button" className="btn btn--primary btn--block" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <header className="modal__head">
              <p className="eyebrow">Start training</p>
              <h2 id="booking-title">Book your free trial</h2>
              <p>Leave your details and a coach will call you within one working day.</p>
            </header>

            <div className="modal__plan">
              <span>Selected</span>
              <strong>{plan}</strong>
            </div>

            <form className="modal__form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="booking-name">Full name</label>
                <input
                  id="booking-name"
                  ref={nameRef}
                  className="input"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Sharma"
                  value={fields.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                />
                {errors.name ? (
                  <p className="field__error" id="booking-name-error">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="modal__row">
                <div className="field">
                  <label htmlFor="booking-email">Email</label>
                  <input
                    id="booking-email"
                    className="input"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={fields.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'booking-email-error' : undefined}
                  />
                  {errors.email ? (
                    <p className="field__error" id="booking-email-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="booking-phone">Phone</label>
                  <input
                    id="booking-phone"
                    className="input"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="00000 00000"
                    value={fields.phone}
                    onChange={update('phone')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  />
                  {errors.phone ? (
                    <p className="field__error" id="booking-phone-error">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-slot">Preferred call time</label>
                <select
                  id="booking-slot"
                  className="select"
                  value={fields.slot}
                  onChange={update('slot')}
                >
                  {slots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="booking-note">Anything we should know? (optional)</label>
                <textarea
                  id="booking-note"
                  className="textarea"
                  rows={3}
                  placeholder="Goals, injuries, preferred trainer…"
                  value={fields.note}
                  onChange={update('note')}
                />
              </div>

              <button type="submit" className="btn btn--primary btn--block">
                Request my free trial
                <Icon name="arrowRight" size={18} className="btn__icon" />
              </button>
              <p className="form-note">
                No payment needed. By submitting you agree to be contacted about your enquiry. We
                never share your details.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
