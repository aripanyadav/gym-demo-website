const BASE_URL = import.meta.env.BASE_URL
const BASE_PREFIX = BASE_URL.replace(/\/+$/, '')

/** Prefix an internal path or asset with the app base (e.g. /gym-demo-website/). */
export function withBase(to: string): string {
  if (
    to === '' ||
    to.startsWith('#') ||
    /^[a-z][a-z0-9+.-]*:/i.test(to) ||
    to.startsWith('//')
  ) {
    return to
  }
  const path = to.startsWith('/') ? to : `/${to}`
  return `${BASE_PREFIX}${path}`
}

/** Resolve a file under `public/` (or bundled asset) against the base URL. */
export function asset(path: string): string {
  const clean = path.replace(/^\/+/, '')
  return `${BASE_PREFIX}/${clean}`
}

export function navigate(to: string): void {
  const target = withBase(to)
  if (window.location.pathname !== target) {
    window.history.pushState({}, '', target)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  window.scrollTo({ top: 0, behavior: 'auto' })
}

export function handleNavClick(to: string) {
  return (event: { preventDefault: () => void }) => {
    event.preventDefault()
    navigate(to)
  }
}
