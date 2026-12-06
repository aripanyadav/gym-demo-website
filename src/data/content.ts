import type { IconName } from '../components/ui/Icon'

export const brand = {
  name: 'Forgehaus',
  suffix: 'Fitness',
  tagline: 'Train hard. Live strong.',
  phone: '+977 00 000 000',
  phoneHref: 'tel:+977000000000',
  email: 'hello@example.com',
  emailHref: 'mailto:hello@example.com',
  address: 'Kathmandu 44600',
  addressShort: 'Kathmandu',
  hours: 'Mon–Sat 5:00 AM – 11:00 PM',
  hoursSunday: 'Sunday 6:00 AM – 9:00 PM',
}

export type Social = { icon: IconName; label: string; href: string }

export const socials: Social[] = [
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
  { icon: 'x', label: 'X', href: 'https://x.com/' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'plans', label: 'Plans' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'schedule', label: 'Classes' },
  { id: 'contact', label: 'Contact' },
] as const

export const navIds = navLinks.map((link) => link.id)

export const heroStats = [
  { value: '2,500+', label: 'Active members' },
  { value: '15', label: 'Expert coaches' },
  { value: '8+', label: 'Years coaching' },
  { value: '24/7', label: 'Member access' },
]

export const aboutPoints = [
  {
    icon: 'target' as IconName,
    title: 'Coach-led programming',
    text: 'Every training block is written for your body, your schedule and your goals — never a generic template.',
  },
  {
    icon: 'users' as IconName,
    title: 'Small-group attention',
    text: 'Never more than eight people per coach on the floor, so every rep gets the eyes it deserves.',
  },
  {
    icon: 'activity' as IconName,
    title: 'Progress you can measure',
    text: 'Monthly body composition scans, strength benchmarks and mobility tests keep the work honest.',
  },
]

export const aboutStats = [
  { value: '8+', label: 'Years coaching' },
  { value: '2,500+', label: 'Members coached' },
  { value: '15', label: 'Experienced coaches' },
  { value: '98%', label: 'Member retention' },
]

export type Service = {
  icon: IconName
  title: string
  description: string
  meta: string
  wide?: boolean
}

export const services: Service[] = [
  {
    icon: 'target',
    title: 'Personal Training',
    description:
      'One-to-one coaching built around your body, your goals and your calendar. Technique first, results always.',
    meta: '1-on-1 · 60 min',
  },
  {
    icon: 'users',
    title: 'Group Classes',
    description:
      'High-energy sessions that make hard work feel like the best part of your day. Strength, sweat and a little chaos.',
    meta: 'Up to 12 people',
  },
  {
    icon: 'dumbbell',
    title: 'Strength Training',
    description:
      'Progressive barbell and dumbbell programming for beginners and competitive lifters alike.',
    meta: 'Barbell · Dumbbell · Kettlebell',
  },
  {
    icon: 'heart',
    title: 'Cardio & Conditioning',
    description:
      'Smarter conditioning with heart-rate zones, intervals and low-impact options that protect your joints.',
    meta: 'HIIT · Spin · Zone 2',
  },
  {
    icon: 'lotus',
    title: 'Yoga & Mobility',
    description:
      'Breathwork, flow and recovery sessions designed to keep you training comfortably for decades.',
    meta: 'Vinyasa · Yin · Mobility',
  },
  {
    icon: 'apple',
    title: 'Nutrition Coaching',
    description:
      'Practical meal strategies from experienced nutrition coaching. No crash diets, no forbidden foods.',
    meta: '1-on-1 · Monthly reviews',
  },
  {
    icon: 'shield',
    title: 'Physiotherapy',
    description:
      'On-site movement assessment and rehab plans so niggles never become injuries. Train around them, not through them. Seek a licensed professional for any medical concern. This is general information, not medical advice.',
    meta: 'Assessment · Rehab · Recovery',
    wide: true,
  },
]

export type Plan = {
  name: string
  tagline: string
  monthly: number
  features: string[]
  popular?: boolean
}

export const plans: Plan[] = [
  {
    name: 'Basic',
    tagline: 'For the self-driven lifter.',
    monthly: 2500,
    features: [
      'Full gym floor access',
      'Locker & shower facilities',
      '1 fitness assessment',
      'Forgehaus app workouts',
      'Member-only workshops',
    ],
  },
  {
    name: 'Standard',
    tagline: 'Our most-loved all-rounder.',
    monthly: 4500,
    popular: true,
    features: [
      'Everything in Basic',
      'Unlimited group classes',
      'Monthly body composition scan',
      '1 personal training session',
      'Sauna & recovery zone',
      'Guest pass every month',
    ],
  },
  {
    name: 'Premium',
    tagline: 'Coaching without compromise.',
    monthly: 6500,
    features: [
      'Everything in Standard',
      '4 personal training sessions',
      'Custom nutrition plan',
      'Movement screening & rehab',
      'Priority class booking',
      '2 guest passes every month',
    ],
  },
]

export type Trainer = {
  name: string
  role: string
  specialty: string
  experience: string
  bio: string
  socials: { icon: IconName; label: string; href: string }[]
}

export const trainers: Trainer[] = [
  {
    name: 'Aarav Thapa',
    role: 'Strength & Conditioning',
    specialty: 'Strength & Conditioning',
    experience: '9 yrs experience',
    bio: 'Strength and conditioning coach who builds bulletproof technique and quiet confidence under the bar.',
    socials: [
      { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
      { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    ],
  },
  {
    name: 'Sara Shrestha',
    role: 'Group Fitness & HIIT',
    specialty: 'Group Fitness & HIIT',
    experience: '7 yrs experience',
    bio: 'Group-fitness and HIIT coach with a cult following on the 6 AM floor. Brings energy, leaves ego at the door.',
    socials: [
      { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
      { icon: 'x', label: 'X', href: 'https://x.com/' },
    ],
  },
  {
    name: 'Bikash Rai',
    role: 'Powerlifting & Rehab',
    specialty: 'Powerlifting & Rehab',
    experience: '12 yrs experience',
    bio: 'Powerlifting coach who programs strong lifting while protecting joints for the long term.',
    socials: [
      { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
      { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    ],
  },
  {
    name: 'Anjali Gurung',
    role: 'Yoga & Mobility',
    specialty: 'Yoga & Mobility',
    experience: '8 yrs experience',
    bio: 'Yoga and mobility coach blending vinyasa flow with sports mobility work for athletes who sit at desks all day.',
    socials: [
      { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
      { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
    ],
  },
]

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export const weekDays: { key: DayKey; label: string; full: string }[] = [
  { key: 'mon', label: 'Mon', full: 'Monday' },
  { key: 'tue', label: 'Tue', full: 'Tuesday' },
  { key: 'wed', label: 'Wed', full: 'Wednesday' },
  { key: 'thu', label: 'Thu', full: 'Thursday' },
  { key: 'fri', label: 'Fri', full: 'Friday' },
  { key: 'sat', label: 'Sat', full: 'Saturday' },
  { key: 'sun', label: 'Sun', full: 'Sunday' },
]

export type ClassCategory = 'strength' | 'cardio' | 'yoga'
export type ClassLevel = 'Beginner' | 'Intermediate' | 'Advanced'

export type GymClass = {
  day: DayKey
  time: string
  name: string
  trainer: string
  category: ClassCategory
  level: ClassLevel
  duration: number
  spots: number
}

export const categoryLabels: Record<ClassCategory, string> = {
  strength: 'Strength',
  cardio: 'Cardio',
  yoga: 'Yoga',
}

export const schedule: GymClass[] = [
  { day: 'mon', time: '6:00 AM', name: 'Strength Foundations', trainer: 'Aarav Thapa', category: 'strength', level: 'Beginner', duration: 60, spots: 6 },
  { day: 'mon', time: '8:00 AM', name: 'HIIT Burn', trainer: 'Sara Shrestha', category: 'cardio', level: 'Intermediate', duration: 45, spots: 4 },
  { day: 'mon', time: '6:30 PM', name: 'Powerlifting Club', trainer: 'Bikash Rai', category: 'strength', level: 'Advanced', duration: 75, spots: 3 },
  { day: 'mon', time: '7:45 PM', name: 'Vinyasa Flow', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 60, spots: 8 },

  { day: 'tue', time: '6:30 AM', name: 'Morning Mobility', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 45, spots: 10 },
  { day: 'tue', time: '7:00 AM', name: 'Spin & Sweat', trainer: 'Sara Shrestha', category: 'cardio', level: 'Intermediate', duration: 45, spots: 5 },
  { day: 'tue', time: '6:00 PM', name: 'Hypertrophy Lab', trainer: 'Aarav Thapa', category: 'strength', level: 'Intermediate', duration: 60, spots: 4 },
  { day: 'tue', time: '7:30 PM', name: 'Core & Stretch', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 45, spots: 9 },

  { day: 'wed', time: '6:00 AM', name: 'Metcon', trainer: 'Sara Shrestha', category: 'cardio', level: 'Advanced', duration: 45, spots: 3 },
  { day: 'wed', time: '9:00 AM', name: 'Strength 101', trainer: 'Bikash Rai', category: 'strength', level: 'Beginner', duration: 60, spots: 8 },
  { day: 'wed', time: '6:30 PM', name: 'Boxing Conditioning', trainer: 'Sara Shrestha', category: 'cardio', level: 'Intermediate', duration: 50, spots: 6 },
  { day: 'wed', time: '8:00 PM', name: 'Yin Yoga', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 60, spots: 10 },

  { day: 'thu', time: '6:30 AM', name: 'Power Yoga', trainer: 'Anjali Gurung', category: 'yoga', level: 'Intermediate', duration: 50, spots: 7 },
  { day: 'thu', time: '7:00 AM', name: 'Sprint Intervals', trainer: 'Sara Shrestha', category: 'cardio', level: 'Advanced', duration: 40, spots: 4 },
  { day: 'thu', time: '6:00 PM', name: 'Deadlift Technique', trainer: 'Bikash Rai', category: 'strength', level: 'Intermediate', duration: 60, spots: 5 },
  { day: 'thu', time: '7:30 PM', name: 'Full-Body Circuit', trainer: 'Aarav Thapa', category: 'strength', level: 'Beginner', duration: 45, spots: 8 },

  { day: 'fri', time: '6:00 AM', name: 'HIIT Burn', trainer: 'Sara Shrestha', category: 'cardio', level: 'Intermediate', duration: 45, spots: 5 },
  { day: 'fri', time: '8:00 AM', name: 'Mobility Reset', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 40, spots: 12 },
  { day: 'fri', time: '6:30 PM', name: 'Olympic Lifting', trainer: 'Bikash Rai', category: 'strength', level: 'Advanced', duration: 75, spots: 3 },
  { day: 'fri', time: '7:45 PM', name: 'Glow & Flow', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 50, spots: 9 },

  { day: 'sat', time: '8:00 AM', name: 'Weekend Warrior', trainer: 'Aarav Thapa', category: 'strength', level: 'Intermediate', duration: 60, spots: 10 },
  { day: 'sat', time: '9:30 AM', name: 'Spin & Sweat', trainer: 'Sara Shrestha', category: 'cardio', level: 'Intermediate', duration: 45, spots: 6 },
  { day: 'sat', time: '11:00 AM', name: 'Family Yoga', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 45, spots: 14 },

  { day: 'sun', time: '8:00 AM', name: 'Open Gym Coaching', trainer: 'Bikash Rai', category: 'strength', level: 'Beginner', duration: 90, spots: 12 },
  { day: 'sun', time: '10:00 AM', name: 'Recovery & Breathwork', trainer: 'Anjali Gurung', category: 'yoga', level: 'Beginner', duration: 50, spots: 12 },
]

export type Transformation = {
  name: string
  age: number
  duration: string
  plan: string
  result: string
  quote: string
}

export const transformations: Transformation[] = [
  {
    name: 'Priya Nair',
    age: 29,
    duration: '6 months',
    plan: 'Standard',
    result: '−11 kg',
    quote: 'I came in wanting to lose weight. I stayed because I finally felt strong.',
  },
  {
    name: 'Aarav Shah',
    age: 34,
    duration: '8 months',
    plan: 'Premium',
    result: '−16 kg',
    quote: 'The coaches rebuilt my relationship with food, training and sleep — in that order.',
  },
  {
    name: 'Sneha Kulkarni',
    age: 31,
    duration: '5 months',
    plan: 'Standard',
    result: '+9 kg lean mass',
    quote: 'Deadlifting my bodyweight was never on my bucket list. Now it is a warm-up.',
  },
]

export type Testimonial = {
  name: string
  role: string
  plan: string
  rating: number
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Kabir Menon',
    role: 'Product designer',
    plan: 'Premium member',
    rating: 5,
    quote:
      'The 6 AM crew is the reason I get out of bed. Coaches know your name, your numbers and exactly when to push you.',
  },
  {
    name: 'Riya Deshpande',
    role: 'Marketing lead',
    plan: 'Standard member',
    rating: 5,
    quote:
      'I have trained at big-box gyms for years. Nothing comes close to the coaching, the equipment or the atmosphere here.',
  },
  {
    name: 'Aditya Rao',
    role: 'Startup founder',
    plan: 'Premium member',
    rating: 5,
    quote:
      'My physio and trainer actually talk to each other. That alone is worth the membership — I have not missed a week since.',
  },
  {
    name: 'Fatima Sheikh',
    role: 'Doctor',
    plan: 'Standard member',
    rating: 5,
    quote:
      'Classes are hard, welcoming and never boring. The timetable makes it genuinely easy to stay consistent around shifts.',
  },
  {
    name: 'Nikhil Joshi',
    role: 'Chartered accountant',
    plan: 'Standard member',
    rating: 5,
    quote:
      'Lost 12 kg and kept it off for over a year. No gimmicks, no shame — just good programming and people who care.',
  },
  {
    name: 'Tara Fernandes',
    role: 'Student',
    plan: 'Basic member',
    rating: 4,
    quote:
      'As a complete beginner I was nervous about walking in. Within two weeks I felt like I belonged on that floor.',
  },
]

export type Faq = { question: string; answer: string }

export const faqs: Faq[] = [
  {
    question: 'Do I need prior gym experience to join?',
    answer:
      'Not at all. Every new member gets a free onboarding session where a coach walks you through the floor, sets up your first programme and teaches the core lifts. Around a third of our members had never touched a barbell before joining.',
  },
  {
    question: 'Can I freeze or cancel my membership?',
    answer:
      'Yes. Monthly plans can be cancelled with 15 days notice. Yearly plans can be frozen for up to 30 days at no cost for travel, illness or work. Just email the front desk and we will handle it — no awkward phone calls.',
  },
  {
    question: 'What are your opening hours?',
    answer:
      'The gym floor is open Monday to Saturday from 5:00 AM to 11:00 PM and Sunday from 6:00 AM to 9:00 PM. Premium members also get keyless access for early-morning and late-night training outside staffed hours.',
  },
  {
    question: 'Is personal training included in the membership?',
    answer:
      'Standard includes one personal training session each month and Premium includes four. Basic members can add sessions whenever they like. Every plan starts with a free movement assessment.',
  },
  {
    question: 'Can I try the gym before joining?',
    answer:
      'Yes — your first week is free. You get full floor access, any group class and a coach-led intro. Book a slot through the contact form or walk in and ask for a trial pass.',
  },
  {
    question: 'Do you have parking, lockers and showers?',
    answer:
      'We have covered two-wheeler and car parking, daily lockers with digital locks, hot showers, towels and a small sauna in the recovery zone. Bring your own padlock if you prefer.',
  },
  {
    question: 'Do you offer nutrition and movement / rehab support?',
    answer:
      'Both are available on-site. Nutrition coaching is included in Premium and can be added to any plan. Movement screening & rehab is a paid add-on with same-week appointments for members. This is general information, not medical advice.',
  },
]
