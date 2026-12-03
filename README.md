# dandev — Portfólio

Site de portfólio feito em **React** para a PAS da disciplina **Programação WEB Front-End** (ADS – 2º período).

Ao abrir o site, aparece uma **tela de entrada com uma pasta 3D** (`src/components/intro/`). Clicar nela, tocar ou pressionar Enter abre a pasta e leva ao portfólio; Esc ou "Pular introdução" vão direto. Quem ativou "reduzir movimento" no sistema vê só uma transição suave.

O site tem quatro páginas:

- **Início**: apresentação, habilidades e atalhos para as seções
- **Projetos**: cards com link da aplicação e do código, com filtro por tecnologia
- **Vídeos**: vídeos do YouTube incorporados
- **Apresentações**: arquivos PPT para baixar ou ver online

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # gera a versão final na pasta dist/
npm run preview  # testa a versão final
```

Para abrir o site sem a tela de entrada (útil para gravar o vídeo ou tirar screenshots), use `?intro=0` no endereço, por exemplo `http://localhost:5173/?intro=0#/projetos`.

## Como editar o conteúdo

Todo o conteúdo fica em `src/data/`, sem precisar mexer nos componentes:

| Arquivo | O que tem |
|---|---|
| `perfil.js` | nome, cargo, resumo, habilidades e contatos |
| `projetos.js` | projetos: cada um tem página própria (`#/projetos/<id>`) com vídeo, detalhes, tecnologias, links e apresentação. `imagem` (screenshot real em `public/projetos/`) e `destaque: true` controlam a vitrine "Meus projetos" da página inicial (até 3) |
| `videos.js` | vídeos avulsos. Vídeo de projeto vai no campo `video` do projeto e aparece sozinho na página Vídeos |
| `apresentacoes.js` | apresentações (coloque os arquivos em `public/apresentacoes/`) |
| `experiencias.js` | trajetória profissional (linha do tempo no fim da seção Sobre mim). Logotipos oficiais em `public/experiencia/` |

## Crachá da Home

Na página Início há um crachá pendurado (`src/components/cracha/HangingIDBadge.jsx`). Ele balança com uma física de pêndulo (`src/hooks/usePenduloFisico.js`), inclina seguindo o cursor (`src/hooks/useInclinacao3D.js`) e, ao ser clicado, abre uma apresentação com links.

Para personalizar, edite `src/data/perfil.js`:

- **Foto**: coloque a imagem em `public/` (ex.: `public/foto-daniel.jpg`) e preencha `foto: 'foto-daniel.jpg'`. Enquanto estiver vazio, aparece o monograma DT.
- **Currículo**: coloque o PDF em `public/` e preencha `curriculo: 'curriculo.pdf'`.
- **GitHub / LinkedIn**: campos `github` e `linkedin`.

## Habilidades (painel de tecnologias)

As tecnologias ficam em `habilidades` no `src/data/perfil.js`, agrupadas por stack. O logo de cada uma vem de `src/components/home/habilidades/marcas.js`, pelo nome (tecnologia sem logo cadastrado aparece só com o nome).

Créditos dos logos (versões oficiais monocromáticas):

- [Simple Icons](https://simpleicons.org) — licença CC0 (pacote `simple-icons`).
- VS Code e CSS3: [Devicon](https://devicon.dev) — licença MIT, Copyright (c) 2015 konpa.

- Brasão de Nossa Senhora de Lourdes/SE (linha do tempo): [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brasao_nslourdes.svg), domínio público no Brasil (obra de governo municipal).

Os logos são marcas de seus respectivos donos e aparecem apenas para indicar as tecnologias usadas.

## Conceitos de IHC aplicados

- **Visibilidade do estado do sistema**: o item do menu da página atual fica destacado, o título da aba muda conforme a página e o filtro informa quantos projetos foram encontrados.
- **Consistência e padrões**: o mesmo cabeçalho, rodapé, cards e botões em todas as páginas.
- **Controle e liberdade do usuário**: tema claro/escuro, filtros que podem ser desfeitos e uma página 404 com caminho de volta.
- **Reconhecer em vez de lembrar**: menu sempre visível (fixo no topo) e ícones acompanhados de texto.
- **Design minimalista**: cada página tem um só objetivo e uma hierarquia visual clara.
- **Acessibilidade**: link "Pular para o conteúdo", foco visível, navegação por teclado, `aria-*` nos controles, contraste adequado, respeito a `prefers-reduced-motion` e layout responsivo (menu hambúrguer no celular).

## Entrega (AVA)

1. Rode `npm run build` para confirmar que o projeto compila.
2. Compacte a pasta do projeto **sem** `node_modules` e `dist` (.zip ou .rar).
3. Crie um arquivo `.txt` com o link do vídeo de apresentação.
