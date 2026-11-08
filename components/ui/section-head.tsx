export default function SectionHead({
  n,
  label,
  note,
}: {
  n: string
  label: string
  note?: string
}) {
  return (
    <div className="section-head">
      <span className="section-n mono">{n}</span>
      <span className="section-label">{label}</span>
      <span className="section-rule" aria-hidden="true" />
      {note ? <span className="section-note mono">{note}</span> : null}
    </div>
  )
}
