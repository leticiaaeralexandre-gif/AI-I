
/* ACTIVITIES */

"use strict";

var ATIVIDADES = [
  {
    id: 1,
    titulo: "Alliance Games 2024",
    data: "21-25 OCTOBER 2024",
    ano: "2024",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Sport & Well-being",
    competencias: ["Teamworking", "Global intercultural competence"]
  },
  {
    id: 2,
    titulo: "Wall of Femme 2025",
    data: "8 MARCH 2025",
    ano: "2025",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Social Impact",
    competencias: ["Communication", "Global intercultural competence"]
  },
  {
    id: 3,
    titulo: "EUNICE On Route 2025",
    data: "8 MAY 2025",
    ano: "2025",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Games",
    competencias: ["Digital competence", "Problem solving"]
  },
  {
    id: 4,
    titulo: "Palio d'Ateneo 2025",
    data: "16-18 MAY 2025",
    ano: "2025",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Sport & Well-being",
    competencias: ["Teamworking", "Self-management"]
  },
  {
    id: 5,
    titulo: "EUNICE & Music 2025",
    data: "22 MAY 2025",
    ano: "2025",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Cultural & Diversity",
    competencias: ["Communication", "Global intercultural competence"]
  },
  {
    id: 6,
    titulo: "Volunteering Camp 2025",
    data: "7-12 JULY 2025",
    ano: "2025",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Sustainability",
    competencias: ["Teamworking", "Technical competence"]
  },
  {
    id: 7,
    titulo: "Day of Languages 2025",
    data: "2 OCTOBER 2025",
    ano: "2025",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Celebration Days",
    competencias: ["Communication", "Global intercultural competence"]
  },
  {
    id: 8,
    titulo: "E-Chess Tournament 2025",
    data: "28 NOVEMBER 2025",
    ano: "2025",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Games",
    competencias: ["Cognitive flexibility", "Self-management"]
  },
  {
    id: 9,
    titulo: "Earth Day 2026",
    data: "22 APRIL 2026",
    ano: "2026",
    imagem: "IMAGENS/LOGOEUNICE.png",
    categoria: "Sustainability",
    competencias: ["Teamworking", "Problem solving"]
  }
];

function obterIdAtividade() {
  var partes = window.location.search.substring(1).split("&");
  var i;

  for (i = 0; i < partes.length; i++) {
    var separador = partes[i].indexOf("=");
    var nome = separador === -1 ? partes[i] : partes[i].substring(0, separador);
    var valor = separador === -1 ? "" : partes[i].substring(separador + 1);

    if (decodeURIComponent(nome.replace(/\+/g, " ")) === "id") {
      return decodeURIComponent(valor.replace(/\+/g, " "));
    }
  }

  return "";
}

function DetalheAtividade(props) {
  var atividade = null;
  var competencias = [];
  var id = parseInt(obterIdAtividade(), 10);
  var i;

  for (i = 0; i < ATIVIDADES.length; i++) {
    if (ATIVIDADES[i].id === id) {
      atividade = ATIVIDADES[i];
    }
  }

  if (atividade === null) {
    return React.createElement(
      "main",
      { className: "detalhe-atividade" },
      React.createElement("h1", null, "Activity not found"),
      React.createElement(
        "p",
        null,
        "The activity may have been removed or the address may be incorrect."
      ),
      React.createElement(
        "a",
        { className: "voltar-atividades", href: "index.html#atividades" },
        "Back to activities"
      )
    );
  }

  for (i = 0; i < atividade.competencias.length; i++) {
    competencias.push(
      React.createElement(
        "span",
        { key: atividade.competencias[i], className: "badge-comp" },
        atividade.competencias[i]
      )
    );
  }

  return React.createElement(
    "main",
    { className: "detalhe-atividade" },
    React.createElement(
      "a",
      { className: "voltar-atividades", href: "index.html#atividades" },
      "← Back to activities"
    ),
    React.createElement(
      "section",
      { className: "hero-detalhe" },
      React.createElement("img", {
        className: "imagem-detalhe",
        src: atividade.imagem,
        alt: atividade.titulo
      }),
      React.createElement(
        "div",
        { className: "introducao-detalhe" },
        React.createElement("p", { className: "data-ativ" }, atividade.data),
        React.createElement("h1", null, atividade.titulo),
        React.createElement("span", { className: "badge-cat" }, atividade.categoria),
        React.createElement(
          "p",
          { className: "resumo-detalhe" },
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in sem nec erat facilisis consequat."
        )
      )
    ),
    React.createElement(
      "section",
      { className: "conteudo-detalhe" },
      React.createElement(
        "article",
        { className: "descricao-detalhe" },
        React.createElement("p", { className: "rotulo-detalhe" }, "About the activity"),
        React.createElement(
          "h2",
          null,
          "A moment in the EUNICE community"
        ),
        React.createElement(
          "p",
          null,
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        ),
        React.createElement(
          "p",
          null,
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        )
      ),
      React.createElement(
        "aside",
        { className: "competencias-detalhe" },
        React.createElement("p", { className: "rotulo-detalhe" }, "What you develop"),
        React.createElement("h2", null, "Competencies"),
        React.createElement("div", { className: "competencias-detalhe-lista" }, competencias)
      )
    )
  );
}
//-----------------
var raizDetalhe = document.getElementById("detalhe-atividade-root");

function iniciarFiltros() {
  var pesquisa = document.getElementById("campo-pesquisa");
  var botoesCategoria = document.getElementsByClassName("cartao-cat");
  var botoesCompetencia = document.getElementsByClassName("botao-comp");
  var botaoLimpar = document.getElementById("limpar-filtros");
  var categoriaSelecionada = "";
  var competenciaSelecionada = "";
  var i;

  function filtrarCartoes() {
    var cartoes = document.getElementsByClassName("link-cartao-ativ");
    var termo = pesquisa.value.toLowerCase();
    var quantidade = 0;
    var j;



    for (j = 0; j < cartoes.length; j++) {
      var artigo = cartoes[j].getElementsByTagName("article")[0];
      var texto = cartoes[j].textContent.toLowerCase();
      var categoria = artigo.getAttribute("data-categoria");
      var competencias = artigo.getAttribute("data-competencias");
      var corresponde = texto.indexOf(termo) !== -1;

      if (categoriaSelecionada !== "" && categoria !== categoriaSelecionada) {
        corresponde = false;
      }

      if (competenciaSelecionada !== "" && competencias.indexOf("|" + competenciaSelecionada + "|") === -1) {
        corresponde = false;
      }

      cartoes[j].style.display = corresponde ? "" : "none";

      if (corresponde) {
        quantidade++;
      }
    }

    document.getElementById("quantidade-atividades").textContent = "Activities (" + quantidade + ")";
    document.getElementById("sem-resultados").style.display = quantidade === 0 ? "block" : "none";
  }

  pesquisa.addEventListener("input", filtrarCartoes);

  for (i = 0; i < botoesCategoria.length; i++) {
    botoesCategoria[i].addEventListener("click", function() {
      if (categoriaSelecionada === this.getAttribute("data-categoria")) {
        categoriaSelecionada = "";
      } else {
        categoriaSelecionada = this.getAttribute("data-categoria");
      }

      var j;
      for (j = 0; j < botoesCategoria.length; j++) {
        var ativo = botoesCategoria[j].getAttribute("data-categoria") === categoriaSelecionada;
        botoesCategoria[j].className = ativo ? "cartao-cat cartao-cat-ativa" : "cartao-cat";
        botoesCategoria[j].setAttribute("aria-pressed", ativo ? "true" : "false");
      }

      filtrarCartoes();
    });
  }

  for (i = 0; i < botoesCompetencia.length; i++) {
    botoesCompetencia[i].addEventListener("click", function() {
      if (competenciaSelecionada === this.getAttribute("data-competencia")) {
        competenciaSelecionada = "";
      } else {
        competenciaSelecionada = this.getAttribute("data-competencia");
      }

      var j;
      for (j = 0; j < botoesCompetencia.length; j++) {
        var ativo = botoesCompetencia[j].getAttribute("data-competencia") === competenciaSelecionada;
        botoesCompetencia[j].className = ativo ? "botao-comp botao-comp-ativa" : "botao-comp";
        botoesCompetencia[j].setAttribute("aria-pressed", ativo ? "true" : "false");
      }

      filtrarCartoes();
    });
  }

  botaoLimpar.addEventListener("click", function() {
    pesquisa.value = "";
    categoriaSelecionada = "";
    competenciaSelecionada = "";

    for (var j = 0; j < botoesCategoria.length; j++) {
      botoesCategoria[j].className = "cartao-cat";
      botoesCategoria[j].setAttribute("aria-pressed", "false");
    }

    for (j = 0; j < botoesCompetencia.length; j++) {
      botoesCompetencia[j].className = "botao-comp";
      botoesCompetencia[j].setAttribute("aria-pressed", "false");
    }

    filtrarCartoes();
  });

  filtrarCartoes();
}

if (document.getElementById("categorias-filtro") !== null) {
  iniciarFiltros();
}

if (raizDetalhe !== null) {
  ReactDOM.render(
    React.createElement(DetalheAtividade, null),
    raizDetalhe
  );
}
