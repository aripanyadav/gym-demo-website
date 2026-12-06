import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: ReactNode
  text?: string
  id?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  text,
  id,
  align = 'left',
  className,
}: Props) {
  return (
    <div
      className={[
        'section-head',
        align === 'center' ? 'section-head--center' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-head__title" id={id}>
        {title}
      </h2>
      {text ? <p className="section-head__text">{text}</p> : null}
    </div>
  )
}
