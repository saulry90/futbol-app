import preview from '../../.storybook/preview'
import LeagueNav from './LeagueNav'
import { leagues } from '../data/leagues'

const meta = preview.meta({
  title: 'Componentes/LeagueNav',
  component: LeagueNav,
  tags: ['autodocs'],
  args: { leagues, active: 'esp.1' },
})

export const PorDefecto = meta.story()
