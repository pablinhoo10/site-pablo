const pokemonData = [
    {
        id: 1,
        name: "Bulbasaur",
        type: "Planta / Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
        description: "Bulbasaur é um Pokémon do tipo Planta/Veneno. Ele carrega uma semente em suas costas que cresce à medida que ele evolui."
    },
    {
        id: 2,
        name: "Ivysaur",
        type: "Planta / Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png",
        description: "Ivysaur é a forma evoluída de Bulbasaur. A semente em suas costas agora é um botão de flor que se prepara para desabrochar."
    },
    {
        id: 3,
        name: "Venusaur",
        type: "Planta / Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png",
        description: "Venusaur é a evolução final de Bulbasaur. A flor em suas costas floresceu, e agora ele é capaz de absorver luz solar para se fortalecer."
    },
    {
        id: 4,
        name: "Charmander",
        type: "Fogo",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
        description: "Charmander é um Pokémon do tipo Fogo. Sua cauda flamejante mostra sua saúde e força — quanto maior a chama, mais forte ele está."
    },
    {
        id: 5,
        name: "Charmeleon",
        type: "Fogo",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png",
        description: "Charmeleon é a forma evoluída de Charmander. Ele é conhecido por sua natureza agressiva e por sua chama na cauda que queima com mais intensidade."
    },
    {
        id: 6,
        name: "Charizard",
        type: "Fogo / Voador",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
        description: "Charizard é a evolução final de Charmander. Ele pode voar e soltar chamas quentes o suficiente para derreter rochas. No entanto, ele não é do tipo Dragão."
    },
    {
        id: 7,
        name: "Squirtle",
        type: "Água",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
        description: "Squirtle é um Pokémon do tipo Água. Ele se parece com uma pequena tartaruga e é conhecido por sua habilidade de disparar água com força de seu casco."
    },
    {
        id: 8,
        name: "Wartortle",
        type: "Água",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png",
        description: "Wartortle é a forma evoluída de Squirtle. Ele tem uma cauda grande e felpuda, que é um símbolo de longevidade."
    },
    {
        id: 9,
        name: "Blastoise",
        type: "Água",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
        description: "Blastoise é a evolução final de Squirtle. Ele tem canhões de água em seu casco que podem disparar jatos de água com uma força incrível."
    },
    {
        id: 10,
        name: "Caterpie",
        type: "Inseto",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10.png",
        description: "Caterpie tem um apetite voraz. Ele pode devorar folhas maiores do que seu próprio corpo em um piscar de olhos."
    },
    {
        id: 11,
        name: "Metapod",
        type: "Inseto",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/11.png",
        description: "Metapod é a forma casulo de Caterpie. Ele se prepara para evoluir, e sua casca é tão dura quanto aço."
    },
    {
        id: 12,
        name: "Butterfree",
        type: "Inseto / Voador",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/12.png",
        description: "Butterfree é um Pokémon borboleta. Suas asas são cobertas por escamas tóxicas que ele dispersa para se defender."
    },
    {
        id: 13,
        name: "Weedle",
        type: "Inseto / Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/13.png",
        description: "Weedle tem um ferrão venenoso na cabeça que ele usa para se defender de predadores."
    },
    {
        id: 14,
        name: "Kakuna",
        type: "Inseto / Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/14.png",
        description: "Kakuna é a forma casulo de Weedle. Ele se esconde em árvores e espera pacientemente para evoluir."
    },
    {
        id: 15,
        name: "Beedrill",
        type: "Inseto / Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/15.png",
        description: "Beedrill tem ferrões em suas patas e cauda, que ele usa para atacar rapidamente e injetar seu veneno."
    },
    {
        id: 16,
        name: "Pidgey",
        type: "Normal / Voador",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/16.png",
        description: "Pidgey é um Pokémon pássaro muito comum. Ele é conhecido por sua habilidade de voar para evitar o perigo."
    },
    {
        id: 17,
        name: "Pidgeotto",
        type: "Normal / Voador",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/17.png",
        description: "Pidgeotto é um Pokémon mais forte e rápido. Ele voa sobre grandes áreas para encontrar sua presa."
    },
    {
        id: 18,
        name: "Pidgeot",
        type: "Normal / Voador",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
        description: "Pidgeot é um dos Pokémon mais rápidos. Ele é um pássaro majestoso, capaz de criar rajadas de vento poderosas."
    },
    {
        id: 19,
        name: "Rattata",
        type: "Normal",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/19.png",
        description: "Rattata é um Pokémon roedor. Ele é muito comum e pode ser encontrado em quase todos os lugares."
    },
    {
        id: 20,
        name: "Raticate",
        type: "Normal",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/20.png",
        description: "Raticate é a forma evoluída de Rattata. Ele tem dentes extremamente fortes, que podem roer quase tudo."
    },
    {
        id: 21,
        name: "Spearow",
        type: "Normal / Voador",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/21.png",
        description: "Spearow é um Pokémon pássaro com uma natureza agressiva. Ele voa em alta velocidade."
    },
    {
        id: 22,
        name: "Fearow",
        type: "Normal / Voador",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/22.png",
        description: "Fearow é a forma evoluída de Spearow. Ele tem um pescoço longo, que lhe permite voar por dias a fio."
    },
    {
        id: 23,
        name: "Ekans",
        type: "Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/23.png",
        description: "Ekans é um Pokémon cobra. Ele desliza silenciosamente pelo chão, caçando Pokémon pássaros para comer."
    },
    {
        id: 24,
        name: "Arbok",
        type: "Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/24.png",
        description: "Arbok é a evolução de Ekans. Sua aparência é intimidante, e as marcações em seu corpo são únicas para cada indivíduo."
    },
    {
        id: 25,
        name: "Pikachu",
        type: "Elétrico",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
        description: "Pikachu é um Pokémon rato elétrico. Ele armazena eletricidade em suas bochechas, soltando-a quando se sente ameaçado."
    },
    {
        id: 26,
        name: "Raichu",
        type: "Elétrico",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/26.png",
        description: "Raichu é a forma evoluída de Pikachu. Ele tem um choque elétrico mais forte, capaz de nocautear um adversário grande."
    },
    {
        id: 27,
        name: "Sandshrew",
        type: "Terrestre",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/27.png",
        description: "Sandshrew é um Pokémon tatu. Ele rola em uma bola para se proteger, e sua pele é muito resistente."
    },
    {
        id: 28,
        name: "Sandslash",
        type: "Terrestre",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/28.png",
        description: "Sandslash é a evolução de Sandshrew. Ele tem garras afiadas que usa para escavar rapidamente e se proteger de ataques."
    },
    {
        id: 29,
        name: "Nidoran♀",
        type: "Veneno",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/29.png",
        description: "Nidoran♀ é um Pokémon fêmea conhecido por suas orelhas grandes. Ela é menor que o Nidoran macho e tem um veneno menos potente."
    }
];

const nome = document.querySelector('#nome');
const imagem = document.querySelector('#imagem');
const descricao = document.querySelector('#descricao');
const idTipo = document.querySelector('#id-tipo');
const botoesContainer = document.querySelector('#botoes');
const searchInput = document.querySelector('#search-input');
const visor = document.querySelector('#visor');
const suggestionsContainer = document.querySelector('#suggestions'); // NOVO: Elemento para as sugestões

// Estado inicial do visor
function setInitialState() {
    nome.textContent = 'Pokédex';
    idTipo.textContent = 'Busque e selecione um Pokémon';
    imagem.setAttribute('src', '');
    imagem.setAttribute('alt', 'Pikachu');
    descricao.textContent = 'As informações do Pokémon aparecerão aqui.';
}

// Função para exibir os detalhes de um Pokémon no visor
function mostrarPokemon(pokemon) {
    visor.classList.add('is-active');

    nome.textContent = pokemon.name;
    idTipo.textContent = `ID: #${pokemon.id} | Tipo: ${pokemon.type}`;
    imagem.setAttribute('src', pokemon.image);
    imagem.setAttribute('alt', `Imagem de ${pokemon.name}`);
    descricao.textContent = pokemon.description;
}

// Função para criar e adicionar um único botão de Pokémon
function criarBotaoPokemon(pokemon) {
    const button = document.createElement('button');
    button.id = `btn-${pokemon.name.toLowerCase()}`;
    button.className = 'btn';
    button.textContent = pokemon.name;
    botoesContainer.appendChild(button);
}

// NOVO: Função para exibir sugestões
function displaySuggestions(matches) {
    suggestionsContainer.innerHTML = '';
    if (matches.length > 0) {
        matches.forEach(pokemon => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            suggestionItem.textContent = pokemon.name;
            suggestionsContainer.appendChild(suggestionItem);
        });
        suggestionsContainer.style.display = 'block';
    } else {
        suggestionsContainer.style.display = 'none';
    }
}

// Evento de clique no botão gerado (usa delegação de eventos)
botoesContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('btn')) {
        const nomePokemon = event.target.textContent;
        const pokemonSelecionado = pokemonData.find(p => p.name === nomePokemon);
        if (pokemonSelecionado) {
            mostrarPokemon(pokemonSelecionado);
        }
    }
});

// Evento de clique nas sugestões
suggestionsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('suggestion-item')) {
        const selectedPokemonName = event.target.textContent;
        searchInput.value = selectedPokemonName; // Preenche o input
        suggestionsContainer.style.display = 'none'; // Esconde as sugestões
        
        // Simula uma busca ao selecionar
        const pokemonEncontrado = pokemonData.find(p => p.name === selectedPokemonName);
        if (pokemonEncontrado) {
            botoesContainer.innerHTML = '';
            criarBotaoPokemon(pokemonEncontrado);
        }
    }
});

// NOVO: Evento para gerenciar a pesquisa em tempo real e a exibição
searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase();
    
    if (searchTerm.length > 0) {
        const matches = pokemonData.filter(pokemon =>
            pokemon.name.toLowerCase().startsWith(searchTerm)
        );
        displaySuggestions(matches);
        
        // Reseta o visor e os botões enquanto o usuário digita
        visor.classList.remove('is-active');
        setInitialState();
        botoesContainer.innerHTML = '';
    } else {
        suggestionsContainer.style.display = 'none';
        visor.classList.remove('is-active');
        setInitialState();
        botoesContainer.innerHTML = '';
    }
});

// Evento de pesquisa com a tecla 'Enter'
searchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        const searchTerm = event.target.value.toLowerCase();
        const pokemonEncontrado = pokemonData.find(pokemon =>
            pokemon.name.toLowerCase() === searchTerm
        );
        
        botoesContainer.innerHTML = '';
        suggestionsContainer.style.display = 'none';
        
        if (pokemonEncontrado) {
            criarBotaoPokemon(pokemonEncontrado);
        } else {
            botoesContainer.innerHTML = '<p style="text-align: center; color: #9E9E9E; margin-top: 1rem;">Nenhum Pokémon encontrado.</p>';
        }
    }
});

// Inicialização: Define o estado inicial do visor
setInitialState();