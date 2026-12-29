const results = {
  win: { letter: 'G', name: 'Ganado', className: 'bg-standings-result-win text-standings-text-primary' },
  draw: { letter: 'E', name: 'Empatado', className: 'bg-standings-result-draw text-standings-text-inverse' },
  loss: { letter: 'P', name: 'Perdido', className: 'bg-standings-result-loss text-standings-text-inverse' },
}

function ResultBadge({ result }) {
  const { letter, name, className } = results[result]

  return (
    <span
      className={`relative flex size-6 shrink-0 items-center justify-center rounded-standings-8 text-standings-label-xs-semibold ${className}`}
    >
      <span aria-hidden="true">{letter}</span>
      {/* Los lectores de pantalla leen la palabra completa en lugar de la letra */}
      <span className="sr-only">{name}</span>
    </span>
  )
}

export default ResultBadge
