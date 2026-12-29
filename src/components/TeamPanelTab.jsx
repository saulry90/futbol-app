function TeamPanelTab({ id, label, active = false, controls, onClick }) {
  function handleClick(event) {
    // En móvil la última pestaña asoma cortada: al pulsarla, se desplaza hasta verse entera
    event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    onClick?.()
  }

  return (
    <button
      id={id}
      type="button"
      role="tab"
      aria-selected={active}
      aria-controls={controls}
      tabIndex={active ? 0 : -1}
      onClick={handleClick}
      className={`flex shrink-0 cursor-pointer flex-col gap-standings-12 pt-standings-12 text-standings-body-sm-semibold outline-offset-2 outline-standings-action-focus focus-visible:outline-2 ${
        active
          ? 'text-standings-text-primary'
          : 'text-standings-text-secondary hover:text-standings-text-primary'
      }`}
    >
      {label}
      {/* El subrayado siempre ocupa su sitio, para que el texto no salte */}
      <span
        aria-hidden="true"
        className={`h-0.5 w-full ${active ? 'bg-standings-action-selected' : ''}`}
      />
    </button>
  )
}

export default TeamPanelTab
