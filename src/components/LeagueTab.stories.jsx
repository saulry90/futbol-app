import preview from '../../.storybook/preview'
import LeagueTab from './LeagueTab'

const meta = preview.meta({
  title: 'Componentes/LeagueTab',
  component: LeagueTab,
  tags: ['autodocs'],
  args: { label: 'La Liga' },
})

export const Activa = meta.story({ args: { active: true } })

export const Inactiva = meta.story({ args: { active: false } })
