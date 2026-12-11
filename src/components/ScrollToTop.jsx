import { useEffect } from 'react'
import { useLocation } from 'react-router'

/*
 * Bij het wisselen van pagina blijft de browser normaal op dezelfde
 * scrollpositie staan. Dit component scrollt dan terug naar boven.
 * Staat er een #anker in de url (bijv. /over-mij#opleidingen),
 * dan scrollen we naar dat onderdeel.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Even wachten tot de nieuwe pagina getekend is
      const timer = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default ScrollToTop
