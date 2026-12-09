# Do Big Bang ao Sistema Solar

Uma linha do tempo em seis etapas sobre a origem do universo e do sistema solar, com fotos reais de telescópios e sondas.

## Como usar

Abra o `index.html` no navegador, ou acesse a versão publicada no GitHub Pages. Navegue pelos botões, pelo índice ou com as setas do teclado.

## Estrutura

- `index.html`: estrutura da página.
- `styles.css`: aparência.
- `data.js`: textos das etapas e dados das imagens (crédito, licença e link de origem).
- `app.js`: lógica de navegação, gesto de arrastar e botão de instalação.
- `manifest.webmanifest`, `sw.js` e `icon-*.png`: fazem dele um PWA instalável, que funciona offline depois da primeira visita.

Para mudar um texto ou trocar uma imagem, edite apenas o `data.js`.

## Instalar no celular

Abra o site no Chrome do Android e use **Instalar como app** (ou o menu do navegador → *Adicionar à tela inicial*). No iPhone, use o Safari → Compartilhar → *Adicionar à Tela de Início*. Para o app buscar uma versão nova depois de uma mudança, aumente o valor de `VERSAO` em `sw.js`.

## Publicar no GitHub Pages

1. Envie os arquivos para o repositório.
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.

## Imagens e créditos

As imagens são carregadas direto dos servidores da NASA, da ESA, do ESO e do Hubble, por isso o repositório fica leve e não guarda arquivos de imagem. Cada imagem mostra o crédito e o link de origem. Antes de reutilizar uma imagem fora deste app, confira a licença na fonte.

A etapa do Big Bang não tem fotografia, por isso aparece como ilustração conceitual.
