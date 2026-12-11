import { useEffect } from 'react'
import profile from '../data/profile.js'

/*
 * Zet de titel van het browsertabblad, bijv. "Projecten | Joeri Splinter".
 * Gebruik: usePageTitle('Projecten')
 */
export default function usePageTitle(titel) {
  useEffect(() => {
    document.title = titel ? `${titel} | ${profile.naam}` : `${profile.naam} – Portfolio`
  }, [titel])
}
