import React, { useContext } from 'react'
import { TeamContext } from '../context/TeamContext.jsx'

// Helper function to capitalize first letter
function capitalize(str) {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Type color mapping
const typeColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD'
}

const PokemonCard = ({ pokemon }) => {
  const { addPokemonToTeam, team } = useContext(TeamContext)
  const isInTeam = team.some(p => p.name === pokemon.name)
  const isTeamFull = team.length >= 6

  return (
    <div
      style={{
        border: '2px solid #0039f4ff',
        borderRadius: '8px',
        padding: '1rem',
        width: '150px',
        textAlign: 'center',
        background: '#f9f9f9',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}
    >
      <img src={pokemon.image} alt={pokemon.name} width={64} height={64} />
      <div style={{ fontWeight: 'bold', margin: '0.5rem 0', color: 'black' }}>
        {capitalize(pokemon.name)}
      </div>
      <div>
        {pokemon.types.map(type => (
          <span
            key={type}
            style={{
              color: 'white',
              display: 'inline-block',
              background: typeColors[type] || '#b8b8b8ff',
              borderRadius: '4px',
              padding: '2px 8px',
              margin: '2px',
              fontSize: '0.85em'
            }}
          >
            {capitalize(type)}
          </span>
        ))}
      </div>
      <button
        onClick={() => addPokemonToTeam(pokemon)}
        style={{ marginTop: '0.5rem' }}
        disabled={isInTeam || isTeamFull}
      >
        {isInTeam ? 'In Squad' : isTeamFull ? 'Squad Full' : 'Add to Squad'}
      </button>
    </div>
  )
}

export default PokemonCard