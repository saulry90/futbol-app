import { useState } from 'react'
import MatchRow from './MatchRow'
import PanelMessage from './PanelMessage'
import ShowMoreButton from './ShowMoreButton'
import { useTeamSchedule } from '../hooks/useTeamSchedule'

const INITIAL_VISIBLE = 5

function MatchList({ leagueId, teamId, ourTeamName, ourTeamLogo, type }) {
  const { matches, status } = useTeamSchedule(leagueId, teamId, type)
  const [showAll, setShowAll] = useState(false)

  if (status === 'loading') return <PanelMessage>Cargando partidos...</PanelMessage>
  if (status === 'error') return <PanelMessage>No se pudieron cargar los partidos.</PanelMessage>
  if (matches.length === 0) return <PanelMessage>No hay partidos disponibles.</PanelMessage>

  const displayedMatches = showAll ? matches : matches.slice(0, INITIAL_VISIBLE)

  return (
    <>
      <ul>
        {displayedMatches.map((match) => (
          <MatchRow
            key={`${match.date}-${match.opponent}`}
            match={match}
            ourTeamName={ourTeamName}
            ourTeamLogo={ourTeamLogo}
          />
        ))}
      </ul>
      {matches.length > INITIAL_VISIBLE && (
        <div className="flex justify-center py-standings-16">
          <ShowMoreButton
            label={showAll ? 'Mostrar menos' : 'Mostrar más'}
            expanded={showAll}
            onClick={() => setShowAll(!showAll)}
          />
        </div>
      )}
    </>
  )
}

export default MatchList
