// Cabecera de la tabla (standings-table-header). Va dentro de una <table>.
// Los gaps del diseño se consiguen con padding izquierdo en cada columna.
// box-content hace que el ancho (w-*) sea el del contenido y el padding se
// sume, igual que el gap de Figma. G, E y P se ocultan en móvil.
const cell =
  'box-content bg-standings-surface-dark py-standings-12 text-standings-text-inverse text-standings-label-xs-semibold'

// Abreviatura visible + nombre completo para lectores de pantalla.
// aria-hidden evita que lean la abreviatura, y title muestra el nombre
// completo al pasar el ratón.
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
        {/* pl-1.5 (6 px) es el zone-spacer: la sangría de la barra de zona */}
        <th scope="col" className={`${cell} w-6 rounded-tl-standings-8 pl-1.5 text-left`}>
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
