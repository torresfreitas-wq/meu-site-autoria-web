// 1. Dados das Partidas (Simulando uma base de dados)
const partidas = [
  {
    liga: "brasileirao",
    nomeLiga: "Brasileirão Série A",
    mandante: "Flamengo",
    visitante: "Palmeiras",
    data: "Domingo • 16:00",
    estadio: "Maracanã"
  },
  {
    liga: "brasileirao",
    nomeLiga: "Brasileirão Série A",
    mandante: "São Paulo",
    visitante: "Atlético-MG",
    data: "Domingo • 18:30",
    estadio: "MorumBIS"
  },
  {
    liga: "libertadores",
    nomeLiga: "CONMEBOL Libertadores",
    mandante: "Botafogo",
    visitante: "River Plate",
    data: "Quarta • 21:30",
    estadio: "Nilton Santos"
  },
  {
    liga: "libertadores",
    nomeLiga: "CONMEBOL Libertadores",
    mandante: "Internacional",
    visitante: "Peñarol",
    data: "Quinta • 21:30",
    estadio: "Beira-Rio"
  },
  {
    liga: "champions",
    nomeLiga: "UEFA Champions League",
    mandante: "Real Madrid",
    visitante: "Manchester City",
    data: "Terça • 16:00",
    estadio: "Santiago Bernabéu"
  },
  {
    liga: "champions",
    nomeLiga: "UEFA Champions League",
    mandante: "Barcelona",
    visitante: "Bayern de Munique",
    data: "Quarta • 16:00",
    estadio: "Estádio Olímpico"
  }
];

// 2. Renderização e Filtro de Jogos
const listaJogos = document.getElementById("lista-jogos");
const botoesFiltro = document.querySelectorAll(".filtro-btn");

function renderizarJogos(filtro) {
  listaJogos.innerHTML = "";

  const jogosFiltrados = filtro === "todos" 
    ? partidas 
    : partidas.filter(jogo => jogo.liga === filtro);

  jogosFiltrados.forEach(jogo => {
    const card = document.createElement("article");
    card.className = "jogo-card";
    card.innerHTML = `
      <span class="liga-tag">${jogo.nomeLiga}</span>
      <div class="confronto">${jogo.mandante} x ${jogo.visitante}</div>
      <p class="info-jogo">📅 ${jogo.data} | 🏟️ ${jogo.estadio}</p>
    `;
    listaJogos.appendChild(card);
  });
}

// Eventos nos botões de filtro
botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    document.querySelector(".filtro-btn.ativo").classList.remove("ativo");
    botao.classList.add("ativo");
    const ligaSelecionada = botao.getAttribute("data-liga");
    renderizarJogos(ligaSelecionada);
  });
});

// Carrega todos os jogos ao abrir a página
renderizarJogos("todos");

// 3. Simulador Interativo de Partida
const btnSimular = document.getElementById("btn-simular");
const resultadoBox = document.getElementById("resultado-simulacao");
const placarTexto = document.getElementById("placar-texto");
const resumoTexto = document.getElementById("resumo-texto");

btnSimular.addEventListener("click", () => {
  const casa = document.getElementById("time-casa").value;
  const fora = document.getElementById("time-fora").value;

  if (casa === fora) {
    alert("Escolha dois times diferentes para simular a partida!");
    return;
  }

  // Gera placar aleatório realista (0 a 4 gols) e posse de bola
  const golsCasa = Math.floor(Math.random() * 5);
  const golsFora = Math.floor(Math.random() * 5);
  const posseCasa = Math.floor(Math.random() * (65 - 35 + 1)) + 35;
  const posseFora = 100 - posseCasa;

  placarTexto.textContent = `${casa} ${golsCasa} x ${golsFora} ${fora}`;
  resumoTexto.textContent = `Posse de bola: ${casa} (${posseCasa}%) vs ${fora} (${posseFora}%)`;
  
  resultadoBox.classList.remove("oculto");
});

// 4. Validação do Formulário de Palpite
const formPalpite = document.getElementById("form-palpite");
const mensagemForm = document.getElementById("mensagem-form");

formPalpite.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome-torcedor").value.trim();
  const time = document.getElementById("time-campeao").value.trim();

  if (nome === "" || time === "") {
    mensagemForm.style.color = "#DC2626";
    mensagemForm.textContent = "Por favor, preencha seu nome e o time favorito.";
    return;
  }

  mensagemForm.style.color = "#059669";
  mensagemForm.textContent = `Valeu, ${nome}! Seu palpite no ${time} foi registrado com sucesso.`;
  formPalpite.reset();
});

// 5. Menu Responsivo (Mobile)
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("aberto");
});
