/**
 * Mobile landing page interactions:
 * - Provides one-tap email copy feedback
 */

function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn')
  if (!copyBtn) return

  let resetTimer = null

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email')
    if (!email) return

    try {
      await navigator.clipboard.writeText(email)
      copyBtn.textContent = 'Copied'
      copyBtn.setAttribute('aria-label', 'Email address copied to clipboard')
    } catch {
      copyBtn.textContent = 'Use link'
    }

    if (resetTimer) {
      window.clearTimeout(resetTimer)
    }

    resetTimer = window.setTimeout(() => {
      copyBtn.textContent = 'Copy'
      copyBtn.setAttribute('aria-label', `Copy email address ${email}`)
    }, 2000)
  })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCopyEmail)
} else {
  initCopyEmail()
}
