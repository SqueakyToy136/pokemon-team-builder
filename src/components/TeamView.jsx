import React, { useContext } from 'react';
import { TeamContext } from '../context/TeamContext.jsx';
import PokemonCard from './PokemonCard';

function TeamView() {
  const { team, removePokemonFromTeam } = useContext(TeamContext);

  return (
    <div
      style={{
        position: 'fixed',
        right: '2rem',
        top: '2rem',
        width: '220px',
        maxHeight: '80vh',
        overflowY: 'auto',
        background: '#000000ff',
        padding: '1rem',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        minHeight: '200px',
        zIndex: 100,
        alignSelf: 'flex-start'
      }}
    >
      <h2>Your Pokémon Squad</h2>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {team.length === 0 ? (
          <p>Your squad is empty. You won't make it past Youngster Joey like that!</p>
        ) : (
          team.map(pokemon => (
            <div key={pokemon.name} style={{ width: '150px', textAlign: 'center' }}>
              <PokemonCard pokemon={pokemon} />
              <button onClick={() => removePokemonFromTeam(pokemon.name)}
                style={{marginLeft: '36px'}}>Remove</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TeamView;