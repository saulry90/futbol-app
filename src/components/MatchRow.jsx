import ResultBadge from './ResultBadge'
import { formatDate, formatDateTime, getMatchResult, getStatusLabel } from '../utils/matchHelpers'

// En móvil: escudo, nombre y goles. Desde tablet los goles van en el centro de la
// fila y el local se invierte (nombre y escudo) para quedar pegado al marcador.
function Team({ name, logo, goals, isOurs, isHome }) {
  const hasGoals = goals != null

  return (
    <div
      className={`col-start-2 flex min-w-0 items-center gap-standings-8 md:row-start-1 ${
        isHome ? 'row-start-1 md:flex-row-reverse' : 'row-start-2 md:col-start-4'
      }`}
    >
      <img src={logo} alt="" className="h-[26px] w-[22px] shrink-0 object-contain" />
      <span
        title={name}
        className={`truncate md:w-auto md:flex-1 ${hasGoals ? 'w-[7.5rem]' : 'flex-1'} ${
          isHome ? 'md:text-right' : ''
        } ${isOurs ? 'text-standings-body-sm-semibold' : 'text-standings-body-sm-regular'}`}
      >
        {name}
      </span>
      {hasGoals && (
        <span className="w-5 shrink-0 text-standings-body-sm-semibold md:hidden">{goals}</span>
      )}
    </div>
  )
}

function MatchRow({ match, ourTeamName, ourTeamLogo }) {
  const isHome = match.homeAway === 'home'
  const result = match.completed ? getMatchResult(match.ourScore, match.oppScore) : null
  const statusLabel = getStatusLabel(match)

  const ourTeam = {
    name: ourTeamName,
    logo: ourTeamLogo,
    goals: result ? match.ourScore : null,
    isOurs: true,
  }
  const opponent = {
    name: match.opponent,
    logo: match.opponentLogo,
    goals: result ? match.oppScore : null,
    isOurs: false,
  }
  // El local va siempre primero, juegue donde juegue nuestro equipo
  const [home, away] = isHome ? [ourTeam, opponent] : [opponent, ourTeam]

  const showTime = !match.completed && match.hasTime
  const date = showTime ? formatDateTime(match.date) : formatDate(match.date)

  return (
    <li className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-x-standings-12 gap-y-standings-4 border-b border-standings-surface-subtle py-standings-12 text-standings-text-primary md:h-12 md:grid-cols-[7rem_minmax(0,1fr)_4rem_minmax(0,1fr)_7rem] md:gap-x-standings-16 md:py-standings-0">
      <div className="col-start-1 row-span-2 row-start-1 text-standings-body-sm-regular text-standings-text-secondary md:row-span-1">
        {date}
        {statusLabel && (
          <span className="block text-standings-label-xs-semibold md:hidden">{statusLabel}</span>
        )}
      </div>

      <Team {...home} isHome />

      <div className="col-start-3 row-start-1 hidden justify-center whitespace-nowrap md:flex">
        {result ? (
          <span className="text-standings-body-sm-semibold">
            {home.goals} - {away.goals}
          </span>
        ) : (
          <span className="text-standings-body-sm-regular text-standings-text-secondary">
            {statusLabel ?? 'vs'}
          </span>
        )}
      </div>

      <Team {...away} />

      {result && (
        <div className="col-start-3 row-span-2 row-start-1 justify-self-end md:col-start-5 md:row-span-1">
          <ResultBadge result={result} />
        </div>
      )}
    </li>
  )
}

export default MatchRow
