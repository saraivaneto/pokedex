const contentDetails = document.getElementById('content-details');

const urlParams = new URLSearchParams(window.location.search);
const pokemonId = urlParams.get('id');

if (pokemonId) {
    pokeApi.getPokemonById(pokemonId)
        .then(pokemon => {
            const pokemonDetailHtml = `
                <section class="detail-page ${pokemon.type}">
                    <a href="index.html" class="back-link">
                        &lt; Voltar
                    </a>
                    <div class="header-detail">
                        <span class="name">${pokemon.name}</span>
                        <span class="number">#${pokemon.number}</span>
                    </div>

                    <div class="types-detail">
                        ${pokemon.types.map((type) => `<span class="type-detail ${type}">${type}</span>`).join('')}
                    </div>

                    <img src="${pokemon.photo}" alt="${pokemon.name}" class="pokemon-image-detail">
                    
                    <div class="card-details">
                        <div class="tabs">
                            <span class="tab active">About</span>
                            <span class="tab">Base Stats</span>
                            <span class="tab">Moves</span>
                        </div>
                        <div class="tab-content">
                            <h3>About</h3>
                            <ul>
                                <li><strong>Height:</strong> ${pokemon.height / 10} m</li>
                                <li><strong>Weight:</strong> ${pokemon.weight / 10} kg</li>
                                <li><strong>Abilities:</strong> ${pokemon.abilities.join(', ')}</li>
                            </ul>
                        </div>
                        <div class="tab-content hidden">
                            <h3>Base Stats</h3>
                            ${pokemon.stats.map(stat => `
                                <p><strong>${stat.name}:</strong> ${stat.base_stat}
                                <div class="stat-bar">
                                    <div class="stat-fill" style="width: ${stat.base_stat > 100 ? '100' : stat.base_stat}%; background-color: ${stat.base_stat > 50 ? 'green' : 'red'};"></div>
                                </div>
                                </p>
                            `).join('')}
                        </div>
                        <div class="tab-content hidden">
                             <h3>Moves</h3>
                             <ul class="moves-list">
                                ${pokemon.moves.map(move => `<li>${move}</li>`).join('')}
                             </ul>
                        </div>
                    </div>
                </section>
            `;
            contentDetails.innerHTML = pokemonDetailHtml;


            const tabs = document.querySelectorAll('.tab');
            const tabContents = document.querySelectorAll('.tab-content');

            tabs.forEach((tab, index) => {
                tab.addEventListener('click', () => {
                    tabs.forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');

                    tabContents.forEach(content => content.classList.add('hidden'));
                    tabContents[index].classList.remove('hidden');
                });
            });
        })
        .catch(error => console.error("Erro ao carregar os detalhes do Pokémon:", error));
}