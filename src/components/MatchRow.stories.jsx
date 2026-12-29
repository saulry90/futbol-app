import preview from '../../.storybook/preview'
import MatchRow from './MatchRow'

const logo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 26'%3E%3Cpath d='M1 1h20v12c0 7-5 11-10 12C6 24 1 20 1 13z' fill='%236b7280'/%3E%3C/svg%3E"

const finished = {
  date: '2026-12-13T19:00Z',
  hasTime: true,
  opponent: 'Atlético Norte',
  opponentLogo: logo,
  homeAway: 'home',
  ourScore: '5',
  oppScore: '0',
  completed: true,
  state: 'post',
}

const scheduled = {
  ...finished,
  date: '2027-01-03T15:15Z',
  ourScore: undefined,
  oppScore: undefined,
  completed: false,
  state: 'pre',
}

// La disposición de móvil o de tablet y escritorio depende del ancho de la ventana
const meta = preview.meta({
  title: 'Componentes/MatchRow',
  component: MatchRow,
  tags: ['autodocs'],
  args: { ourTeamName: 'Real Costa', ourTeamLogo: logo },
  decorators: [
    (Story) => (
      <ul className="max-w-[59rem]">
        <Story />
      </ul>
    ),
  ],
})

export const Jugado = meta.story({ args: { match: finished } })

export const JugadoFueraDeCasa = meta.story({
  args: { match: { ...finished, homeAway: 'away', ourScore: '1', oppScore: '2' } },
})

export const Programado = meta.story({ args: { match: scheduled } })

export const HoraSinFijar = meta.story({ args: { match: { ...scheduled, hasTime: false } } })

export const Aplazado = meta.story({
  args: { match: { ...scheduled, hasTime: false, state: 'post', statusName: 'STATUS_POSTPONED' } },
})
