import preview from '../../.storybook/preview'
import Header from './Header'
import { leagues } from '../data/leagues'

const [premierLeague, laLiga, serieA, bundesliga, ligue1] = leagues

const meta = preview.meta({
  title: 'Componentes/Header',
  component: Header,
  tags: ['autodocs'],
  args: { league: laLiga },
})

export const LaLiga = meta.story()

export const PremierLeague = meta.story({ args: { league: premierLeague } })

export const SerieA = meta.story({ args: { league: serieA } })

export const Bundesliga = meta.story({ args: { league: bundesliga } })

export const Ligue1 = meta.story({ args: { league: ligue1 } })
