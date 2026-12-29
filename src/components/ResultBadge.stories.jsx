import preview from '../../.storybook/preview'
import ResultBadge from './ResultBadge'

const meta = preview.meta({
  title: 'Componentes/ResultBadge',
  component: ResultBadge,
  tags: ['autodocs'],
})

export const Ganado = meta.story({ args: { result: 'win' } })

export const Empatado = meta.story({ args: { result: 'draw' } })

export const Perdido = meta.story({ args: { result: 'loss' } })
