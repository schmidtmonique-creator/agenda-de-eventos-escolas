const eventos = [
  { id: 1, nome: "Torneio de Futebol", categoria: "Esportes", data: "2026-09-10", horario: "09:00", local: "Quadra Poliesportiva", desc: "Campeonato interclasses de futebol society." },
  { id: 2, nome: "Feira de Ciências", categoria: "Tecnologia", data: "2026-09-15", horario: "10:00", local: "Pátio Principal", desc: "Exposição de projetos científicos e robótica dos alunos." },
  { id: 3, nome: "Oficina de Redação", categoria: "Educação", data: "2026-09-20", horario: "14:00", local: "Biblioteca", desc: "Dicas de redação para o ENEM e vestibulares." },
  { id: 4, nome: "Teatro Escolar", categoria: "Cultura", data: "2026-09-25", horario: "18:00", local: "Auditório", desc: "Apresentação da peça 'O Cortiço'." },
  { id: 5, nome: "Olimpíada de Matemática", categoria: "Educação", data: "2026-10-02", horario: "08:00", local: "Salas 10 a 15", desc: "Prova da 1ª fase da olimpíada interna." },
  { id: 6, nome: "Hackathon Junior", categoria: "Tecnologia", data: "2026-10-10", horario: "09:00", local: "Lab. de Informática", desc: "Maratona de programação voltada para iniciantes." },
  { id: 7, nome: "Festival de Música", categoria: "Cultura", data: "2026-10-18", horario: "17:00", local: "Palco Externo", desc: "Apresentações musicais de alunos e bandas locais." },
  { id: 8, nome: "Corrida de Rua Escolar", categoria: "Esportes", data: "2026-10-25", horario: "07:30", local: "Entrada Principal", desc: "Percurso de 3km no entorno da escola." }
];

const tabela = document.getElementById("tabela-eventos");
const campoBusca = document.getElementById("campo-busca");
const botoesFiltro = document.querySelectorAll(".btn-filtro");
const selectEvento = document.getElementById("select-evento");

function renderizarTabela(dados) {
  tabela.innerHTML = "";
  dados.forEach(e => {
    tabela.innerHTML += `
      <tr>
        <td>${e.nome}</td>
        <td>${e.categoria}</td>
        <td>${e.data.split('-').reverse().join('/')}</td>
        <td>${e.horario}</td>
        <td>${e.local}</td>
        <td><button class="btn-detalhes" onclick="verDetalhes(${e.id})">Ver Detalhes</button></td>
      </tr>
    `;
  });
}

function carregarSelectInscricao() {
  selectEvento.innerHTML = eventos.map(e => `<option value="${e.nome}">${e.nome}</option>`).join('');
}

let filtroCategoria = "Todos";
function filtrar() {
  const busca = campoBusca.value.toLowerCase();
  const filtrados = eventos.filter(e => {
    const atendeCategoria = filtroCategoria === "Todos" || e.categoria === filtroCategoria;
    const atendeBusca = e.nome.toLowerCase().includes(busca);
    return atendeCategoria && atendeBusca;
  });
  renderizarTabela(filtrados);
}

botoesFiltro.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".btn-filtro.active").classList.remove("active");
    btn.classList.add("active");
    filtroCategoria = btn.dataset.categoria;
    filtrar();
  });
});

campoBusca.addEventListener("input", filtrar);

// Modal
const modal = document.getElementById("modal-detalhes");
function verDetalhes(id) {
  const evento = eventos.find(e => e.id === id);
  document.getElementById("modal-titulo").innerText = evento.nome;
  document.getElementById("modal-descricao").innerText = evento.desc;
  modal.classList.remove("hidden");
}
document.getElementById("btn-fechar-modal").addEventListener("click", () => modal.classList.add("hidden"));

// Contador Regressivo (para o primeiro evento da lista)
const dataProximoEvento = new Date(`${eventos[0].data}T${eventos[0].horario}:00`).getTime();
setInterval(() => {
  const agora = new Date().getTime();
  const diferenca = dataProximoEvento - agora;
  if (diferenca > 0) {
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);
    document.getElementById("contador").innerText = `${dias}d ${horas}h ${minutos}m ${segundos}s para ${eventos[0].nome}`;
  } else {
    document.getElementById("contador").innerText = "O evento está acontecendo ou já passou!";
  }
}, 1000);

document.getElementById("form-inscricao").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Inscrição realizada com sucesso!");
  e.target.reset();
});

// Inicialização
renderizarTabela(eventos);
carregarSelectInscricao();
