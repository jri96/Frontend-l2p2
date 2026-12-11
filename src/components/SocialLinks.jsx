import Button from 'react-bootstrap/Button'
import profile from '../data/profile.js'

/*
 * Ronde knoppen naar GitHub, LinkedIn en e-mail.
 * Een link die leeg is in profile.js wordt automatisch niet getoond.
 */
function SocialLinks({ size = 'sm' }) {
  const links = [
    { href: profile.github, icoon: 'bi-github', label: 'GitHub' },
    { href: profile.linkedin, icoon: 'bi-linkedin', label: 'LinkedIn' },
    { href: profile.email && `mailto:${profile.email}`, icoon: 'bi-envelope', label: 'E-mail' },
  ].filter((link) => link.href)

  return (
    <div className="d-inline-flex gap-2">
      {links.map((link) => (
        <Button
          key={link.label}
          href={link.href}
          variant="outline-primary"
          size={size}
          target={link.href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
          aria-label={link.label}
          title={link.label}
        >
          <i className={`bi ${link.icoon}`} aria-hidden="true" />
        </Button>
      ))}
    </div>
  )
}

export default SocialLinks
