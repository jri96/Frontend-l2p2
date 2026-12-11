import Button from 'react-bootstrap/Button'
import useTheme from '../hooks/useTheme.js'

/* Knop om te wisselen tussen licht en donker thema */
function ThemeToggle() {
  const { thema, wissel } = useTheme()
  const isDonker = thema === 'dark'

  return (
    <Button
      variant="outline-secondary"
      size="sm"
      onClick={wissel}
      aria-label={isDonker ? 'Schakel naar licht thema' : 'Schakel naar donker thema'}
      title={isDonker ? 'Licht thema' : 'Donker thema'}
    >
      <i className={`bi ${isDonker ? 'bi-sun' : 'bi-moon-stars'}`} aria-hidden="true" />
      <span className="d-md-none ms-2">{isDonker ? 'Licht thema' : 'Donker thema'}</span>
    </Button>
  )
}

export default ThemeToggle
