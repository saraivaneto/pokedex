const pokeApi = {};

function convertPokeApiDetailToPokemon(pokeDetail) {
    const pokemon = new Pokemon();
    pokemon.number = pokeDetail.id;
    pokemon.name = pokeDetail.name;
    pokemon.photo = pokeDetail.sprites.other.dream_world.front_default;

    pokemon.types = pokeDetail.types.map((typeSlot) => typeSlot.type.name);
    pokemon.type = pokemon.types[0];

    pokemon.height = pokeDetail.height;
    pokemon.weight = pokeDetail.weight;
    pokemon.abilities = pokeDetail.abilities.map((abilitySlot) => abilitySlot.ability.name);
    pokemon.stats = pokeDetail.stats.map((statSlot) => ({
        name: statSlot.stat.name,
        base_stat: statSlot.base_stat
    }));
    pokemon.moves = pokeDetail.moves.slice(0, 5).map((moveSlot) => moveSlot.move.name);

    return pokemon;
}

pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then((response) => response.json())
        .then(convertPokeApiDetailToPokemon);
};

pokeApi.getPokemons = (offset = 0, limit = 5) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;

    return fetch(url)
        .then((response) => response.json())
        .then((jsonBody) => jsonBody.results)
        .then((pokemons) => pokemons.map(pokeApi.getPokemonDetail))
        .then((detailRequests) => Promise.all(detailRequests))
        .then((pokemonsDetails) => pokemonsDetails);
};

pokeApi.getPokemonById = (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    return fetch(url)
        .then((response) => response.json())
        .then(pokeDetail => {
            const pokemon = new Pokemon();
            pokemon.number = pokeDetail.id;
            pokemon.name = pokeDetail.name;
            pokemon.photo = pokeDetail.sprites.other.dream_world.front_default;

            pokemon.types = pokeDetail.types.map(typeSlot => typeSlot.type.name);
            pokemon.type = pokemon.types[0];

            pokemon.height = pokeDetail.height;
            pokemon.weight = pokeDetail.weight;
            pokemon.abilities = pokeDetail.abilities.map(abilitySlot => abilitySlot.ability.name);
            pokemon.stats = pokeDetail.stats.map(statSlot => ({
                name: statSlot.stat.name,
                base_stat: statSlot.base_stat
            }));
            pokemon.moves = pokeDetail.moves.slice(0, 5).map(moveSlot => moveSlot.move.name);

            return pokemon;
        });
};