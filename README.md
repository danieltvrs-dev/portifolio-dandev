# TAVS — Portfólio

Portfólio pessoal de **Daniel Tavares**, feito em **React**. Projeto acadêmico da disciplina Programação WEB Front-End, do curso de Análise e Desenvolvimento de Sistemas (2º período).

Ao abrir o site, aparece uma **tela de entrada com uma pasta 3D** (`src/components/intro/`). Clicar nela, tocar ou pressionar Enter abre a pasta e leva ao portfólio; Esc ou "Pular introdução" vão direto. Quem ativou "reduzir movimento" no sistema vê só uma transição suave.

O site tem duas áreas principais:

- **Início**: apresentação, Sobre mim e trajetória, habilidades, projetos em destaque e contato
- **Projetos**: vitrine com busca e filtro por tecnologia. Cada projeto tem página própria (`#/projetos/<id>`) com galeria, vídeo de demonstração, apresentação para baixar e links da aplicação e do código

## Tecnologias

- [React 18](https://react.dev) e [React Router 6](https://reactrouter.com) (rotas com `HashRouter`)
- [Vite 6](https://vite.dev) (servidor de desenvolvimento e build)
- CSS puro, com variáveis para os temas claro e escuro
- [Simple Icons](https://simpleicons.org) (logos) e fonte [Archivo](https://fontsource.org/fonts/archivo), instalada pelo projeto

## Como rodar

É preciso ter o [Node.js](https://nodejs.org) 18, 20, 22 ou mais recente. No terminal, dentro da pasta do projeto:

1. Instale as dependências (só na primeira vez, com internet):

   ```bash
   npm install
   ```

2. Inicie o site e abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`):

   ```bash
   npm run dev
   ```

Para gerar a versão final na pasta `dist/` e testá-la:

```bash
npm run build
npm run preview
```

Para abrir o site sem a tela de entrada use `?intro=0` no endereço, por exemplo `http://localhost:5173/?intro=0#/projetos`.

## Estrutura

```
public/            imagens dos projetos, foto e ícone da aba
src/
  assets/          logo TAVS
  components/      componentes, agrupados por área (cracha, home, intro, projetos, sobre)
  contexts/        estados compartilhados (introdução e seção ativa)
  data/            todo o conteúdo do site
  hooks/           lógica reutilizável (tema, rolagem, física do crachá)
  pages/           Início, Projetos, detalhes do projeto e página não encontrada
  styles/          estilos das páginas
```

## Como editar o conteúdo

Todo o conteúdo fica em `src/data/`, sem precisar mexer nos componentes:

| Arquivo | O que tem |
|---|---|
| `perfil.js` | nome, cargo, resumo, habilidades e contatos |
| `projetos.js` | projetos: cada um tem página própria (`#/projetos/<id>`) com galeria, vídeo (`video`: código do YouTube), detalhes, tecnologias, links e apresentação (`apresentacao`: arquivo em `public/apresentacoes/`). `imagem` (screenshot real em `public/projetos/`) e `destaque: true` controlam a vitrine "Meus projetos" da página inicial (até 3) |
| `experiencias.js` | trajetória profissional (linha do tempo no fim da seção Sobre mim). Logotipos oficiais em `public/experiencia/` |
| `contatos.js` | monta os canais de contato a partir do `perfil.js` |

## Crachá da Home

Na página Início há um crachá pendurado (`src/components/cracha/HangingIDBadge.jsx`). Ele balança com uma física de pêndulo (`src/hooks/usePenduloFisico.js`), inclina seguindo o cursor (`src/hooks/useInclinacao3D.js`) e, ao ser clicado, abre uma apresentação com links.

Para personalizar, edite `src/data/perfil.js`:

- **Foto**: coloque a imagem em `public/` (ex.: `public/foto-daniel.jpg`) e preencha `foto: 'foto-daniel.jpg'`. Enquanto estiver vazio, aparece o monograma DT.
- **Currículo**: coloque o PDF em `public/` e preencha `curriculo: 'curriculo.pdf'`. Enquanto estiver vazio, o botão não aparece.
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

## Autor

**Daniel Tavares** — [GitHub](https://github.com/danieltvrs-dev) · [LinkedIn](https://www.linkedin.com/in/danieltvrs)
