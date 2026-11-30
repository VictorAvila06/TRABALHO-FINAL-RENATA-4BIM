const perfil = {
  nome: "Victor Avila",
  curso: "Engenharia de Software",
  habilidades: ["HTML", "CSS", "JavaScript", "Git e GitHub", "Flexbox", "CSS Grid", "Responsividade"]
};

const projetos = [
  { titulo: "Portfolio Pessoal", categoria: "web", descricao: "Este site, feito com HTML, CSS e JavaScript."},
  { titulo: "Calculadora de Media", categoria: "javascript", descricao: "Calcula a media de notas e informa se o aluno foi aprovado."},
  { titulo: "Pagina de Receitas", categoria: "web", descricao: "Pagina com listas, imagens e links usando HTML semantico."},
  { titulo: "Formulario de Cadastro", categoria: "web", descricao: "Formulario com validacao HTML5 e estilizacao em CSS."},
  { titulo: "Lista de Tarefas", categoria: "javascript", descricao: "Adiciona e remove itens manipulando o DOM."},
  { titulo: "Layout com Grid", categoria: "css", descricao: "Layout responsivo usando CSS Grid e media queries."}
];

function obterSaudacao(hora) {
  let saudacao;
  if (hora < 12) {
    saudacao = "Bom dia";
  } else if (hora < 18) {
    saudacao = "Boa tarde";
  } else {
    saudacao = "Boa noite";
  }
  return saudacao + "! Eu sou";
}

function mostrarSaudacao() {
  const elemento = document.getElementById("saudacao");
  if (elemento) {
    elemento.textContent = obterSaudacao(new Date().getHours());
  }
}

function criarListaHabilidades() {
  const lista = document.getElementById("lista-habilidades");
  if (!lista) return;
  for (let i = 0; i < perfil.habilidades.length; i++) {
    const item = document.createElement("li");
    item.textContent = perfil.habilidades[i];
    item.style.animationDelay = i * 0.1 + "s";
    lista.appendChild(item);
  }
}

function mostrarProjetos(categoria) {
  const grade = document.getElementById("grade-projetos");
  if (!grade) return;
  grade.innerHTML = "";
  let quantidade = 0;

  projetos.forEach(function (projeto) {
    if (categoria === "todos" || projeto.categoria === categoria) {
      const cartao = document.createElement("article");
      cartao.className = "cartao";
      cartao.innerHTML =
        '<span class="cartao__tag">' + projeto.categoria + "</span>" +
        "<h3>" + projeto.titulo + "</h3>" +
        "<p>" + projeto.descricao + "</p>";
      grade.appendChild(cartao);
      quantidade++;
    }
  });

  const contador = document.getElementById("contador-projetos");
  if (contador) {
    switch (quantidade) {
      case 0: contador.textContent = "Nenhum projeto encontrado."; break;
      case 1: contador.textContent = "1 projeto encontrado."; break;
      default: contador.textContent = quantidade + " projetos encontrados.";
    }
  }
}

function configurarFiltros() {
  const botoes = document.querySelectorAll(".filtros button");
  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      botoes.forEach(function (b) { b.classList.remove("ativo"); });
      botao.classList.add("ativo");
      mostrarProjetos(botao.dataset.categoria);
    });
  });
}

function calcularMedia(notas) {
  let soma = 0;
  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
  }
  return soma / notas.length;
}

function configurarCalculadora() {
  const formulario = document.getElementById("form-media");
  if (!formulario) return;
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const notas = [
      Number(document.getElementById("nota1").value),
      Number(document.getElementById("nota2").value),
      Number(document.getElementById("nota3").value)
    ];
    const media = calcularMedia(notas);
    const resultado = document.getElementById("resultado-media");
    const aprovado = media >= 7;
    resultado.textContent = "Media: " + media.toFixed(1) + " — " + (aprovado ? "Aprovado ✅" : "Reprovado ❌");
    resultado.style.color = aprovado ? "green" : "red";
  });
}

function validarEmail(email) {
  return email.includes("@") && email.includes(".") && email.length >= 6;
}

function configurarFormularioContato() {
  const formulario = document.getElementById("form-contato");
  if (!formulario) return;

  const campoMensagem = document.getElementById("mensagem");
  const contador = document.getElementById("contador-caracteres");
  campoMensagem.addEventListener("input", function () {
    contador.textContent = campoMensagem.value.length + "/300 caracteres";
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const erro = document.getElementById("erro-formulario");
    const sucesso = document.getElementById("sucesso-formulario");
    sucesso.classList.add("oculto");

    if (nome.length < 3) {
      erro.textContent = "Digite um nome com pelo menos 3 letras.";
    } else if (!validarEmail(email)) {
      erro.textContent = "Digite um e-mail valido.";
    } else {
      erro.textContent = "";
      sucesso.textContent = "Obrigado, " + nome + "! Sua mensagem foi registrada (simulacao).";
      sucesso.classList.remove("oculto");
      formulario.reset();
      contador.textContent = "0/300 caracteres";
    }
  });
}

function configurarVoltarTopo() {
  const botao = document.getElementById("voltar-topo");
  if (!botao) return;
  window.addEventListener("scroll", function () {
    botao.classList.toggle("visivel", window.scrollY > 300);
  });
  botao.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function atualizarAnoRodape() {
  const ano = document.getElementById("ano-atual");
  if (ano) ano.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", function () {
  mostrarSaudacao();
  criarListaHabilidades();
  mostrarProjetos("todos");
  configurarFiltros();
  configurarCalculadora();
  configurarFormularioContato();
  configurarVoltarTopo();
  atualizarAnoRodape();
});