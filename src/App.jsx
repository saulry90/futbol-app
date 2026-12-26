import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LeagueNav from './components/LeagueNav'
import StandingsTable from './components/StandingsTable'
import { leagues } from './data/leagues'

function App() {
  const [activeLeague, setActiveLeague] = useState('eng.1')

  return (
    <div>
      <Header />
      <div className="p-6">
        <LeagueNav leagues={leagues} active={activeLeague} onSelect={setActiveLeague} />
        <StandingsTable key={activeLeague} leagueId={activeLeague} />
      </div>
      <Footer />
    </div>
  )
}

export default App