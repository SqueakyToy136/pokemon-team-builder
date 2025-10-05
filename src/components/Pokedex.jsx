import React, { useState, useEffect, useContext } from 'react'
import { TeamContext } from '../context/TeamContext.jsx'
import useFetch from '../hooks/useFetch'
import SearchBar from './SearchBar'
import PokemonCard from './PokemonCard'

const Pokedex = () => {
  const { team } = useContext(TeamContext)
  const { data, loading, error } = useFetch('https://pokeapi.co/api/v2/pokemon?limit=151')
  const [pokemonList, setPokemonList] = useState([])
  const [filteredList, setFilteredList] = useState([])
  const [search, setSearch] = useState('')

  // Fetch details for each Pokémon
  useEffect(() => {
    if (!data || !data.results) return
    const fetchDetails = async () => {
      const promises = data.results.map(async (pokemon) => {
        const res = await fetch(pokemon.url)
        const details = await res.json()
        return {
          name: details.name,
          image: details.sprites.front_default,
          types: details.types.map(t => t.type.name)
        }
      })
      const results = await Promise.all(promises)
      setPokemonList(results)
      setFilteredList(results)
    }
    fetchDetails()
  }, [data])

  // Filter by search
  useEffect(() => {
    if (!search) {
      setFilteredList(pokemonList)
    } else {
      setFilteredList(
        pokemonList.filter(p =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.types.some(type => type.toLowerCase().includes(search.toLowerCase()))
        )
      )
    }
  }, [search, pokemonList])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error fetching Pokémon</div>

  return (
    <div>
      <h2>Pokédex</h2>
      <SearchBar onSearch={setSearch} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {filteredList.map(pokemon => (
          <PokemonCard
            key={pokemon.name}
            pokemon={pokemon}
          />
        ))}
      </div>
    </div>
  )
}

export default Pokedex