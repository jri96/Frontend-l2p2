import Badge from 'react-bootstrap/Badge'

/*
 * Lijst met techniek-badges, bijv. "React", "Laravel".
 * Met "max" toon je er maar een paar, plus een "+3"-badge.
 */
function TechBadges({ technieken = [], max }) {
  const zichtbaar = max ? technieken.slice(0, max) : technieken
  const rest = technieken.length - zichtbaar.length

  return (
    <div className="d-flex flex-wrap gap-2">
      {zichtbaar.map((techniek) => (
        <Badge key={techniek} bg="body-secondary" text="body" className="fw-medium">
          {techniek}
        </Badge>
      ))}
      {rest > 0 && (
        <Badge bg="body-secondary" text="body" className="fw-medium">
          +{rest}
        </Badge>
      )}
    </div>
  )
}

export default TechBadges
