const ESPN_LOGOS = 'https://a.espncdn.com/i/leaguelogos/soccer/500'

// Serie A y Ligue 1 usan un archivo propio: el logo de ESPN no es el actual
export const leagues = [
  { id: 'eng.1', name: 'Premier League', logo: `${ESPN_LOGOS}/23.png` },
  { id: 'esp.1', name: 'La Liga', logo: `${ESPN_LOGOS}/15.png` },
  { id: 'ita.1', name: 'Serie A', logo: '/logos/serie-a.png' },
  { id: 'ger.1', name: 'Bundesliga', logo: `${ESPN_LOGOS}/10.png` },
  { id: 'fra.1', name: 'Ligue 1', logo: '/logos/ligue-1.png' },
]
