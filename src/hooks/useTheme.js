import { useEffect, useState } from 'react'

const OPSLAG_SLEUTEL = 'portfolio-thema'

/*
 * Licht/donker thema.
 * Bootstrap 5.3 kijkt naar het attribuut data-bs-theme op <html>.
 * De keuze wordt in localStorage bewaard, zodat hij bij een volgend
 * bezoek onthouden wordt.
 */
export default function useTheme() {
  const [thema, setThema] = useState(
    () => document.documentElement.getAttribute('data-bs-theme') || 'light',
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', thema)
    try {
      localStorage.setItem(OPSLAG_SLEUTEL, thema)
    } catch {
      // localStorage kan geblokkeerd zijn (bijv. privé-venster): dan onthouden we het niet
    }
  }, [thema])

  const wissel = () => setThema((huidig) => (huidig === 'dark' ? 'light' : 'dark'))

  return { thema, wissel }
}
