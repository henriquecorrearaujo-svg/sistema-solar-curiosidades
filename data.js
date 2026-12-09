// Conteúdo da linha do tempo. Cada etapa traz o texto e, quando existe, a imagem real
// com crédito e link para a fonte oficial. As imagens são carregadas direto dos servidores
// das agências; confira a licença no link de origem antes de reutilizá-las.

const ETAPAS = [
  {
    id: "big-bang",
    titulo: "O Big Bang",
    periodo: "há cerca de 13,8 bilhões de anos",
    texto:
      "O universo começou em um estado extremamente quente e denso e, desde então, não parou de se expandir. Esse momento não foi fotografado: qualquer imagem dele é uma ilustração.",
    imagem: null,
  },
  {
    id: "radiacao-fundo",
    titulo: "A luz mais antiga do universo",
    periodo: "cerca de 380 mil anos depois do Big Bang",
    texto:
      "Quando o universo esfriou o suficiente para os átomos se formarem, a luz passou a viajar livremente. Essa luz ainda chega até nós como um fundo de micro-ondas. O mapa do satélite Planck mostra pequenas variações de temperatura nesse fundo, que deram origem às futuras galáxias.",
    imagem: {
      url: "https://media.esa.int/legacy/web/images/esa_multimedia/images/2010/07/the_microwave_sky_as_seen_by_planck/9575223-3-eng-GB/The_microwave_sky_as_seen_by_Planck.jpg",
      alt: "Mapa de todo o céu com a radiação cósmica de fundo, captado pelo satélite Planck",
      credito: "ESA / LFI & HFI Consortia",
      licenca: "ESA Standard Licence",
      fonte: "https://www.esa.int/ESA_Multimedia/Images/2010/07/The_microwave_sky_as_seen_by_Planck",
    },
  },
  {
    id: "primeiras-galaxias",
    titulo: "As primeiras galáxias",
    periodo: "os primeiros bilhões de anos",
    texto:
      "A gravidade reuniu gás e matéria até formar as primeiras estrelas e galáxias. O Telescópio Espacial James Webb captou este campo profundo, com milhares de galáxias, algumas das mais fracas já observadas no infravermelho. O aglomerado SMACS 0723, no centro, funciona como lente gravitacional e amplia galáxias muito mais distantes.",
    imagem: {
      url: "https://media.esa.int/legacy/web/images/esa_multimedia/images/2022/07/webb_s_first_deep_field/24354724-1-eng-GB/254471/image-thumb__254471__fit_large/Webb_s_first_deep_field.e02520cd.webp",
      alt: "Campo profundo do James Webb com o aglomerado de galáxias SMACS 0723 e milhares de galáxias ao fundo",
      credito: "NASA, ESA, CSA e STScI",
      licenca: "ESA Standard Licence",
      fonte: "https://www.esa.int/ESA_Multimedia/Images/2022/07/Webb_s_first_deep_field",
    },
  },
  {
    id: "elementos-pesados",
    titulo: "Os elementos pesados",
    periodo: "estrelas que explodiram",
    texto:
      "Estrelas muito massivas terminam a vida em explosões de supernova e espalham elementos mais pesados pelo espaço. A Nebulosa do Caranguejo é o que restou de uma explosão observada em 1054, a cerca de 6.500 anos-luz da Terra. É com essa matéria reciclada que nascem as estrelas e os planetas seguintes.",
    imagem: {
      url: "https://cdn.esahubble.org/archives/images/large/heic2607a.jpg",
      alt: "Nebulosa do Caranguejo, com filamentos de gás coloridos em torno do centro",
      credito: "NASA, ESA, STScI, W. Blair (JHU); processamento de imagem: J. DePasquale (STScI)",
      licenca: "Uso de imagens ESA/Hubble",
      fonte: "https://esahubble.org/images/heic2607a/",
    },
  },
  {
    id: "formacao-sistema-solar",
    titulo: "Nasce o sistema solar",
    periodo: "há cerca de 4,6 bilhões de anos",
    texto:
      "Uma nuvem de gás e poeira colapsou e formou o Sol, cercado por um disco. Nesse disco, a poeira se agrupa aos poucos até formar planetas. HL Tau, a cerca de 450 anos-luz, é uma estrela jovem cujo disco tem anéis e falhas que podem indicar planetas se formando.",
    imagem: {
      url: "https://cdn.eso.org/images/large/eso1436a.jpg",
      alt: "Disco de poeira e gás ao redor da estrela jovem HL Tauri, visto pelo radiotelescópio ALMA",
      credito: "ALMA (ESO/NAOJ/NRAO)",
      licenca: "Termos de uso de imagens da ESO",
      fonte: "https://www.eso.org/public/images/eso1436a/",
    },
  },
  {
    id: "sistema-solar-hoje",
    titulo: "O sistema solar hoje",
    periodo: "o retrato de 1990",
    texto:
      "Em 14 de fevereiro de 1990, a sonda Voyager 1 virou a câmera para trás e fotografou o Sol e seis planetas. Na imagem, a Terra aparece como um pontinho azul, conhecido como Pale Blue Dot. Até hoje, foi a única vez que uma espaçonave tentou fotografar o nosso sistema solar de fora.",
    imagem: {
      url: "https://assets.science.nasa.gov/content/dam/science/psd/solar/2023/09/s/solarsys_portrait.jpg",
      alt: "Retrato do sistema solar feito pela Voyager 1, com o Sol e os planetas como pontos de luz",
      credito: "NASA/JPL-Caltech",
      licenca: "Imagem da NASA (verifique as condições de uso no link)",
      fonte: "https://science.nasa.gov/resource/solar-system-family-portrait/",
    },
  },
];
