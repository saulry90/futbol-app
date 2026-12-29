function ShowMoreButton({ label = 'Mostrar más', expanded = false, onClick }) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={onClick}
      className="cursor-pointer rounded-standings-999 bg-standings-surface-subtle px-standings-16 py-standings-8 text-standings-body-sm-semibold text-standings-text-primary outline-standings-action-focus hover:bg-standings-action-selected hover:text-standings-text-inverse focus-visible:outline-2"
    >
      {label}
    </button>
  )
}

export default ShowMoreButton
