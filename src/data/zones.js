// Zonas de la clasificación. La clave es el texto exacto que manda ESPN.
// Definimos nuestro propio nombre y color porque ESPN no es coherente
// (mismo concepto con colores distintos según la liga).
export const zoneStyles = {
  'Champions League': { label: 'Champions League', color: 'var(--color-standings-zone-champions-league)' },
  'Champions League qualifying': { label: 'Clasificación Champions', color: 'var(--color-standings-zone-champions-league)' },
  'Europa League': { label: 'Europa League', color: 'var(--color-standings-zone-europa-league)' },
  'Conference League qualifying': { label: 'Conference League', color: 'var(--color-standings-zone-conference-league)' },
  'Relegation playoff': { label: 'Promoción de descenso', color: 'var(--color-standings-zone-relegation)' },
  Relegation: { label: 'Descenso', color: 'var(--color-standings-zone-relegation)' },
  Relegated: { label: 'Descenso', color: 'var(--color-standings-zone-relegation)' },
}
