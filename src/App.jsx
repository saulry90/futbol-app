import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LeagueNav from './components/LeagueNav'
import StandingsTable from './components/StandingsTable'
import { leagues } from './data/leagues'

function App() {
  const [activeLeague, setActiveLeague] = useState(leagues[0].id)
  const league = leagues.find(({ id }) => id === activeLeague)

  return (
    <div className="flex flex-col gap-standings-36 bg-standings-background-page lg:gap-standings-48">
      <Header league={league} />
      <main className="mx-auto flex w-full max-w-[64.5rem] flex-col gap-standings-24 px-standings-16 md:px-standings-28 lg:px-standings-16">
        <LeagueNav leagues={leagues} active={activeLeague} onSelect={setActiveLeague} />
        <StandingsTable key={activeLeague} leagueId={activeLeague} />
      </main>
      <Footer />
    </div>
  )
}

export default App