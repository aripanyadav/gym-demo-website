import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import { transformations } from '../../data/content'
import './Transformations.css'

export default function Transformations() {
  return (
    <section
      className="section section--soft transformations"
      id="stories"
      aria-labelledby="stories-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Success stories"
          id="stories-title"
          title="Real people. Real results."
          text="No filters, no shortcuts. These members showed up, trusted the process and changed what they thought their bodies could do."
        />

        <div className="stories__grid">
          {transformations.map((story, index) => (
            <article
              className="story card"
              key={story.name}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="story__metric">
                <span className="story__result">{story.result}</span>
                <span className="story__result-label">in {story.duration}</span>
                <span className="story__result-plan">{story.plan} programme</span>
              </div>

              <div className="story__body">
                <p className="story__meta">
                  {story.name} · {story.age}
                </p>
                <blockquote>“{story.quote}”</blockquote>
                <p className="story__plan">
                  <Icon name="trophy" size={14} />
                  {story.plan} programme
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="stories__note">
          Results vary by starting point, consistency and coaching. Every member shown trained with a
          coach for at least five months. Illustrative member stories are shown for demonstration.
        </p>
      </div>
    </section>
  )
}
