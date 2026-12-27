// Mismos anchos y gaps que StandingsTableHeader. Sin padding vertical: con él,
// el círculo de puntos (28 px) haría crecer la fila de 48 px.
const cell = 'box-content'

function StandingsTeamRow({ team, zoneColor, isHighlighted = false, isExpanded = false, onToggle }) {
  return (
    <tr
      onClick={onToggle}
      className={`h-12 cursor-pointer text-standings-text-primary ${
        isHighlighted ? 'bg-standings-surface-subtle' : 'bg-standings-background-page'
      }`}
    >
      {/* 6 px de la barra de zona (absoluta) + gap general */}
      <td
        className={`${cell} relative w-6 pl-[calc(0.375rem+var(--spacing-standings-12))] text-left text-standings-rank-md-bold md:pl-[calc(0.375rem+var(--spacing-standings-16))]`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5"
          style={{ backgroundColor: zoneColor ?? 'var(--color-standings-zone-none)' }}
        />
        {team.position}
      </td>
      {/* max-w-0: el nombre se corta con "…" en vez de ensanchar la columna */}
      <td className={`${cell} max-w-0 pl-standings-8 text-left`}>
        <button
          type="button"
          aria-expanded={isExpanded}
          title={team.name}
          className="flex w-full min-w-0 cursor-pointer items-center gap-standings-8 text-left text-standings-body-sm-semibold outline-standings-action-focus focus-visible:outline-2"
        >
          <img src={team.logo} alt="" className="h-[26px] w-[22px] shrink-0 object-contain" />
          <span className="min-w-0 truncate">{team.name}</span>
        </button>
      </td>
      <td
        className={`${cell} w-8 pl-standings-12 text-right text-standings-body-sm-regular md:pl-standings-16`}
      >
        {team.gamesPlayed}
      </td>
      <td
        className={`${cell} hidden w-8 pl-standings-4 text-right text-standings-body-sm-regular md:table-cell md:pl-standings-32`}
      >
        {team.wins}
      </td>
      <td
        className={`${cell} hidden w-8 pl-standings-4 text-right text-standings-body-sm-regular md:table-cell md:pl-standings-32`}
      >
        {team.ties}
      </td>
      <td
        className={`${cell} hidden w-8 pl-standings-4 text-right text-standings-body-sm-regular md:table-cell md:pl-standings-32`}
      >
        {team.losses}
      </td>
      <td
        className={`${cell} w-10 pl-standings-4 text-right text-standings-body-sm-regular md:pl-standings-32`}
      >
        {team.goalDifference}
      </td>
      <td className={`${cell} w-7 pl-standings-24 pr-standings-12 md:pl-standings-48`}>
        <div className="flex size-7 items-center justify-center rounded-standings-999 bg-standings-surface-points-badge text-standings-body-sm-semibold text-standings-text-inverse">
          {team.points}
        </div>
      </td>
    </tr>
  )
}

export default StandingsTeamRow
