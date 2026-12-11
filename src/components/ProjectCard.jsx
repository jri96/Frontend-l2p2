import { Link } from 'react-router'
import Card from 'react-bootstrap/Card'
import Badge from 'react-bootstrap/Badge'
import ProjectCover from './ProjectCover.jsx'
import TechBadges from './TechBadges.jsx'

/*
 * Card voor één project (gebruikt op Home en Projecten).
 * De hele card is klikbaar dankzij de Bootstrap-class "stretched-link".
 */
function ProjectCard({ project, maxBadges = 4 }) {
  return (
    <Card className="project-card h-100 overflow-hidden">
      <ProjectCover project={project} className="card-img-top rounded-0" />

      <Card.Body className="d-flex flex-column">
        <div className="d-flex flex-wrap gap-2 mb-2">
          <Badge bg="primary-subtle" text="primary-emphasis">
            {project.categorie}
          </Badge>
          {project.team && (
            <Badge bg="secondary-subtle" text="secondary-emphasis">
              {project.team}
            </Badge>
          )}
        </div>

        <Card.Title as="h3" className="h5">
          <Link to={`/projecten/${project.slug}`} className="stretched-link text-body text-decoration-none">
            {project.titel}
          </Link>
        </Card.Title>
        <Card.Text className="text-body-secondary flex-grow-1">{project.samenvatting}</Card.Text>

        <TechBadges technieken={project.technieken} max={maxBadges} />
      </Card.Body>
    </Card>
  )
}

export default ProjectCard
