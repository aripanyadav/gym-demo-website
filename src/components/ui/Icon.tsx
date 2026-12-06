export type IconName =
  | 'check'
  | 'star'
  | 'arrowRight'
  | 'arrowUpRight'
  | 'arrowUp'
  | 'chevronLeft'
  | 'chevronRight'
  | 'menu'
  | 'close'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'x'
  | 'linkedin'
  | 'dumbbell'
  | 'users'
  | 'flame'
  | 'heart'
  | 'lotus'
  | 'apple'
  | 'activity'
  | 'shield'
  | 'target'
  | 'zap'
  | 'calendar'
  | 'quote'
  | 'plus'
  | 'minus'
  | 'send'
  | 'sparkles'
  | 'trophy'

const strokePaths: Record<Exclude<IconName, 'star' | 'quote' | 'x'>, string[]> = {
  check: ['M20 6 9 17l-5-5'],
  arrowRight: ['M5 12h14', 'm13 6 6 6-6 6'],
  arrowUpRight: ['M7 17 17 7', 'M8 7h9v9'],
  arrowUp: ['M12 19V5', 'm5 12 7-7 7 7'],
  chevronLeft: ['m15 18-6-6 6-6'],
  chevronRight: ['m9 18 6-6-6-6'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  phone: [
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  ],
  mail: [
    'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
    'm3 7 9 6 9-6',
  ],
  pin: [
    'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z',
    'M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  ],
  clock: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 6v6l4 2'],
  instagram: [
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z',
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    'M17.5 6.5h.01',
  ],
  facebook: [
    'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  ],
  youtube: [
    'M22.5 7.2a3 3 0 0 0-2.1-2.1C18.6 4.6 12 4.6 12 4.6s-6.6 0-8.4.5A3 3 0 0 0 1.5 7.2 31 31 0 0 0 1 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.8.5 8.4.5 8.4.5s6.6 0 8.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23 12a31 31 0 0 0-.5-4.8z',
    'm10 15 5-3-5-3z',
  ],
  linkedin: [
    'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v1.5A6 6 0 0 1 16 8z',
    'M2 9h4v12H2z',
    'M4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  ],
  dumbbell: ['M4 9v6', 'M7 7v10', 'M17 7v10', 'M20 9v6', 'M7 12h10'],
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    'M22 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ],
  flame: [
    'M12 2c2.5 3 4 5.5 4 8a4 4 0 0 1-8 0c0-1.2.5-2.2 1.2-3.2C6.5 8.5 5 11 5 14a7 7 0 0 0 14 0c0-4.5-4-8.5-7-12z',
  ],
  heart: [
    'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z',
    'M3.5 12h4l2-4 3 8 2-4h6',
  ],
  lotus: [
    'M12 3c1.8 2.4 2.8 4.8 2.8 7.5 0 3-1.3 5.7-2.8 6.5-1.5-.8-2.8-3.5-2.8-6.5C9.2 7.8 10.2 5.4 12 3z',
    'M4 8c2.6.5 4.6 2.1 5.6 4.3',
    'M20 8c-2.6.5-4.6 2.1-5.6 4.3',
    'M2.5 15c2.4 0 4.5-1 5.8-2.7',
    'M21.5 15c-2.4 0-4.5-1-5.8-2.7',
    'M5 20c1.8-2 4.4-3.2 7-3.2s5.2 1.2 7 3.2',
  ],
  apple: [
    'M12 7c-1.2-1.8-3.4-2.5-5-1.6C4.8 6.8 4.3 10 5.6 13.2c1 2.6 2.8 4.8 4.2 4.8.9 0 1.5-.4 2.2-.4s1.3.4 2.2.4c1.4 0 3.2-2.2 4.2-4.8 1.3-3.2.8-6.4-1.4-7.8-1.6-.9-3.8-.2-5 1.6z',
    'M12 7c0-2 1-3.6 2.6-4.2',
  ],
  activity: ['M22 12h-4l-3 9L9 3l-3 9H2'],
  shield: [
    'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    'm9 11 2 2 4-4',
  ],
  target: [
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
    'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',
    'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  ],
  zap: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
  calendar: [
    'M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    'M16 2v4',
    'M8 2v4',
    'M3 10h18',
  ],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  send: ['m22 2-7 20-4-9-9-4 20-7z', 'M22 2 11 13'],
  sparkles: [
    'M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z',
    'M19 14l.9 2.1 2.1.9-2.1.9L19 20l-.9-2.1-2.1-.9 2.1-.9L19 14z',
  ],
  trophy: [
    'M8 21h8',
    'M12 17v4',
    'M7 4h10v5a5 5 0 0 1-10 0V4z',
    'M7 5H4v2a3 3 0 0 0 3 3',
    'M17 5h3v2a3 3 0 0 1-3 3',
  ],
}

const fillPaths: Partial<Record<IconName, string[]>> = {
  star: ['M12 2.5l2.9 5.9 6.5 1-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-1z'],
  quote: [
    'M10 6C6.9 6 4.5 8.4 4.5 11.5c0 2.7 1.9 4.9 4.5 5.3-.5 1.5-1.5 2.6-3 3.3l.8 1.4c3.4-1.1 5.7-4.2 5.7-8.2V11.5C12.5 8.4 13.1 6 10 6z',
    'M20.5 6c-3.1 0-5.5 2.4-5.5 5.5 0 2.7 1.9 4.9 4.5 5.3-.5 1.5-1.5 2.6-3 3.3l.8 1.4c3.4-1.1 5.7-4.2 5.7-8.2V11.5C23 8.4 23.6 6 20.5 6z',
  ],
  x: [
    'M18.9 2H22l-7.5 8.6L23.3 22h-6.9l-5.4-7-6.2 7H1.7l8-9.2L1 2h7.1l4.9 6.4L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z',
  ],
}

type IconProps = {
  name: IconName
  size?: number
  className?: string
}

export default function Icon({ name, size = 20, className }: IconProps) {
  const filled = name === 'star' || name === 'quote' || name === 'x'
  let paths: string[]

  if (name === 'star' || name === 'quote' || name === 'x') {
    paths = fillPaths[name] ?? []
  } else {
    paths = strokePaths[name]
  }

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  )
}
