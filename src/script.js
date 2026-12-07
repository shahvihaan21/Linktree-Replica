const { links, socialImages } = window.siteData || { links: [], socialImages: {} }

const icons = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="M15 22v-3.87c.04-1 .39-1.96 1-2.75 3.28-.37 6.72-1.61 6.72-7.29a5.7 5.7 0 0 0-1.5-3.9A5.3 5.3 0 0 0 21.08.35S19.86 0 17 1.89a13.4 13.4 0 0 0-7 0C7.14 0 5.92.35 5.92.35a5.3 5.3 0 0 0-.14 3.84 5.7 5.7 0 0 0-1.5 3.9c0 5.67 3.44 6.91 6.72 7.29.61.78.96 1.74 1 2.75V22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path><path d="M9 19c-3 .92-3-1.5-4.2-1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"></path></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM6 9H2v12h4zM4 6.5A2.25 2.25 0 1 0 4 2a2.25 2.25 0 0 0 0 4.5Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><rect width="18" height="18" x="3" y="3" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="1.8"></rect><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"></circle><circle cx="17.3" cy="6.7" r="1" fill="currentColor"></circle></svg>',
  globe: '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"></path></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg>',
}

/**
 * Parse a trusted, static SVG string into a live SVG element.
 */
function parseSVG(svgString) {
  const tpl = document.createElement('template')
  tpl.innerHTML = svgString.trim()
  return tpl.content.firstElementChild
}

/**
 * Allow only safe http(s), mailto, or relative paths (rejecting javascript:, data:, //, etc.).
 */
function isSafeUrl(url) {
  if (typeof url !== 'string') return false
  const trimmed = url.trim()
  if (!trimmed) return false
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) && !trimmed.startsWith('//')) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:'
  } catch {
    return false
  }
}

function makeAnchor(link, className, label) {
  const a = document.createElement('a')
  a.className = className
  a.href = isSafeUrl(link.url) ? link.url : '#'
  a.setAttribute('aria-label', label)
  if (!link.internal) {
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
  }
  return a
}

function renderNavigation() {
  const socialList = document.querySelector('#socials')
  const linkList = document.querySelector('#link-list')
  if (!socialList || !linkList || !Array.isArray(links)) return

  // ── Social icons ──────────────────────────────────────
  const activeSocials = links.filter((link) => socialImages && socialImages[link.icon])
  if (activeSocials.length > 0) {
    socialList.replaceChildren()
    activeSocials.forEach((link) => {
      const a = makeAnchor(link, 'social-link', 'Vihaan Shah on ' + link.title)
      const img = document.createElement('img')
      img.src = socialImages[link.icon]
      img.alt = ''
      img.width = 36
      img.height = 36
      img.loading = 'lazy'
      a.appendChild(img)
      socialList.appendChild(a)
    })
  }

  // ── Link cards ────────────────────────────────────────
  if (links.length > 0) {
    linkList.replaceChildren()
    links.forEach((link, idx) => {
      const a = makeAnchor(link, 'link-card', link.title + ': ' + link.subtitle)
      a.style.animationDelay = (0.30 + idx * 0.05).toFixed(2) + 's'

      // Icon wrapper
      const iconSpan = document.createElement('span')
      iconSpan.className = 'link-icon'
      if (icons[link.icon]) {
        iconSpan.appendChild(parseSVG(icons[link.icon]))
      }

      // Copy wrapper
      const copySpan = document.createElement('span')
      copySpan.className = 'link-copy'

      const strong = document.createElement('strong')
      strong.textContent = link.title

      const small = document.createElement('small')
      small.textContent = link.subtitle

      copySpan.appendChild(strong)
      copySpan.appendChild(small)

      // Arrow wrapper
      const arrowSpan = document.createElement('span')
      arrowSpan.className = 'arrow'
      arrowSpan.appendChild(parseSVG(icons.arrow))

      a.appendChild(iconSpan)
      a.appendChild(copySpan)
      a.appendChild(arrowSpan)
      linkList.appendChild(a)
    })
  }
}

function enableAboutToggle() {
  const about = document.querySelector('#about')
  const trigger = about?.querySelector('.about-trigger')
  const content = about?.querySelector('.about-content')
  if (!about || !trigger || !content) return

  trigger.addEventListener('click', () => {
    const isOpen = about.classList.toggle('is-open')
    trigger.setAttribute('aria-expanded', String(isOpen))
    content.setAttribute('aria-hidden', String(!isOpen))
  })
}

// Initialize on DOMContentLoaded or immediately if already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    renderNavigation()
    enableAboutToggle()
  })
} else {
  renderNavigation()
  enableAboutToggle()
}
