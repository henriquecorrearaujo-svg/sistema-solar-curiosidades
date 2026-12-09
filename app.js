(function () {
  const etapaEl = document.getElementById("etapa");
  const indiceEl = document.getElementById("indice");
  const contadorEl = document.getElementById("contador");
  const btnAnterior = document.getElementById("anterior");
  const btnProxima = document.getElementById("proxima");
  const listaCreditos = document.getElementById("lista-creditos");

  let atual = 0;

  function criarLink(texto, url) {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = texto;
    return a;
  }

  function criarMidia(etapa) {
    const figura = document.createElement("figure");
    figura.className = "midia";

    if (!etapa.imagem) {
      const semFoto = document.createElement("div");
      semFoto.className = "sem-foto";
      semFoto.textContent = "Ilustração conceitual: não existe fotografia deste momento.";
      figura.appendChild(semFoto);
      return figura;
    }

    const img = document.createElement("img");
    img.src = etapa.imagem.url;
    img.alt = etapa.imagem.alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", function () {
      const aviso = document.createElement("p");
      aviso.className = "aviso";
      aviso.textContent = "Não foi possível carregar a imagem. Use o link de origem abaixo.";
      img.replaceWith(aviso);
    });
    figura.appendChild(img);

    const legenda = document.createElement("figcaption");
    legenda.append("Crédito: " + etapa.imagem.credito + " · ");
    legenda.appendChild(criarLink("ver origem", etapa.imagem.fonte));
    figura.appendChild(legenda);

    return figura;
  }

  function mostrar(indice) {
    atual = indice;
    const etapa = ETAPAS[atual];

    etapaEl.replaceChildren();

    const cabecalho = document.createElement("p");
    cabecalho.className = "periodo";
    cabecalho.textContent = etapa.periodo;

    const titulo = document.createElement("h2");
    titulo.textContent = etapa.titulo;

    const texto = document.createElement("p");
    texto.className = "texto";
    texto.textContent = etapa.texto;

    etapaEl.append(criarMidia(etapa), cabecalho, titulo, texto);

    contadorEl.textContent = (atual + 1) + " de " + ETAPAS.length;
    btnAnterior.disabled = atual === 0;
    btnProxima.disabled = atual === ETAPAS.length - 1;

    indiceEl.querySelectorAll("button").forEach(function (botao, i) {
      if (i === atual) {
        botao.setAttribute("aria-current", "step");
      } else {
        botao.removeAttribute("aria-current");
      }
    });

    etapaEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function montarIndice() {
    ETAPAS.forEach(function (etapa, i) {
      const item = document.createElement("li");
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = etapa.titulo;
      botao.addEventListener("click", function () {
        mostrar(i);
      });
      item.appendChild(botao);
      indiceEl.appendChild(item);
    });
  }

  function montarCreditos() {
    ETAPAS.filter(function (etapa) {
      return etapa.imagem;
    }).forEach(function (etapa) {
      const item = document.createElement("li");
      item.append(etapa.titulo + ": " + etapa.imagem.credito + " (" + etapa.imagem.licenca + ") · ");
      item.appendChild(criarLink("origem", etapa.imagem.fonte));
      listaCreditos.appendChild(item);
    });
  }

  btnAnterior.addEventListener("click", function () {
    if (atual > 0) mostrar(atual - 1);
  });

  btnProxima.addEventListener("click", function () {
    if (atual < ETAPAS.length - 1) mostrar(atual + 1);
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowRight") btnProxima.click();
    if (evento.key === "ArrowLeft") btnAnterior.click();
  });

  montarIndice();
  montarCreditos();
  mostrar(0);
})();
