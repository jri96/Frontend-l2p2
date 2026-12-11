/*
 * Kop boven een sectie, met een klein label erboven.
 *   <SectionTitle label="Werk" titel="Uitgelichte projecten" tekst="..." />
 */
function SectionTitle({ label, titel, tekst, center = false, as: Kop = 'h2' }) {
  return (
    <div className={`mb-4 ${center ? 'text-center mx-auto' : ''}`} style={{ maxWidth: center ? '40rem' : undefined }}>
      {label && <p className="section-label fw-semibold text-primary mb-2">{label}</p>}
      <Kop className="mb-2">{titel}</Kop>
      {tekst && <p className="text-body-secondary mb-0">{tekst}</p>}
    </div>
  )
}

export default SectionTitle
