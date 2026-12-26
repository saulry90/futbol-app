function Header() {
  return (
    <header className="bg-standings-surface-inverse text-standings-text-inverse">
      <div className="bg-standings-brand-sports text-standings-heading-sm-bold flex items-center justify-center gap-standings-4 py-standings-4">
        {/* Icono provisional: sustituir por el SVG de 16 × 16 del diseño */}
        <span aria-hidden="true">⚽</span>
        <span>Fútbol</span>
      </div>
      <div className="mx-auto flex max-w-[64.5rem] items-center justify-between overflow-hidden px-standings-16 py-standings-16 md:px-standings-28 lg:px-standings-16">
        <div>
          <h1 className="text-standings-display-xl-black">Clasificación</h1>
          <p className="text-standings-heading-sm-bold">Temporada 2026/27</p>
        </div>
        {/* Logo provisional: sustituir por el SVG oficial de la liga */}
        <div
          role="img"
          aria-label="Logo de LaLiga"
          className="bg-standings-background-page text-standings-text-primary text-standings-label-xs-semibold flex size-16 items-center justify-center rounded-standings-999 p-standings-8"
        >
          LALIGA
        </div>
      </div>
    </header>
  )
}

export default Header
