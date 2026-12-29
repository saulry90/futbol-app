import preview from '../../.storybook/preview'
import TeamPanelTab from './TeamPanelTab'

const meta = preview.meta({
  title: 'Componentes/TeamPanelTab',
  component: TeamPanelTab,
  tags: ['autodocs'],
  args: { label: 'Últimos partidos' },
  // Una pestaña siempre va dentro de una lista de pestañas
  decorators: [
    (Story) => (
      <div role="tablist" className="flex">
        <Story />
      </div>
    ),
  ],
})

export const Activa = meta.story({ args: { active: true } })

export const Inactiva = meta.story({ args: { active: false } })
