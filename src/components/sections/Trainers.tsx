import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { trainers } from '../../data/content'
import './Trainers.css'

type Props = {
  onBook: (trainerName: string) => void
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/)
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase()
}

export default function Trainers({ onBook }: Props) {
  return (
    <section className="section section--soft trainers" id="trainers" aria-labelledby="trainers-title">
      <div className="container">
        <SectionHeading
          eyebrow="The team"
          id="trainers-title"
          title="Coaches who walk the talk"
          text="Every coach on our floor keeps training themselves, logs their own work and is re-assessed internally twice a year. You are always in good hands."
        />

        <div className="trainers__grid">
          {trainers.map((trainer, index) => (
            <article
              className="trainer card"
              key={trainer.name}
              data-reveal
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="trainer__media">
                <span className="trainer__monogram" aria-hidden="true">
                  {initials(trainer.name)}
                </span>
                <span className="trainer__exp">{trainer.experience}</span>
                <div className="trainer__socials">
                  {trainer.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} on ${social.label}`}
                    >
                      <Icon name={social.icon} size={15} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="trainer__body">
                <p className="trainer__specialty">{trainer.specialty}</p>
                <h3>{trainer.name}</h3>
                <p className="trainer__bio">{trainer.bio}</p>
                <button
                  type="button"
                  className="trainer__cta"
                  onClick={() => onBook(trainer.name)}
                >
                  Book a session
                  <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
