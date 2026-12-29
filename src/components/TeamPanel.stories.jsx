import preview from '../../.storybook/preview'
import TeamPanel from './TeamPanel'

const logo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 26'%3E%3Cpath d='M1 1h20v12c0 7-5 11-10 12C6 24 1 20 1 13z' fill='%236b7280'/%3E%3C/svg%3E"

const team = (id, displayName) => ({ id, displayName, logos: [{ href: logo }] })

// Seis partidos con la forma de ESPN: alternan casa y fuera, y los tres resultados
function scheduleResponse(upcoming) {
  const scores = [['3', '0'], ['5', '0'], ['1', '1'], ['2', '1'], ['1', '2'], ['0', '0']]
  const events = scores.map(([ours, theirs], i) => ({
    date: new Date(Date.UTC(2026, upcoming ? 11 : 8, 1 + i * 7, 19)).toISOString(),
    competitions: [
      {
        timeValid: i < 3,
        status: {
          type: upcoming
            ? { completed: false, state: 'pre', description: 'Scheduled' }
            : { completed: true, state: 'post', description: 'Full Time' },
        },
        competitors: [
          { homeAway: i % 2 ? 'home' : 'away', score: { displayValue: ours }, team: team('101', 'Real Costa') },
          { homeAway: i % 2 ? 'away' : 'home', score: { displayValue: theirs }, team: team('999', `Rival ${i + 1}`) },
        ],
      },
    ],
  }))
  return { events }
}

// Sin red: sustituye fetch por la respuesta indicada y lo restaura al terminar
const withFetch = (fakeFetch) => () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = fakeFetch
  return () => {
    globalThis.fetch = originalFetch
  }
}

const respond = (getData) => async (url) => ({
  ok: true,
  status: 200,
  json: async () => getData(String(url)),
})

const meta = preview.meta({
  title: 'Componentes/TeamPanel',
  component: TeamPanel,
  tags: ['autodocs'],
  args: { leagueId: 'esp.1', teamId: '101', ourTeamName: 'Real Costa', ourTeamLogo: logo },
  // Cada story sustituye fetch: en la página de documentación se pisarían, así que van aisladas
  parameters: { docs: { story: { inline: false, height: '420px' } } },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[62.5rem]">
        <Story />
      </div>
    ),
  ],
})

export const ConPartidos = meta.story({
  beforeEach: withFetch(respond((url) => scheduleResponse(url.includes('fixture=true')))),
})

export const Cargando = meta.story({ beforeEach: withFetch(() => new Promise(() => {})) })

export const SinPartidos = meta.story({ beforeEach: withFetch(respond(() => ({ events: [] }))) })

export const ConError = meta.story({
  beforeEach: withFetch(async () => ({ ok: false, status: 500 })),
})
