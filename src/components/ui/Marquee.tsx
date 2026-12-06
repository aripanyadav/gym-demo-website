import './Marquee.css'

const items = [
  'Strength',
  'Conditioning',
  'Personal Training',
  'Yoga',
  'Nutrition',
  'Recovery',
  'Powerlifting',
  'Mobility',
]

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {items.map((item) => (
              <span className="marquee__item" key={`${group}-${item}`}>
                {item}
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
