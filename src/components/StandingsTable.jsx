import { Fragment, useState } from 'react'
import StandingsLegend from './StandingsLegend'
import StandingsTableHeader from './StandingsTableHeader'
import StandingsTeamRow from './StandingsTeamRow'
import TeamSchedule from './TeamSchedule'
import { useStandings } from '../hooks/useStandings'
import { zoneStyles } from '../data/zones'

// Nombre y color de la zona de un equipo: los nuestros si la conocemos,
// y si no, los que manda ESPN
function getZone(team) {
  const known = zoneStyles[team.zone]
  return {
    label: known?.label ?? team.zone,
    color: known?.color ?? team.zoneColor,
  }
}

function StandingsTable({ leagueId }) {
  const { standings, status } = useStandings(leagueId)
  const [selectedTeam, setSelectedTeam] = useState(null)

  if (status === 'loading') {
    return <p>Cargando tabla...</p>
  }

  if (status === 'error') {
    return <p>No se pudo cargar la tabla. Inténtalo más tarde.</p>
  }

  const zones = new Map()
  standings.forEach((team) => {
    const { label, color } = getZone(team)
    if (team.zone && !zones.has(label)) {
      zones.set(label, color)
    }
  })

  return (
    <div className="overflow-hidden">
      <table className="w-full border-collapse">
        <StandingsTableHeader />
        <tbody>
        {standings.map((team, index) => (
          <Fragment key={team.teamId}>
            <StandingsTeamRow
              team={team}
              zoneColor={getZone(team).color}
              isHighlighted={index % 2 === 0}
              isExpanded={selectedTeam?.teamId === team.teamId}
              onToggle={() => {
                setSelectedTeam((prev) => (prev?.teamId === team.teamId ? null : team))
              }}
            />

            {selectedTeam?.teamId === team.teamId && (
              <tr>
                <td colSpan={8} className="p-0">
                  <div className="p-3 bg-slate-50">
                    <TeamSchedule
                      leagueId={leagueId}
                      teamId={team.teamId}
                      ourTeamName={team.name}
                      ourTeamLogo={team.logo}
                    />
                  </div>
                </td>
              </tr>
            )}
          </Fragment>
        ))}
        </tbody>
      </table>
      {zones.size > 0 && (
        <StandingsLegend zones={[...zones].map(([label, color]) => ({ label, color }))} />
      )}
    </div>
  )
}

export default StandingsTable