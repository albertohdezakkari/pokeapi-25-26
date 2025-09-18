# PokeAPI Express Filter

Pequeño servidor Node + Express que consulta la PokéAPI y permite filtrar pokemons por nombre.

Endpoints:

- `GET /` - Mensaje básico
- `GET /pokemons` - Devuelve los primeros 100 pokemons (name + url)
- `GET /pokemons?name=...` - Filtra por nombre (búsqueda parcial case-insensitive). Si no hay coincidencias parciales, intenta buscar por nombre exacto y devuelve detalles reducidos.

Instalación (Windows PowerShell):

```powershell
cd 'd:\A\IA_ARQUITECTURA_CLOUD_DEVOPS\pokeapi-25-26'
npm install
npm start
```

Ejemplos:

- `GET http://localhost:3000/pokemons` devuelve lista
- `GET http://localhost:3000/pokemons?name=saur` devuelve pokemons cuyo nombre contiene "saur"
- `GET http://localhost:3000/pokemons?name=charizard` devuelve detalles de Charizard si no se encontró por substring

Notas:

- Este servidor hace peticiones a https://pokeapi.co. Limita el tamaño de búsqueda para evitar demasiadas solicitudes.
- Puede mejorarse con caching, paginación completa y manejo de rate limits.
