const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;
const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

// Helper: obtiene la lista de pokemons (paginada) y mapea a un objeto simple
async function fetchPokemons(limit = 100, offset = 0) {
  const url = `${POKEAPI_BASE}/pokemon?limit=${limit}&offset=${offset}`;
  const res = await axios.get(url);
  return res.data; // { count, next, previous, results }
}

// Helper: obtiene detalles de un Pokémon por URL o nombre
async function fetchPokemonDetails(identifier) {
  const url = `${POKEAPI_BASE}/pokemon/${identifier}`;
  const res = await axios.get(url);
  return res.data; // detalles completos
}

// GET /pokemons?name=bulbasaur
// - Si no se pasa name: devuelve la lista de primeros 100 pokemons (name + url)
// - Si se pasa name: busca por nombre (parcial, case-insensitive) en la primera página; si no encuentra, intenta buscar exacto por nombre en la API
app.get('/pokemons', async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      const data = await fetchPokemons(100, 0);
      return res.json({ count: data.count, results: data.results });
    }

    const q = String(name).toLowerCase().trim();

    // 1) Obtener la primera página (100) y filtrar por substring
    const data = await fetchPokemons(100, 0);
    const matched = data.results.filter(p => p.name.includes(q));

    if (matched.length > 0) {
      return res.json({ count: matched.length, results: matched });
    }

    // 2) Si no hay coincidencias parciales, intentar buscar exacto por nombre en la API
    try {
      const details = await fetchPokemonDetails(q);
      // Mapear a formato reducido
      const reduced = {
        id: details.id,
        name: details.name,
        height: details.height,
        weight: details.weight,
        types: details.types.map(t => t.type.name),
        sprites: details.sprites
      };
      return res.json({ count: 1, results: [reduced] });
    } catch (err) {
      // No encontrado
      return res.status(404).json({ error: 'No se encontraron pokemons con ese nombre' });
    }

  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Error interno' });
  }
});

app.get('/', (req, res) => {
  res.send('Servidor PokeAPI - endpoint: GET /pokemons?name=...');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
