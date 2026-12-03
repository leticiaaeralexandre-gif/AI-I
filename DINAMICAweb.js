/* ACTIVITIES */

"use strict";

var CATEGORIAS = [
  "Celebration Days",
  "Cultural & Diversity",
  "Games",
  "Social Impact",
  "Sport & Well-being",
  "Sustainability"
];

var COMPETENCIAS = [
  "Cognitive flexibility",
  "Communication",
  "Digital competence",
  "Global intercultural competence",
  "Problem solving",
  "Self-management",
  "Teamworking",
  "Technical competence"
];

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

function CartaoAtividade(props) {
  var item = props.atividade;
  var badges = [];
  var i;

  for (i = 0; i < item.competencias.length; i++) {
    badges.push(
      React.createElement(
        "span",
        { key: item.competencias[i], className: "badge-comp" },
        item.competencias[i]
      )
    );
  }

  return React.createElement(
    "article",
    { className: "cartao-ativ" },
    React.createElement("img", {
      src: item.imagem,
      alt: item.titulo
    }),
    React.createElement(
      "div",
      { className: "conteudo-cartao" },
      React.createElement("p", { className: "data-ativ" }, item.data),
      React.createElement("h3", { className: "titulo-ativ" }, item.titulo),
      React.createElement("span", { className: "badge-cat" }, item.categoria),
      badges
    )
  );
}

class ModuloAtividades extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      pesquisa: "",
      categoria: "",
      competencia: ""
    };
  }

  aoPesquisar(e) {
    this.setState({ pesquisa: e.target.value });
  }

  aoClicarCategoria(cat) {
    if (this.state.categoria === cat) {
      this.setState({ categoria: "" });
    } else {
      this.setState({ categoria: cat });
    }
  }

  aoClicarCompetencia(comp) {
    if (this.state.competencia === comp) {
      this.setState({ competencia: "" });
    } else {
      this.setState({ competencia: comp });
    }
  }

  aoLimpar() {
    this.setState({
      pesquisa: "",
      categoria: "",
      competencia: ""
    });
  }

  filtrarLista() {
    var lista = [];
    var termo = this.state.pesquisa.toLowerCase();
    var i;
    var j;

    for (i = 0; i < ATIVIDADES.length; i++) {
      var item = ATIVIDADES[i];
      var okPesquisa = true;
      var okCategoria = true;
      var okCompetencia = true;

      if (termo !== "") {
        var titulo = item.titulo.toLowerCase();
        var categoria = item.categoria.toLowerCase();
        var competencias = item.competencias.join(" ").toLowerCase();
        if (titulo.indexOf(termo) === -1 && categoria.indexOf(termo) === -1 && competencias.indexOf(termo) === -1) {
          okPesquisa = false;
        }
      }

      if (this.state.categoria !== "" && item.categoria !== this.state.categoria) {
        okCategoria = false;
      }

      if (this.state.competencia !== "") {
        var temComp = false;
        for (j = 0; j < item.competencias.length; j++) {
          if (item.competencias[j] === this.state.competencia) {
            temComp = true;
          }
        }
        if (!temComp) {
          okCompetencia = false;
        }
      }

      if (okPesquisa && okCategoria && okCompetencia) {
        lista.push(item);
      }
    }

    return lista;
  }

  render() {
    var self = this;
    var filtradas = this.filtrarLista();
    var catsRender = [];
    var compsRender = [];
    var cardsRender = [];
    var i;

    for (i = 0; i < CATEGORIAS.length; i++) {
      (function(nomeCat) {
        var cls = "cartao-cat";
        if (self.state.categoria === nomeCat) {
          cls = "cartao-cat cartao-cat-ativa";
        }
        catsRender.push(
          React.createElement(
            "div",
            {
              key: nomeCat,
              className: cls,
              onClick: function() { self.aoClicarCategoria(nomeCat); }
            },
            React.createElement("h3", null, nomeCat)
          )
        );
      })(CATEGORIAS[i]);
    }

    for (i = 0; i < COMPETENCIAS.length; i++) {
      (function(nomeComp) {
        var ativa = self.state.competencia === nomeComp;
        var clsComp = ativa ? "botao-comp botao-comp-ativa" : "botao-comp";
        var rotuloComp = ativa ? "✓ " + nomeComp : nomeComp;
        compsRender.push(
          React.createElement(
            "button",
            {
              key: nomeComp,
              type: "button",
              className: clsComp,
              onClick: function() { self.aoClicarCompetencia(nomeComp); }
            },
            rotuloComp
          )
        );
      })(COMPETENCIAS[i]);
    }

    for (i = 0; i < filtradas.length; i++) {
      cardsRender.push(
        React.createElement(CartaoAtividade, {
          key: filtradas[i].id,
          atividade: filtradas[i]
        })
      );
    }

    if (cardsRender.length === 0) {
      cardsRender.push(
        React.createElement("p", { key: "sem-resultados" }, "Nenhuma atividade encontrada.")
      );
    }

    return React.createElement(
      "div",
      null,
      React.createElement(
        "section",
        { id: "atividades", className: "bloco-atividades" },
        React.createElement(
          "div",
          { className: "cabecalho-atividades" },
          React.createElement(
            "h1",
            null,
            "Discover.",
            React.createElement("br"),
            React.createElement("span", { className: "amarelo-eunice" }, "Filter. Remember.")
          ),
          React.createElement(
            "p",
            { className: "descricao-atividades" },
            "From classrooms to playing fields — discover the experiences that shaped the EUNICE community."
          )
        ),
        React.createElement("input", {
          type: "search",
          className: "campo-pesquisa",
          placeholder: "Search by activity, location or competency...",
          value: this.state.pesquisa,
          onChange: function(e) { self.aoPesquisar(e); }
        }),
        React.createElement("p", { className: "rotulo-filtro" }, "Categories"),
        React.createElement("div", { className: "grelha-categorias" }, catsRender),
        React.createElement("p", { className: "rotulo-filtro" }, "Competencies"),
        React.createElement("div", { className: "lista-comp" }, compsRender),
        React.createElement(
          "div",
          { className: "cabecalho-resultados" },
          React.createElement("p", null, "Activities (" + filtradas.length + ")"),
          React.createElement(
            "button",
            {
              type: "button",
              className: "botao-reset",
              onClick: function() { self.aoLimpar(); }
            },
            "Limpar filtros"
          )
        ),
        React.createElement("div", { className: "grelha-cartoes" }, cardsRender)
      )
    );
  }
}

ReactDOM.render(
  React.createElement(ModuloAtividades, null),
  document.getElementById("atividades-root")
);
/* ---- */











/* TIMELINE */
"use strict";

// Imagem usada se a foto de uma atividade não for encontrada
var IMAGEM_PADRAO = "IMAGENS/exemplo.jpg";

// Troca o campo "imagem" pelo nome real de cada foto na pasta IMAGENS/
var ATIVIDADES = [
  { id: 1,  titulo: "Cooking Show 2023",       data: "7 NOVEMBER 2023",    ano: "2023", imagem: "IMAGENS/CookingShow2023.jpg" },
  { id: 2,  titulo: "Webinar 2023",            data: "9 NOVEMBER 2023",    ano: "2023", imagem: "IMAGENS/Webinar2023.jpg" },
  { id: 3,  titulo: "Guided Tour 2023",        data: "16 NOVEMBER 2023",   ano: "2023", imagem: "IMAGENS/GuidedTour2023.jpg" },
  { id: 4,  titulo: "E-Chess Tournament 2023", data: "28 NOVEMBER 2023",   ano: "2023", imagem: "IMAGENS/EChess2023.jpg" },
  { id: 5,  titulo: "Roundtable 2023",         data: "30 NOVEMBER 2023",   ano: "2023", imagem: "IMAGENS/Roundtable2023.jpg" },
  { id: 6,  titulo: "Alliance Games 2024",     data: "21-25 OCTOBER 2024", ano: "2024", imagem: "IMAGENS/AllianceGames2024.jpg" },
  { id: 7,  titulo: "Wall of Femme 2025",      data: "8 MARCH 2025",       ano: "2025", imagem: "IMAGENS/WallOfFemme2025.jpg" },
  { id: 8,  titulo: "EUNICE On Route 2025",    data: "8 MAY 2025",         ano: "2025", imagem: "IMAGENS/OnRoute2025.jpg" },
  { id: 9,  titulo: "Palio d'Ateneo 2025",     data: "16-18 MAY 2025",     ano: "2025", imagem: "IMAGENS/Palio2025.jpg" },
  { id: 10, titulo: "EUNICE & Music 2025",     data: "22 MAY 2025",        ano: "2025", imagem: "IMAGENS/Music2025.jpg" },
  { id: 11, titulo: "Volunteering Camp 2025",  data: "7-12 JULY 2025",     ano: "2025", imagem: "IMAGENS/VolunteeringCamp2025.jpg" },
  { id: 12, titulo: "Day of Languages 2025",   data: "2 OCTOBER 2025",     ano: "2025", imagem: "IMAGENS/DayOfLanguages2025.jpg" },
  { id: 13,  titulo: "Alliance Games 2025",     data: "11 NOVEMBER 2025",  ano: "2025", imagem: "IMAGENS/AllianceGames2025.jpg" },
  { id: 14, titulo: "E-Chess Tournament 2025", data: "28 NOVEMBER 2025",   ano: "2025", imagem: "IMAGENS/EChess2025.jpg" },
  { id: 15, titulo: "Earth Day 2026",          data: "22 APRIL 2026",      ano: "2026", imagem: "IMAGENS/EarthDay2026.jpg" },
  { id: 16, titulo: "EUNICE Oddyssey 2026",    data: "4-31 MAY 2026",      ano: "2026", imagem: "IMAGENS/EUNICEOddyssey2026.jpg" },
  { id: 17, titulo: "EUNICE Playlist 2026",    data: "21 JUNE 2026",       ano: "2026", imagem: "IMAGENS/EUNICEPlaylist026.jpg" },
];

function CartaoTimeline(props) {
  var item = props.atividade;
  var marcador;

  // Só o primeiro cartão de cada ano mostra o ano e o ponto
  if (props.mostrarAno) {
    marcador = React.createElement(
      "div",
      { className: "timeline-marcador" },
      React.createElement("span", { className: "timeline-ano" }, item.ano),
      React.createElement("span", { className: "timeline-ponto" })
    );
  } else {
    marcador = React.createElement("div", { className: "timeline-marcador" });
  }

  // "21-25 OCTOBER 2024" -> "21-25 OCTOBER"
  var dataSemAno = item.data.replace(" " + item.ano, "");

  return React.createElement(
    "article",
    { className: "timeline-item" },
    marcador,
    React.createElement(
      "div",
      { className: "timeline-cartao" },
      React.createElement("img", {
        src: item.imagem,
        alt: item.titulo,
        onError: function (e) {
          // se a foto não existir, mostra a imagem padrão (sem entrar em ciclo)
          if (e.target.src.indexOf("LOGOEUNICE") === -1) {
            e.target.src = IMAGEM_PADRAO;
          }
        }
      }),
      React.createElement(
        "div",
        { className: "timeline-cartao-info" },
        React.createElement("p", { className: "timeline-data" }, dataSemAno),
        React.createElement("h3", null, item.titulo)
      )
    )
  );
}

function Timeline() {
  var cartoes = [];
  var anoAnterior = "";
  var i;

  for (i = 0; i < ATIVIDADES.length; i++) {
    var item = ATIVIDADES[i];
    cartoes.push(
      React.createElement(CartaoTimeline, {
        key: item.id,
        atividade: item,
        mostrarAno: item.ano !== anoAnterior
      })
    );
    anoAnterior = item.ano;
  }

  return React.createElement(
    "section",
    { id: "3", className: "timeline-secao" },
    React.createElement(
      "div",
      { className: "timeline-cabecalho" },
      React.createElement(
        "h2",
        null,
        React.createElement("span", { className: "texto-branco" }, "Our journey"),
        React.createElement("span", { className: "texto-amarelo" }, "through time.")
      )
    ),
    React.createElement(
      "div",
      { className: "timeline-barra-wrapper" },
      React.createElement("div", { className: "timeline-linha-gradiente" })
    ),
    React.createElement("div", { className: "timeline-cartoes" }, cartoes)
  );
}

ReactDOM.render(
  React.createElement(Timeline, null),
  document.getElementById("timeline-root")
);
/* ---- */