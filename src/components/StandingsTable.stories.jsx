import preview from '../../.storybook/preview'
import StandingsTable from './StandingsTable'

const logo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 26'%3E%3Cpath d='M1 1h20v12c0 7-5 11-10 12C6 24 1 20 1 13z' fill='%236b7280'/%3E%3C/svg%3E"

const names = [
  'Real Costa', 'Atlético Norte', 'Deportivo Sur', 'Unión Levante', 'Racing Valle',
  'Sporting Alba', 'Athletic Puerto', 'CF Montaña', 'Villa United', 'Club Ribera',
  'Real Campo', 'Estrella Roja', 'Borussia Mönchengladbach', 'Ciudad Vieja', 'Olímpico Mar',
  'Juventud Este', 'Real Pinar', 'Atlético Lago', 'Deportivo Río', 'Unión Cerro',
]

// Zona de ESPN según la posición (1-based)
function zoneFor(position) {
  if (position <= 4) return { description: 'Champions League', color: '#81D6AC' }
  if (position === 5) return { description: 'Europa League', color: '#4A90E2' }
  if (position === 6) return { description: 'Conference League qualifying', color: '#75C03C' }
  if (position >= 18) return { description: 'Relegation', color: '#DC2626' }
  return undefined
}

const stat = (name, displayValue) => ({ name, displayValue })

const standingsResponse = {
  children: [
    {
      standings: {
        entries: names.map((name, i) => {
          const position = i + 1
          const points = 90 - i * 3
          return {
            team: { id: String(100 + position), displayName: name, logos: [{ href: logo }] },
            stats: [
              stat('rank', String(position)),
              stat('gamesPlayed', '38'),
              stat('wins', String(28 - i)),
              stat('ties', '6'),
              stat('losses', String(4 + i)),
              stat('pointDifferential', i < 10 ? `+${40 - i * 4}` : `${-i * 2}`),
              stat('points', String(points)),
            ],
            note: zoneFor(position),
          }
        }),
      },
    },
  ],
}

function scheduleResponse(url) {
  const teamId = url.match(/teams\/(\d+)\//)?.[1]
  const upcoming = url.includes('fixture=true')
  const events = Array.from({ length: 6 }, (_, i) => ({
    date: new Date(Date.UTC(2026, upcoming ? 11 : 8, 1 + i * 7, 19)).toISOString(),
    competitions: [
      {
        status: {
          type: {
            completed: !upcoming,
            state: upcoming ? 'pre' : 'post',
            description: upcoming ? 'Scheduled' : 'Full Time',
          },
        },
        competitors: [
          { homeAway: 'home', score: { displayValue: '2' }, team: { id: teamId, displayName: 'Local', logos: [{ href: logo }] } },
          { homeAway: 'away', score: { displayValue: '1' }, team: { id: '999', displayName: `Rival ${i + 1}`, logos: [{ href: logo }] } },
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

const meta = preview.meta({
  title: 'Componentes/StandingsTable',
  component: StandingsTable,
  tags: ['autodocs'],
  args: { leagueId: 'esp.1' },
  // Cada story sustituye fetch: en la página de documentación se pisarían, así que van aisladas
  parameters: { docs: { story: { inline: false, height: '160px' } } },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[62.5rem]">
        <Story />
      </div>
    ),
  ],
})

export const PorDefecto = meta.story({
  parameters: { docs: { story: { height: '1100px' } } },
  beforeEach: withFetch(async (url) => ({
    ok: true,
    status: 200,
    json: async () =>
      String(url).includes('/standings') ? standingsResponse : scheduleResponse(String(url)),
  })),
})

export const Cargando = meta.story({ beforeEach: withFetch(() => new Promise(() => {})) })

export const ConError = meta.story({
  beforeEach: withFetch(async () => ({ ok: false, status: 500 })),
})
