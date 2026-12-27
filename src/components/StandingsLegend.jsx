function StandingsLegend({ zones }) {
  return (
    <ul
      aria-label="Zonas de la clasificación"
      className="flex flex-wrap gap-standings-12 rounded-b-standings-8 bg-standings-surface-dark p-standings-12 text-standings-label-xs-semibold text-standings-text-inverse"
    >
      {zones.map(({ label, color }) => (
        <li key={label} className="flex items-center gap-standings-8">
          <span aria-hidden="true" className="size-2.5 shrink-0" style={{ backgroundColor: color }} />
          {label}
        </li>
      ))}
    </ul>
  )
}

export default StandingsLegend
