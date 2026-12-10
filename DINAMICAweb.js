/* ACTIVITIES */

//usar map ou for each 
//Otimizar as imagens < 72dpi para a web
// html data (para filtrar)!!!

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