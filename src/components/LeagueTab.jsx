function LeagueTab({ label, active = false, onClick }) {
  const base =
    'shrink-0 cursor-pointer text-standings-body-sm-semibold rounded-standings-999 px-standings-16 py-standings-8 outline-standings-action-focus focus-visible:outline-2'
  const state = active
    ? 'bg-standings-action-selected text-standings-text-inverse'
    : 'text-standings-text-secondary hover:bg-standings-surface-subtle hover:text-standings-text-primary'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'true' : undefined}
      className={`${base} ${state}`}
    >
      {label}
    </button>
  )
}

export default LeagueTab
