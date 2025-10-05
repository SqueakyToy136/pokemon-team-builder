import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleChange = (event) => {
    const value = event.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        placeholder="Search Pokémon by name or type"
        value={query}
        onChange={handleChange}
        style={{
          padding: '0.5rem',
          width: '100%',
          borderRadius: '4px',
          border: '1px solid #ccc'
        }}
      />
    </div>
  );
};

export default SearchBar;