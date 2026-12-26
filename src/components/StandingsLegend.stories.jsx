import preview from '../../.storybook/preview'
import StandingsLegend from './StandingsLegend'

const meta = preview.meta({
  title: 'Componentes/StandingsLegend',
  component: StandingsLegend,
  tags: ['autodocs'],
  args: {
    zones: [
      { label: 'Champions League', color: 'var(--color-standings-zone-champions-league)' },
      { label: 'Europa League', color: 'var(--color-standings-zone-europa-league)' },
      { label: 'Conference League', color: 'var(--color-standings-zone-conference-league)' },
      { label: 'Descenso', color: 'var(--color-standings-zone-relegation)' },
    ],
  },
})

export const PorDefecto = meta.story()

// Con poco ancho, los elementos pasan a la línea siguiente
export const Estrecha = meta.story({
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
})
