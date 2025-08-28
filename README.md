Pokedéx
Visão Geral
Este é um projeto de uma Pokédex construída com HTML, CSS e JavaScript puro. A aplicação consome a PokeAPI para exibir uma lista de Pokémon com seus detalhes, incluindo tipo, altura, peso e estatísticas básicas. O projeto foi desenvolvido com foco em manipular o DOM de forma dinâmica, lidar com requisições assíncronas (fetch e Promise) e organizar o código em módulos (poke-api.js, pokemon-model.js, etc.).

Funcionalidades
Listagem de Pokémon: Exibe uma lista de Pokémon com seus nomes, números e tipos.

Carregar Mais: Um botão "Load More" (Carregar Mais) permite carregar mais Pokémon na mesma página, utilizando paginação via API.

Página de Detalhes: Ao clicar em um Pokémon na lista, o usuário é redirecionado para uma página de detalhes que exibe informações adicionais sobre o Pokémon.

Múltiplos Tipos: Cada Pokémon exibe todos os seus tipos, e o fundo do cartão se adapta à cor do seu tipo principal.

Tecnologias Utilizadas
HTML5: Estrutura da página.

CSS3: Estilização e responsividade da interface.

JavaScript (ES6+): Lógica da aplicação, manipulação do DOM e comunicação com a API.

PokeAPI: A API utilizada para buscar os dados dos Pokémon.

http-server: Servidor local para rodar a aplicação.
