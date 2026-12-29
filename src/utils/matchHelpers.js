// Resultado para nuestro equipo: 'win', 'draw', 'loss' o null si falta algún marcador
export function getMatchResult(ourScore, oppScore) {
  if (ourScore == null || oppScore == null) return null
  if (Number(ourScore) > Number(oppScore)) return 'win'
  if (Number(ourScore) < Number(oppScore)) return 'loss'
  return 'draw'
}

// Nombre en español de los estados especiales de ESPN
const statusLabels = {
  STATUS_POSTPONED: 'Aplazado',
  STATUS_CANCELED: 'Cancelado',
  STATUS_SUSPENDED: 'Suspendido',
  STATUS_ABANDONED: 'Suspendido',
  STATUS_DELAYED: 'Retrasado',
}

// Texto para un partido que ni ha terminado ni está simplemente programado.
// Devuelve null si no hay nada especial que contar.
export function getStatusLabel({ completed, state, statusName, status }) {
  if (completed) return null
  if (statusLabels[statusName]) return statusLabels[statusName]
  if (state === 'in') return 'En juego'
  if (state === 'pre') return null
  return status ?? null
}

export function formatDateTime(dateString) {
  const date = new Date(dateString)

  if (Number.isNaN(date.getTime())) return dateString

  return date.toLocaleString('es-ES', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDate(dateString) {
  const date = new Date(dateString)

  if (Number.isNaN(date.getTime())) return dateString

  return date.toLocaleString('es-ES', {
    day: '2-digit',
    month: 'short',
  })
}
