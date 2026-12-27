// Los gaps entre columnas son padding izquierdo. Con box-content, w-* mide
// solo el contenido y el padding se suma. Debe coincidir con StandingsTeamRow.
const cell =
  'box-content bg-standings-surface-dark py-standings-12 text-standings-text-inverse text-standings-label-xs-semibold'

// La abreviatura se ve; el nombre completo, solo para lectores de pantalla.
function ColumnLabel({ short, full }) {
  return (
    <>
      <span aria-hidden="true" title={full}>
        {short}
      </span>
      <span className="sr-only">{full}</span>
    </>
  )
}

function StandingsTableHeader() {
  return (
    <thead>
      <tr className="h-10">
        {/* 6 px de zone-spacer + gap general */}
        <th
          scope="col"
          className={`${cell} w-6 rounded-tl-standings-8 pl-[calc(0.375rem+var(--spacing-standings-12))] text-left md:pl-[calc(0.375rem+var(--spacing-standings-16))]`}
        >
          <ColumnLabel short="#" full="Posición" />
        </th>
        <th scope="col" className={`${cell} pl-standings-8 text-left`}>
          Equipo
        </th>
        <th scope="col" className={`${cell} w-8 pl-standings-12 text-right md:pl-standings-16`}>
          <ColumnLabel short="PJ" full="Partidos jugados" />
        </th>
        <th
          scope="col"
          className={`${cell} hidden w-8 pl-standings-4 text-right md:table-cell md:pl-standings-32`}
        >
          <ColumnLabel short="G" full="Partidos ganados" />
        </th>
        <th
          scope="col"
          className={`${cell} hidden w-8 pl-standings-4 text-right md:table-cell md:pl-standings-32`}
        >
          <ColumnLabel short="E" full="Partidos empatados" />
        </th>
        <th
          scope="col"
          className={`${cell} hidden w-8 pl-standings-4 text-right md:table-cell md:pl-standings-32`}
        >
          <ColumnLabel short="P" full="Partidos perdidos" />
        </th>
        <th scope="col" className={`${cell} w-10 pl-standings-4 text-right md:pl-standings-32`}>
          <ColumnLabel short="DG" full="Diferencia de goles" />
        </th>
        <th
          scope="col"
          className={`${cell} w-7 rounded-tr-standings-8 pl-standings-24 pr-standings-12 text-center md:pl-standings-48`}
        >
          <ColumnLabel short="Pts" full="Puntos" />
        </th>
      </tr>
    </thead>
  )
}

export default StandingsTableHeader
