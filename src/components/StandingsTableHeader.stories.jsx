import preview from '../../.storybook/preview'
import StandingsTableHeader from './StandingsTableHeader'

// Un <thead> solo no es HTML válido: el decorador lo envuelve en una <table>
const meta = preview.meta({
  title: 'Componentes/StandingsTableHeader',
  component: StandingsTableHeader,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <table className="w-full border-collapse">
        <Story />
      </table>
    ),
  ],
})

export const PorDefecto = meta.story()
