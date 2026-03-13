import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function PokemonDetail() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar detalle:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Cargando detalle...</p>;
  if (!pokemon) return <p>No se encontró el Pokémon.</p>;

  return (
    <div>
      <h2>Detalle del Pokémon</h2>
      <h3>{pokemon.name}</h3>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} width="150" />
      <p>
        <strong>Altura:</strong> {pokemon.height}
      </p>
      <p>
        <strong>Peso:</strong> {pokemon.weight}
      </p>

      <br />
      <Link to="/pokemon">Volver a la lista</Link>
    </div>
  );
}

export default PokemonDetail;
