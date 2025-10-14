async function getPokemons(limit = 30) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    const data = await response.json();
    const pokemons = await Promise.all(data.results.map(p => fetchPokemonData(p.url)));
    renderPokemons(pokemons);
    return pokemons;
  } catch (error) {
    console.error("Error al cargar Pokémon:", error);
  }
}

async function fetchPokemonData(url) {
  const res = await fetch(url);
  const data = await res.json();
  return {
    name: data.name,
    image: data.sprites.other["official-artwork"].front_default,
    type: data.types.map(t => t.type.name).join(", ")
  };
}

function renderPokemons(pokemons) {
  const container = document.getElementById("pokemonContainer");
  container.innerHTML = "";
  pokemons.forEach(pokemon => {
    const card = document.createElement("div");
    card.className = "col-sm-6 col-md-4 col-lg-3";
    card.innerHTML = `
      <div class="card text-center p-3">
        <img src="${pokemon.image}" class="card-img-top" alt="${pokemon.name}">
        <div class="card-body">
          <h5 class="card-title text-capitalize">${pokemon.name}</h5>
          <p class="card-text">Tipo: ${pokemon.type}</p>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function setupFilter(pokemons) {
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();
    const filtered = pokemons.filter(p => p.name.includes(searchValue));
    renderPokemons(filtered);
  });
}

getPokemons().then(pokemons => setupFilter(pokemons));
