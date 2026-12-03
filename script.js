// 1. Captura dos elementos do DOM
const formBusca = document.querySelector("#form-busca");
const inputNome = document.querySelector("#nome");
const statusTexto = document.querySelector("#status");
const containerResultado = document.querySelector("#resultado");

// 2. Escuta o envio do formulário
formBusca.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // Evita que a página recarregue

  const nome = inputNome.value.trim();
  if (!nome) return;

  // Limpa resultados anteriores e exibe status de carregamento
  containerResultado.innerHTML = "";
  statusTexto.textContent = "Buscando guerreiros...";

  try {
    // Faz a requisição GET montando a query string (?name=...)
    const resposta = await axios.get("https://dragonball-api.com/api/characters", {
      params: { name: nome }
    });

    const personagens = resposta.data;

    // Verifica se o array veio vazio
    if (!personagens || personagens.length === 0) {
      statusTexto.textContent = `Nenhum guerreiro encontrado com o nome "${nome}".`;
      return;
    }

    // Atualiza o status e percorre a lista criando um card para cada item
    statusTexto.textContent = `${personagens.length} guerreiro(s) encontrado(s).`;
    
    personagens.forEach((personagem) => {
      criarCard(personagem);
    });

  } catch (erro) {
    console.error("Erro na requisição:", erro);
    statusTexto.textContent = "Erro ao consultar a API. Verifique sua conexão e tente novamente.";
  }
});

function criarCard(personagem) {
  // Cria o elemento principal do card
  const card = document.createElement("article");
  card.classList.add("card");

  // Cria a imagem
  const imagem = document.createElement("img");
  imagem.src = personagem.image;
  imagem.alt = `Imagem de ${personagem.name}`;

  // Cria o título (nome)
  const titulo = document.createElement("h2");
  titulo.textContent = personagem.name;

  // Cria o parágrafo da raça
  const raca = document.createElement("p");
  raca.innerHTML = `<strong>Raça:</strong> ${personagem.race || "Desconhecida"}`;

  // Cria o parágrafo do Ki
  const ki = document.createElement("p");
  ki.innerHTML = `<strong>Ki:</strong> ${personagem.ki || "Não informado"}`;

  // Monta o card e adiciona na tela
  card.appendChild(imagem);
  card.appendChild(titulo);
  card.appendChild(raca);
  card.appendChild(ki);

  containerResultado.appendChild(card);
}