import LeagueTab from './LeagueTab'

function LeagueNav({ leagues, active, onSelect }) {
  return (
    <nav
      aria-label="Ligas"
      className="-m-0.5 flex gap-standings-8 overflow-x-auto p-0.5"
    >
      {leagues.map((league) => (
        <LeagueTab
          key={league.id}
          label={league.name}
          active={active === league.id}
          onClick={() => onSelect(league.id)}
        />
      ))}
    </nav>
  )
}

export default LeagueNav