export function navigate(to: string): void {
  if (window.location.pathname !== to) {
    window.history.pushState({}, '', to)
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
