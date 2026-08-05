import './style.css'

const header = document.querySelector<HTMLElement>('[data-header]')
const hero = document.querySelector<HTMLElement>('[data-hero]')
const nav = document.querySelector<HTMLElement>('[data-nav]')
const navToggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]')
const mobileActions = document.querySelector<HTMLElement>('[data-mobile-actions]')
const yearNodes = document.querySelectorAll<HTMLElement>('[data-year]')

const closeNavigation = () => {
  if (!navToggle) {
    return
  }

  navToggle.setAttribute('aria-expanded', 'false')
  document.body.classList.remove('nav-open')
}

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true'
  navToggle.setAttribute('aria-expanded', String(!isOpen))
  document.body.classList.toggle('nav-open', !isOpen)
})

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation)
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeNavigation()
  }
})

const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 24)
}

window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

if (hero && mobileActions && 'IntersectionObserver' in window) {
  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      mobileActions.classList.toggle('is-visible', !entry.isIntersecting)
    },
    { threshold: 0.15 },
  )

  heroObserver.observe(hero)
} else {
  mobileActions?.classList.add('is-visible')
}

const currentYear = String(new Date().getFullYear())
yearNodes.forEach((node) => {
  node.textContent = currentYear
})
