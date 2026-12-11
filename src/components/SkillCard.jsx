import Card from 'react-bootstrap/Card'
import ProgressBar from 'react-bootstrap/ProgressBar'

/* Card met één categorie vaardigheden en een balkje per vaardigheid */
function SkillCard({ categorie, icoon, items }) {
  return (
    <Card className="h-100">
      <Card.Body>
        <div className="d-flex align-items-center gap-3 mb-3">
          <span className="icon-circle rounded-circle bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center fs-5">
            <i className={`bi ${icoon}`} aria-hidden="true" />
          </span>
          <Card.Title as="h3" className="h5 mb-0">
            {categorie}
          </Card.Title>
        </div>

        {items.map((skill) => (
          <div key={skill.naam} className="mb-3">
            <div className="d-flex justify-content-between small mb-1">
              <span className="fw-medium">{skill.naam}</span>
              <span className="text-body-secondary">{skill.niveau}%</span>
            </div>
            <ProgressBar now={skill.niveau} aria-label={`${skill.naam}: ${skill.niveau}%`} />
          </div>
        ))}
      </Card.Body>
    </Card>
  )
}

export default SkillCard
