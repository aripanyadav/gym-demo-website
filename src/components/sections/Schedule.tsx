import { useState } from 'react'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import {
  categoryLabels,
  schedule,
  weekDays,
  type ClassCategory,
  type DayKey,
} from '../../data/content'
import './Schedule.css'

type Filter = 'all' | ClassCategory

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'strength', label: 'Strength' },
  { key: 'cardio', label: 'Cardio' },
  { key: 'yoga', label: 'Yoga' },
]

function getTodayKey(): DayKey {
  const map: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
  return map[new Date().getDay()] ?? 'mon'
}

export default function Schedule() {
  const [day, setDay] = useState<DayKey>(() => getTodayKey())
  const [filter, setFilter] = useState<Filter>('all')

  const dayLabel = weekDays.find((item) => item.key === day)?.full ?? ''
  const visible = schedule.filter(
    (item) => item.day === day && (filter === 'all' || item.category === filter),
  )

  return (
    <section className="section schedule" id="schedule" aria-labelledby="schedule-title">
      <div className="container">
        <SectionHeading
          eyebrow="Weekly timetable"
          id="schedule-title"
          title="Find your next session"
          text="Twenty-four classes a week, from sunrise strength to late-evening flow. All group classes are included with Standard and Premium memberships."
        />

        <div className="schedule__toolbar">
          <div className="schedule__days" role="group" aria-label="Choose a day">
            {weekDays.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`day-tab${day === item.key ? ' is-active' : ''}`}
                aria-pressed={day === item.key}
                onClick={() => setDay(item.key)}
              >
                {item.label}
                {item.key === getTodayKey() ? <span className="day-tab__dot" aria-hidden="true" /> : null}
              </button>
            ))}
          </div>

          <div className="schedule__filters" role="group" aria-label="Filter classes by type">
            {filters.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`chip${filter === item.key ? ' is-active' : ''}`}
                aria-pressed={filter === item.key}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="schedule__panel" data-reveal>
          <div className="schedule__panel-head">
            <p>
              {dayLabel}
              <span className="schedule__count">
                {visible.length} {visible.length === 1 ? 'class' : 'classes'}
              </span>
            </p>
            <span className="sr-only" aria-live="polite">
              {visible.length} classes shown for {dayLabel}
            </span>
          </div>

          <div className="schedule__head" aria-hidden="true">
            <span>Time</span>
            <span>Class</span>
            <span>Level</span>
            <span>Availability</span>
            <span />
          </div>

          {visible.length === 0 ? (
            <div className="schedule__empty">
              <Icon name="calendar" size={22} />
              <p>
                No {filter === 'all' ? '' : categoryLabels[filter].toLowerCase()} classes on{' '}
                {dayLabel}. Try another day or filter.
              </p>
            </div>
          ) : (
            <div className="schedule__list">
              {visible.map((item) => (
                <article className="class-row" key={`${item.day}-${item.time}-${item.name}`}>
                  <div className="class-row__time">
                    <strong>{item.time}</strong>
                    <span>{item.duration} min</span>
                  </div>

                  <div className="class-row__main">
                    <h3>{item.name}</h3>
                    <p>
                      {item.trainer}
                      <span className={`cat cat--${item.category}`}>
                        {categoryLabels[item.category]}
                      </span>
                    </p>
                  </div>

                  <span className={`level level--${item.level.toLowerCase()}`}>{item.level}</span>

                  <div className="class-row__spots">
                    <span className={item.spots <= 4 ? 'is-low' : ''}>
                      {item.spots} spots left
                    </span>
                  </div>

                  <a
                    href="#contact"
                    className="btn btn--sm btn--dark class-row__cta"
                    aria-label={`${item.spots > 0 ? 'Reserve a spot in' : 'Join the waitlist for'} ${item.name} on ${dayLabel} at ${item.time}`}
                  >
                    {item.spots > 0 ? 'Reserve' : 'Waitlist'}
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>

        <p className="schedule__note">
          <Icon name="calendar" size={16} />
          Timetable updates every Sunday. Premium members can book classes 14 days in advance.
        </p>
      </div>
    </section>
  )
}
