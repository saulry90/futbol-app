import { useId, useState } from 'react'
import MatchList from './MatchList'
import StatusMessage from './StatusMessage'
import TeamPanelTab from './TeamPanelTab'

const tabs = [
  { id: 'past', label: 'Últimos partidos' },
  { id: 'upcoming', label: 'Próximos partidos' },
  { id: 'stats', label: 'Estadísticas' },
]

function TeamPanel({ leagueId, teamId, ourTeamName, ourTeamLogo }) {
  const [activeTab, setActiveTab] = useState('past')
  const baseId = useId()

  // Navegación con flechas
  function handleKeyDown(event) {
    const index = tabs.findIndex((tab) => tab.id === activeTab)
    let nextIndex
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length
    else return

    event.preventDefault()
    const nextId = tabs[nextIndex].id
    setActiveTab(nextId)
    const nextTab = document.getElementById(`${baseId}-tab-${nextId}`)
    nextTab?.focus()
    // focus() no mueve el scroll si la pestaña ya asoma, aunque esté cortada
    nextTab?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  return (
    // contain-inline-size: el panel se adapta al ancho de la tabla en vez de ensancharla
    <div className="contain-inline-size bg-standings-surface-subtle p-standings-12">
      <div className="rounded-standings-8 bg-standings-background-page px-standings-12 md:px-standings-16">
        {/* flow-root: evita que el margen negativo de dentro desplace la tarjeta */}
        <div className="flow-root border-b border-standings-surface-subtle">
          {/* El margen negativo y el padding dejan sitio al contorno de foco,
              que si no quedaría recortado por el scroll */}
          <div
            role="tablist"
            onKeyDown={handleKeyDown}
            className="-m-standings-4 flex gap-standings-24 overflow-x-auto scroll-px-standings-4 p-standings-4"
          >
            {tabs.map((tab) => (
              <TeamPanelTab
                key={tab.id}
                id={`${baseId}-tab-${tab.id}`}
                label={tab.label}
                active={activeTab === tab.id}
                controls={`${baseId}-panel`}
                onClick={() => setActiveTab(tab.id)}
              />
            ))}
          </div>
        </div>

        <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${activeTab}`}>
          {activeTab === 'stats' ? (
            <StatusMessage>Próximamente.</StatusMessage>
          ) : (
            <MatchList
              key={activeTab}
              leagueId={leagueId}
              teamId={teamId}
              ourTeamName={ourTeamName}
              ourTeamLogo={ourTeamLogo}
              type={activeTab}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default TeamPanel
