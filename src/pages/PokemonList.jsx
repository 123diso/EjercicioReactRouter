import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => {
        setPokemons(data.results);
      })
      .catch((error) => {
        console.error("Error cargando Pokémon:", error);
      });
  }, []);

  return (
    <div>
      <h2>Lista de Pokémon</h2>

      {pokemons.map((pokemon) => {
        const id = pokemon.url.split("/")[6];

        return (
          <div key={id}>
            <span>{pokemon.name}</span>

            <button onClick={() => navigate(`/pokemon/${id}`)}>
              Ver detalle
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default PokemonList;
