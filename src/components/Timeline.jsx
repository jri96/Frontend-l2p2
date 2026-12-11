import Badge from 'react-bootstrap/Badge'

/*
 * Verticale tijdlijn voor opleidingen en werkervaring.
 *
 * items: lijst met objecten { titel, subtitel, periode, status, beschrijving, tags }
 * Lege velden worden automatisch overgeslagen.
 */
const statusKleur = {
  Bezig: 'primary',
  'Diploma behaald': 'success',
  'Niet afgerond': 'secondary',
}

function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div key={item.titel} className="timeline-item pb-4">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
            <h3 className="h5 mb-0">{item.titel}</h3>
            {item.status && (
              <Badge bg={`${statusKleur[item.status] ?? 'primary'}-subtle`} text={`${statusKleur[item.status] ?? 'primary'}-emphasis`}>
                {item.status}
              </Badge>
            )}
          </div>

          {(item.subtitel || item.periode) && (
            <p className="text-body-secondary small mb-2">
              {[item.subtitel, item.periode].filter(Boolean).join(' · ')}
            </p>
          )}

          {item.beschrijving && <p className="mb-2">{item.beschrijving}</p>}

          {item.tags?.length > 0 && (
            <div className="d-flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <Badge key={tag} bg="body-secondary" text="body" className="fw-medium">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default Timeline
