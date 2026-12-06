import { useState, type FormEvent } from 'react'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'
import './BmiCalculator.css'

type CategoryKey = 'under' | 'normal' | 'over' | 'obese'

type Category = {
  key: CategoryKey
  label: string
  note: string
}

const categories: Record<CategoryKey, Category> = {
  under: {
    key: 'under',
    label: 'Underweight',
    note: 'Below the healthy range. A structured strength programme and a nutrition review can help you build healthy mass.',
  },
  normal: {
    key: 'normal',
    label: 'Healthy range',
    note: 'A great baseline. Focus on strength, protein and consistency to protect it for the long run.',
  },
  over: {
    key: 'over',
    label: 'Overweight',
    note: 'Above the healthy range. Small, sustainable changes work best — a coach can plan your next 12 weeks.',
  },
  obese: {
    key: 'obese',
    label: 'Obese range',
    note: 'Well above the healthy range. Start with low-impact conditioning and a supervised nutrition plan. Book a free assessment.',
  },
}

type Result = {
  bmi: number
  category: Category
  healthy: [number, number]
}

type Errors = { height?: string; weight?: string }

export default function BmiCalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState<Result | null>(null)

  const calculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const heightValue = Number(height)
    const weightValue = Number(weight)
    const next: Errors = {}

    if (height.trim() === '' || !Number.isFinite(heightValue)) {
      next.height = 'Enter your height in centimetres.'
    } else if (heightValue < 100 || heightValue > 250) {
      next.height = 'Height should be between 100 and 250 cm.'
    }

    if (weight.trim() === '' || !Number.isFinite(weightValue)) {
      next.weight = 'Enter your weight in kilograms.'
    } else if (weightValue < 30 || weightValue > 300) {
      next.weight = 'Weight should be between 30 and 300 kg.'
    }

    setErrors(next)
    if (Object.keys(next).length > 0) {
      setResult(null)
      return
    }

    const bmi = weightValue / Math.pow(heightValue / 100, 2)
    const category =
      bmi < 18.5
        ? categories.under
        : bmi < 25
          ? categories.normal
          : bmi < 30
            ? categories.over
            : categories.obese

    const metres = heightValue / 100
    setResult({
      bmi: Math.round(bmi * 10) / 10,
      category,
      healthy: [Math.round(18.5 * metres * metres), Math.round(24.9 * metres * metres)],
    })
  }

  const reset = () => {
    setHeight('')
    setWeight('')
    setErrors({})
    setResult(null)
  }

  const position = result
    ? Math.min(Math.max(((result.bmi - 15) / 20) * 100, 2), 98)
    : 0

  return (
    <section className="section bmi" id="bmi" aria-labelledby="bmi-title">
      <div className="container bmi__grid">
        <div className="bmi__intro" data-reveal>
          <SectionHeading
            eyebrow="Know your numbers"
            id="bmi-title"
            title={
              <>
                BMI
                <br />
                calculator
              </>
            }
            text="A quick starting point for your training conversation. Enter your height and weight to see where you sit — then let a coach turn the number into a plan."
          />

          <ul className="bmi__tips">
            <li>
              <Icon name="target" size={18} />
              Private 15-minute movement and lifestyle assessment.
            </li>
            <li>
              <Icon name="heart" size={18} />
              Coach-reviewed healthy weight range — not just a number.
            </li>
            <li>
              <Icon name="shield" size={18} />
              No judgement, no scales on the floor. Just next steps.
            </li>
          </ul>

          <a className="btn btn--ghost bmi__cta" href="#contact">
            Book a free assessment
            <Icon name="arrowRight" size={17} className="btn__icon" />
          </a>
        </div>

        <div className="bmi__card card" data-reveal style={{ transitionDelay: '100ms' }}>
          <form className="bmi__form" onSubmit={calculate} noValidate>
            <div className="field">
              <label htmlFor="bmi-height">Height</label>
              <div className="bmi__control">
                <input
                  id="bmi-height"
                  className="input"
                  type="number"
                  inputMode="decimal"
                  min={100}
                  max={250}
                  step="0.1"
                  placeholder="175"
                  value={height}
                  onChange={(event) => {
                    setHeight(event.target.value)
                    setErrors((previous) => ({ ...previous, height: undefined }))
                  }}
                  aria-invalid={Boolean(errors.height)}
                  aria-describedby={errors.height ? 'bmi-height-error' : undefined}
                />
                <span className="bmi__unit" aria-hidden="true">
                  cm
                </span>
              </div>
              {errors.height ? (
                <p className="field__error" id="bmi-height-error">
                  {errors.height}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="bmi-weight">Weight</label>
              <div className="bmi__control">
                <input
                  id="bmi-weight"
                  className="input"
                  type="number"
                  inputMode="decimal"
                  min={30}
                  max={300}
                  step="0.1"
                  placeholder="72"
                  value={weight}
                  onChange={(event) => {
                    setWeight(event.target.value)
                    setErrors((previous) => ({ ...previous, weight: undefined }))
                  }}
                  aria-invalid={Boolean(errors.weight)}
                  aria-describedby={errors.weight ? 'bmi-weight-error' : undefined}
                />
                <span className="bmi__unit" aria-hidden="true">
                  kg
                </span>
              </div>
              {errors.weight ? (
                <p className="field__error" id="bmi-weight-error">
                  {errors.weight}
                </p>
              ) : null}
            </div>

            <div className="bmi__actions">
              <button type="submit" className="btn btn--primary">
                Calculate BMI
              </button>
              <button type="button" className="btn btn--ghost" onClick={reset}>
                Reset
              </button>
            </div>
          </form>

          {result ? (
            <div className="bmi__result" role="status" aria-live="polite">
              <div className="bmi__score">
                <p className="bmi__value">
                  <strong>{result.bmi.toFixed(1)}</strong>
                  <span>kg/m²</span>
                </p>
                <span className={`bmi__category bmi__category--${result.category.key}`}>
                  {result.category.label}
                </span>
              </div>

              <p className="bmi__note">{result.category.note}</p>

              <div>
                <div className="bmi__scale" aria-hidden="true">
                  <div className="bmi__scale-track">
                    <span className="bmi__scale-seg bmi__scale-seg--under" />
                    <span className="bmi__scale-seg bmi__scale-seg--normal" />
                    <span className="bmi__scale-seg bmi__scale-seg--over" />
                    <span className="bmi__scale-seg bmi__scale-seg--obese" />
                  </div>
                  <span className="bmi__marker" style={{ left: `${position}%` }} />
                </div>
                <div className="bmi__scale-labels" aria-hidden="true">
                  <span>15</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>35+</span>
                </div>
              </div>

              <p className="bmi__healthy">
                Healthy weight range for your height:{' '}
                <strong>
                  {result.healthy[0]}–{result.healthy[1]} kg
                </strong>
              </p>

              <p className="bmi__disclaimer">
                BMI is a screening tool, not a diagnosis. Muscle mass, age and body composition all
                matter — talk to a coach for the full picture.
              </p>
            </div>
          ) : (
            <div className="bmi__placeholder">
              <span className="bmi__placeholder-icon">
                <Icon name="target" size={22} />
              </span>
              <p>Enter your height and weight to see your BMI, category and healthy range.</p>
            </div>
          )}

          <p className="bmi__medical-note">
            BMI is only a rough guide and not medical advice. Please consult a qualified professional for health concerns.
          </p>
        </div>
      </div>
    </section>
  )
}
