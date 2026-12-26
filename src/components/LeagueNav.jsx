import LeagueTab from './LeagueTab'

function LeagueNav({ leagues, active, onSelect }) {
  return (
    <nav className="flex gap-2">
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