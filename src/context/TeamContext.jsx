import React, { createContext, useState, useEffect } from 'react'

export const TeamContext = createContext({
  team: [],
  addPokemonToTeam: () => {},
  removePokemonFromTeam: () => {}
})

export const TeamProvider = ({ children }) => {
  const [team, setTeam] = useState(() => {
    const savedTeam = localStorage.getItem('pokemonTeam')
    return savedTeam ? JSON.parse(savedTeam) : []
  })

  useEffect(() => {
    localStorage.setItem('pokemonTeam', JSON.stringify(team))
  }, [team])

  const addPokemonToTeam = (pokemon) => {
    setTeam(prevTeam => {
      // Prevent duplicates and limit to 6
      if (
        prevTeam.find(p => p.name === pokemon.name) ||
        prevTeam.length >= 6
      ) {
        return prevTeam
      }
      return [...prevTeam, pokemon]
    })
  }

  const removePokemonFromTeam = (pokemonName) => {
    setTeam(prevTeam => prevTeam.filter(pokemon => pokemon.name !== pokemonName))
  }

  return (
    <TeamContext.Provider value={{ team, addPokemonToTeam, removePokemonFromTeam }}>
      {children}
    </TeamContext.Provider>
  )
}