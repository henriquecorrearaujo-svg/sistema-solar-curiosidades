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

  function mostrar(indice, primeira) {
    const direcao = indice >= atual ? "vindo-da-direita" : "vindo-da-esquerda";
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

    etapaEl.classList.remove("vindo-da-direita", "vindo-da-esquerda");
    if (!primeira) {
      void etapaEl.offsetWidth; // reinicia a animação
      etapaEl.classList.add(direcao);
    }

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

    const ativo = indiceEl.querySelector('[aria-current="step"]');
    if (ativo && ativo.scrollIntoView) {
      ativo.scrollIntoView({ block: "nearest", inline: "center" });
    }

    if (!primeira) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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

  // Gesto de arrastar para o lado muda de etapa.
  let inicioX = null;
  let inicioY = null;

  etapaEl.addEventListener("touchstart", function (e) {
    inicioX = e.touches[0].clientX;
    inicioY = e.touches[0].clientY;
  }, { passive: true });

  etapaEl.addEventListener("touchend", function (e) {
    if (inicioX === null) return;
    const dx = e.changedTouches[0].clientX - inicioX;
    const dy = e.changedTouches[0].clientY - inicioY;
    inicioX = inicioY = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) btnProxima.click();
    else btnAnterior.click();
  }, { passive: true });

  // Botão para instalar o app, quando o navegador permitir.
  const btnInstalar = document.getElementById("instalar");
  let convite = null;

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    convite = e;
    btnInstalar.hidden = false;
  });

  btnInstalar.addEventListener("click", function () {
    if (!convite) return;
    convite.prompt();
    convite.userChoice.finally(function () {
      convite = null;
      btnInstalar.hidden = true;
    });
  });

  window.addEventListener("appinstalled", function () {
    btnInstalar.hidden = true;
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  montarIndice();
  montarCreditos();
  mostrar(0, true);
})();
