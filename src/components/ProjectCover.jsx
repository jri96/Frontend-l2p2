import asset from '../utils/asset.js'
/*
 * Afbeelding bovenaan een project.
 * - Heeft het project een "afbeelding" in projects.js? Dan wordt die getoond.
 * - Zo niet, dan maken we een kleurverloop met een icoon.
 */
function ProjectCover({ project, className = '' }) {
  const [kleur1, kleur2] = project.kleuren ?? ['#6c5ce7', '#00b894']

  if (project.afbeelding) {
    return (
      <div className={`project-cover overflow-hidden ${className}`}>
        <img src={asset(project.afbeelding)} alt={`Screenshot van ${project.titel}`} className="w-100 h-100" />
      </div>
    )
  }

  return (
    <div
      className={`project-cover d-flex align-items-center justify-content-center text-white ${className}`}
      style={{ background: `linear-gradient(135deg, ${kleur1}, ${kleur2})` }}
      aria-hidden="true"
    >
      <i className={`bi ${project.icoon ?? 'bi-code-slash'}`} />
    </div>
  )
}

export default ProjectCover
