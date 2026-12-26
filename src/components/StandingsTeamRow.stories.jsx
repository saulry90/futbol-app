import preview from '../../.storybook/preview'
import StandingsTeamRow from './StandingsTeamRow'
import StandingsTableHeader from './StandingsTableHeader'

// Escudo de muestra incrustado, para no depender de la red
const logo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 26'%3E%3Cpath d='M1 1h20v12c0 7-5 11-10 12C6 24 1 20 1 13z' fill='%236b7280'/%3E%3C/svg%3E"

const team = {
  teamId: '1',
  position: '1',
  name: 'FC Barcelona',
  logo,
  gamesPlayed: '38',
  wins: '28',
  ties: '6',
  losses: '4',
  goalDifference: '+52',
  points: '90',
}

// Un <tr> solo no es HTML válido; la cabecera permite comprobar la alineación.
const meta = preview.meta({
  title: 'Componentes/StandingsTeamRow',
  component: StandingsTeamRow,
  tags: ['autodocs'],
  args: { team },
  decorators: [
    (Story) => (
      <table className="w-full border-collapse">
        <StandingsTableHeader />
        <tbody>
          <Story />
        </tbody>
      </table>
    ),
  ],
})

export const SinZona = meta.story()

export const Resaltada = meta.story({ args: { isHighlighted: true } })

export const Champions = meta.story({
  args: { zoneColor: 'var(--color-standings-zone-champions-league)' },
})

export const EuropaLeague = meta.story({
  args: {
    team: { ...team, position: '5' },
    zoneColor: 'var(--color-standings-zone-europa-league)',
  },
})

export const ConferenceLeague = meta.story({
  args: {
    team: { ...team, position: '6' },
    zoneColor: 'var(--color-standings-zone-conference-league)',
  },
})

export const Descenso = meta.story({
  args: {
    team: { ...team, position: '18', points: '31' },
    zoneColor: 'var(--color-standings-zone-relegation)',
  },
})

export const NombreLargo = meta.story({
  args: { team: { ...team, name: 'Borussia Mönchengladbach' } },
})
