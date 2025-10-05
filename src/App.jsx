import { useEffect } from 'react'
import { TeamProvider } from './context/TeamContext.jsx'
import Pokedex from './components/Pokedex'
import TeamView from './components/TeamView'
import './App.css'

function App() {
  useEffect(() => {
    const savedTeam = JSON.parse(localStorage.getItem('pokemonTeam'))
    if (savedTeam) {
      // Load saved team into context or state if needed
    }
  }, [])

  return (
    <TeamProvider>
      <div className="app" style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem' }}>
        <div style={{ flex: 1 }}>
          <h1>Pokémon Team Builder</h1>
          <Pokedex />
        </div>
        <div style={{ width: '220px', minWidth: '220px' }}>
          <TeamView />
        </div>
      </div>
    </TeamProvider>
  )
}

export default App