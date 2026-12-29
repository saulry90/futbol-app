import preview from '../../.storybook/preview'
import ShowMoreButton from './ShowMoreButton'

const meta = preview.meta({
  title: 'Componentes/ShowMoreButton',
  component: ShowMoreButton,
  tags: ['autodocs'],
})

export const MostrarMas = meta.story({ args: { label: 'Mostrar más', expanded: false } })

export const MostrarMenos = meta.story({ args: { label: 'Mostrar menos', expanded: true } })
