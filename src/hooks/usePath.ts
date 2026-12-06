import { useEffect, useState } from 'react'

const BASE_URL = import.meta.env.BASE_URL
const BASE_PREFIX = BASE_URL.replace(/\/+$/, '')

function normalize(path: string): string {
  let value = path
  if (BASE_PREFIX && (value === BASE_PREFIX || value.startsWith(`${BASE_PREFIX}/`))) {
    value = value.slice(BASE_PREFIX.length)
  }
  const trimmed = value.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function usePath(): string {
  const [path, setPath] = useState(() => normalize(window.location.pathname))

  useEffect(() => {
    const update = () => setPath(normalize(window.location.pathname))
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  return path
}
