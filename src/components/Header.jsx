function Header({ league }) {
  return (
    <header className="bg-standings-surface-inverse text-standings-text-inverse">
      <div className="bg-standings-brand-sports text-standings-heading-sm-bold flex items-center justify-center gap-standings-4 py-standings-4">
        <img src="/icons/football.svg" alt="" className="size-4" />
        <span>Fútbol</span>
      </div>
      <div className="mx-auto flex max-w-[64.5rem] items-center justify-between overflow-hidden px-standings-16 py-standings-16 md:px-standings-28 lg:px-standings-16">
        <div>
          <h1 className="text-standings-display-xl-black">Clasificación</h1>
          <p className="text-standings-heading-sm-bold">Temporada 2026/27</p>
        </div>
        <div className="bg-standings-background-page flex size-16 shrink-0 items-center justify-center rounded-standings-999 p-standings-8">
          <img
            src={league.logo}
            alt={`Logo de ${league.name}`}
            className="size-full object-contain"
          />
        </div>
      </div>
    </header>
  )
}

export default Header
