import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState('');

  // 1. The reusable fetch function. It now accepts a 'query' (either a name or an ID)
  const fetchPokemonData = async (query) => {
    setError('');
    setPokemon(null);
    
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toString().toLowerCase()}`);
      
      if (!response.ok) {
        throw new Error('Pokémon not found! Try another name or ID.');
      }
      
      const data = await response.json();
      
      setPokemon({
        name: data.name,
        image: data.sprites.front_default,
        type: data.types[0].type.name,
        weight: data.weight,
        stats: data.stats 
      });
      
    } catch (err) {
      setError(err.message);
    }
  };

  // 2. Handler for the manual search button
  const handleSearch = () => {
    if (searchTerm) {
      fetchPokemonData(searchTerm);
    }
  };

  // 3. Handler for the random button
  const getRandomPokemon = () => {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    setSearchTerm(randomId.toString()); // Update the input field so the user sees the ID
    fetchPokemonData(randomId);
  };

  // 4. YOUR USEEFFECT: Runs exactly once when the component first mounts
  useEffect(() => {
    setSearchTerm('charizard'); // Fills the input box
    fetchPokemonData('charizard'); // Triggers the fetch immediately
  }, []); 

  // 5. The UI
  return (
    <div className="app-container">
      <h1>Pokédex Encyclopedia</h1>
      
      <div className="search-section">
        <input 
          type="text" 
          placeholder="Enter Pokémon name or ID..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={getRandomPokemon} className="random-btn">Surprise Me!</button>
      </div>

      {error && <p className="error-msg">{error}</p>}

      {pokemon && (
        <div className="pokedex-card">
          <img src={pokemon.image} alt={pokemon.name} />
          <h2 style={{ textTransform: 'capitalize' }}>{pokemon.name}</h2>
          <p><strong>Type:</strong> {pokemon.type}</p>
          <p><strong>Weight:</strong> {pokemon.weight / 10} kg</p>
          
          <div className="stats-container">
            {pokemon.stats.map((statObj, index) => (
              <div key={index} className="stat-item">
                <span className="stat-name">{statObj.stat.name}</span>
                <span className="stat-value">{statObj.base_stat}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;