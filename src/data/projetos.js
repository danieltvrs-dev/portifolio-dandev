// Cada projeto vira um card na página "Projetos" e uma página própria
// em #/projetos/<id>. Campos:
// - id: endereço da página (sem espaços nem acentos)
// - descricao: texto curto do card
// - objetivo: o propósito do projeto (uma ou duas frases)
// - funcionalidades: lista do que foi desenvolvido
// - detalhes: texto da página do projeto (parágrafos separados por linha em branco)
// - tecnologias: nomes iguais aos do painel de Habilidades mostram o logo oficial
// - demo / codigo: links da aplicação publicada e do repositório ('' se não houver)
// - video: código do YouTube (o que vem depois de "watch?v=") — aparece só na
//   página de detalhes do projeto (sem vídeo, a área não aparece)
// - apresentacao: arquivo em public/apresentacoes/ — vira um botão de download
//   na página de detalhes do projeto
// - imagem: capa do card (16:10), com screenshot REAL da aplicação. As fotos de cada
//   projeto ficam em public/projetos/<id>/. Sem imagem, o card mostra uma capa neutra.
// - galeria: fotos da página do projeto, na ordem: { arquivo, legenda }
// - destaque: true para aparecer na vitrine da página inicial (até 3)
export const projetos = [
  {
    id: 'curriculo-pdf',
    titulo: 'Gerador de Currículo em PDF',
    descricao:
      'Aplicação fullstack para montar currículos e baixar em PDF compatível com sistemas ATS, com contas de usuário, três modelos visuais e melhoria de textos com IA.',
    objetivo:
      'Facilitar a criação de currículos profissionais compatíveis com os sistemas de triagem automática (ATS) e, como projeto de estudo, praticar o desenvolvimento fullstack entendendo cada decisão técnica.',
    funcionalidades: [
      'Cadastro e login com JWT e refresh token em cookie httpOnly',
      'Currículos salvos por usuário, com criação, edição e exclusão',
      'Editor com dados pessoais, resumo, experiência, formação, habilidades, projetos, idiomas e certificações',
      'Geração de PDF compatível com sistemas ATS',
      'Três modelos visuais: Clássico, Moderno e Compacto',
      'Melhoria de textos com IA (Google Gemini), com comparação antes e depois',
      'Rascunho salvo automaticamente no navegador',
    ],
    detalhes: `Aplicação fullstack em que cada pessoa cria sua conta, monta currículos a partir de um formulário e os baixa em PDF otimizado para sistemas ATS (Applicant Tracking Systems). Os currículos ficam salvos e podem ser gerados em três modelos visuais: Clássico, Moderno e Compacto.

O botão "Melhorar com IA" usa o Google Gemini para sugerir uma nova versão do resumo profissional e das descrições de experiências e projetos, mostrando o antes e o depois para a pessoa decidir se aceita.

No back-end, a API em FastAPI cuida da autenticação com JWT e refresh token em cookie httpOnly, da validação com Pydantic, da persistência com SQLAlchemy e da geração do PDF com ReportLab. O front-end usa React com TypeScript, Tailwind CSS e React Router.

Observação: o servidor roda em plano gratuito e pode levar cerca de um minuto para responder no primeiro acesso.`,
    tecnologias: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Google Gemini'],
    demo: 'https://curriculo-pdf-eight.vercel.app',
    codigo: 'https://github.com/danieltvrs-dev/curriculo-pdf',
    video: '',
    apresentacao: '',
    imagem: 'projetos/curriculo-pdf/capa.webp',
    galeria: [
      { arquivo: 'projetos/curriculo-pdf/01-dados-pessoais.png', legenda: 'Editor: dados pessoais, resumo e botão "Melhorar com IA"' },
      { arquivo: 'projetos/curriculo-pdf/02-experiencia-formacao.png', legenda: 'Editor: experiência, formação acadêmica e habilidades' },
      { arquivo: 'projetos/curriculo-pdf/03-projetos-idiomas.png', legenda: 'Editor: projetos, idiomas, certificações e geração do PDF' },
      { arquivo: 'projetos/curriculo-pdf/04-login.webp', legenda: 'Tela de login' },
    ],
    destaque: true,
  },
  {
    id: 'skytime',
    titulo: 'Skytime',
    descricao:
      'Dashboard de clima para qualquer cidade do mundo, com previsão horária e diária, mapa interativo, hora local e recomendações do dia.',
    objetivo:
      'Reunir em uma única tela, legível do computador ao celular, as informações de clima de qualquer cidade, com uma camada própria de recomendações sobre os dados da Open-Meteo.',
    funcionalidades: [
      'Clima atual com sensação térmica, umidade e vento',
      'Previsão para as próximas 24 horas e para os próximos dias',
      'Mapa interativo e gráfico de chance de chuva',
      'Hora local, hora dourada e hora azul',
      'Sugestões do que levar e contagem para o próximo evento climático',
      'Busca com autocompletar, geolocalização e histórico salvo em PostgreSQL',
      'Links compartilháveis por cidade, tema claro e escuro e troca de unidades',
    ],
    detalhes: `Dashboard de clima pensado para ser lido com facilidade em qualquer tela. Mostra o clima atual, a previsão das próximas 24 horas e dos próximos dias, a chance de chuva, um mapa interativo e a hora local da cidade.

Sobre os dados da Open-Meteo, o projeto acrescenta uma camada própria: resumo do dia em uma frase, sugestões do que levar, contagem regressiva para o próximo evento climático e os horários da hora dourada e da hora azul, calculados a partir do nascer e do pôr do sol.

Tem busca de cidades com autocompletar, geolocalização, histórico de pesquisas salvo em PostgreSQL pela API em FastAPI, links compartilháveis por cidade, tema claro e escuro, troca de unidades e opção de reduzir animações.`,
    tecnologias: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL'],
    demo: 'https://skytimes.netlify.app',
    codigo: 'https://github.com/danieltvrs-dev/skytime',
    video: '',
    apresentacao: '',
    imagem: 'projetos/skytime/capa.webp',
    galeria: [
      { arquivo: 'projetos/skytime/capa.webp', legenda: 'Clima atual, hora local e foto do céu' },
      { arquivo: 'projetos/skytime/02-previsao.webp', legenda: 'Previsão por hora, próximos dias, hora dourada e mapa' },
      { arquivo: 'projetos/skytime/03-celular.webp', legenda: 'Versão para celular' },
    ],
    destaque: true,
  },
  {
    id: 'conversor-moedas',
    titulo: 'Conversor de Moedas',
    descricao:
      'Conversor fullstack em tempo real entre 10 moedas, incluindo Bitcoin, com histórico salvo em banco de dados e gráfico de variação da cotação.',
    objetivo:
      'Estudar o desenvolvimento fullstack construindo um projeto do zero, da arquitetura ao deploy: API própria, banco de dados e front-end.',
    funcionalidades: [
      'Conversão em tempo real entre 10 moedas, incluindo Bitcoin',
      'Cotação atual em destaque, com mini gráfico de tendência',
      'Selo de alta ou baixa da cotação no período',
      'Inversão das moedas com um clique',
      'Histórico de conversões salvo no PostgreSQL',
      'Gráfico de variação de 7, 15 ou 30 dias',
      'Layout responsivo com tema escuro',
    ],
    detalhes: `Projeto de estudo de desenvolvimento fullstack construído do zero, da arquitetura ao deploy: API em FastAPI, banco PostgreSQL e front-end em React.

Converte valores em tempo real entre 10 moedas, como Real, Dólar, Euro, Libra, Iene e Bitcoin, com as cotações da AwesomeAPI. Mostra a cotação atual em destaque, indica a alta ou a baixa no período e traz um gráfico de variação de 7, 15 ou 30 dias.

As conversões podem ser salvas em um histórico persistente no PostgreSQL. O front-end e o back-end estão publicados no Render, com o banco no Neon.

Observação: o servidor roda em plano gratuito e pode levar cerca de um minuto para responder no primeiro acesso.`,
    tecnologias: ['React', 'Vite', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL'],
    demo: 'https://conversormoedas-app.onrender.com',
    codigo: 'https://github.com/danieltvrs-dev/conversormoedas-api',
    video: '',
    apresentacao: '',
    imagem: 'projetos/conversor-moedas/capa.webp',
    galeria: [
      { arquivo: 'projetos/conversor-moedas/capa.webp', legenda: 'Conversão, cotação atual e gráfico de variação' },
      { arquivo: 'projetos/conversor-moedas/02-celular.webp', legenda: 'Versão para celular' },
    ],
    destaque: true,
  },
  {
    id: 'cygnus',
    titulo: 'Cygnus',
    descricao:
      'Simulador de plataforma de streaming feito com HTML, CSS e JavaScript puros, com dados reais de filmes e séries da API do TMDB.',
    objetivo:
      'Reproduzir a experiência visual e de navegação de uma plataforma de streaming usando apenas HTML, CSS e JavaScript, sem frameworks, com dados reais da API do TMDB.',
    funcionalidades: [
      'Login e cadastro com validação',
      'Seleção de perfil com avatares e modo infantil',
      'Destaque com avanço automático',
      'Carrosséis por gênero e Top 10 de filmes e séries',
      'Busca em tempo real com histórico',
      'Catálogo, página de detalhes e minha lista',
      'Tela de abertura animada em CSS',
    ],
    detalhes: `Interface de plataforma de streaming construída do zero com HTML, CSS e JavaScript puros, sem frameworks nem bibliotecas, com dados reais de filmes e séries vindos da API do TMDB.

Inclui telas de login e cadastro com validação, seleção de perfil com avatares, modo infantil, destaque com avanço automático, carrosséis por gênero, Top 10, busca em tempo real, catálogo, detalhes e minha lista.

O nome faz referência ao Cygnus X-1, o primeiro buraco negro confirmado, tema da tela de abertura animada inteiramente em CSS. Projeto com fins educacionais, sem finalidade comercial.`,
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'API REST'],
    demo: 'https://cygnusx1.netlify.app/',
    codigo: 'https://github.com/danieltvrs-dev/cygnus',
    video: '',
    apresentacao: '',
    imagem: 'projetos/cygnus/capa.webp',
    galeria: [
      { arquivo: 'projetos/cygnus/capa.webp', legenda: 'Página inicial com destaque' },
      { arquivo: 'projetos/cygnus/02-catalogo.webp', legenda: 'Catálogo com filtros por gênero' },
      { arquivo: 'projetos/cygnus/03-perfis.webp', legenda: 'Seleção de perfil' },
      { arquivo: 'projetos/cygnus/04-detalhes.webp', legenda: 'Página de detalhes' },
    ],
    destaque: false,
  },
  {
    id: 'ipe-mercado',
    titulo: 'IpêMercado',
    descricao:
      'Simulação de marketplace com catálogo, carrinho, cupons, frete, login e checkout em etapas, feita em HTML, CSS e JavaScript puros.',
    objetivo:
      'Implementar os fluxos completos de um e-commerce, do catálogo ao pedido confirmado, sem framework e sem etapa de build, para consolidar os fundamentos de JavaScript e das APIs do navegador.',
    funcionalidades: [
      'Catálogo com busca, filtros e categorias, com produtos da API DummyJSON',
      'Página de produto, favoritos e carrinho',
      'Cupons de desconto e cálculo de frete',
      'Login que retoma a ação pendente depois de entrar',
      'Checkout em etapas, pedido confirmado e histórico de compras',
      'Dados salvos no navegador com localStorage e sessionStorage',
    ],
    detalhes: `Simulação de um marketplace brasileiro com identidade visual própria, inspirada na cor do ipê-amarelo. São 10 páginas construídas sem framework e sem etapa de build.

O foco foi implementar os fluxos completos de um e-commerce: catálogo com busca e filtros, favoritos, carrinho, cupons, cálculo de frete, autenticação, checkout em etapas, pedido confirmado e histórico de compras. Os produtos vêm da API DummyJSON.

No caminho, pratiquei manipulação do DOM, fetch com async/await, delegação de eventos, eventos customizados entre módulos, localStorage e sessionStorage, IntersectionObserver e CSS moderno com variáveis, Grid e clamp().`,
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'API REST'],
    demo: 'https://ipe-ecommerce.netlify.app/',
    codigo: 'https://github.com/danieltvrs-dev/ipe-e-commerce',
    video: '',
    apresentacao: '',
    imagem: 'projetos/ipe-mercado/capa.webp',
    galeria: [
      { arquivo: 'projetos/ipe-mercado/capa.webp', legenda: 'Página inicial' },
      { arquivo: 'projetos/ipe-mercado/02-catalogo.webp', legenda: 'Catálogo com busca e categorias' },
      { arquivo: 'projetos/ipe-mercado/03-produto.webp', legenda: 'Página do produto' },
      { arquivo: 'projetos/ipe-mercado/04-carrinho.webp', legenda: 'Carrinho' },
    ],
    destaque: false,
  },
  {
    id: 'ntc-bank',
    titulo: 'NTC Bank',
    descricao:
      'Interface de banco digital com login, cadastro em etapas, dashboard, extrato, cartão, pagamento e perfil, em HTML, CSS e JavaScript.',
    objetivo:
      'Construir a interface completa de um banco digital moderno, com navegação entre todas as telas, usando HTML, CSS e JavaScript.',
    funcionalidades: [
      'Login com cartão em glassmorphism animado',
      'Cadastro em três etapas com validação e máscaras',
      'Dashboard com saldo, ações rápidas, gráfico semanal e transações',
      'Extrato com resumo de receitas e despesas',
      'Cartão, cashback e pagamento com teclado numérico',
      'Confirmação de pagamento com tela de sucesso',
      'Tema claro e escuro salvo e opção de ocultar o saldo',
    ],
    detalhes: `Interface completa de um banco digital, com sete telas navegáveis: login, cadastro em três etapas com validação e máscaras, dashboard com saldo e gráfico semanal, extrato com resumo de receitas e despesas, cartão, pagamento e perfil.

Tem tema claro e escuro salvo no navegador, opção de ocultar o saldo, teclado numérico funcional na tela de pagamento e confirmação com tela de sucesso. O visual usa glassmorphism, variáveis CSS e animações.`,
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    demo: 'https://ntcbank.netlify.app',
    codigo: 'https://github.com/danieltvrs-dev/ntcbank',
    video: '',
    apresentacao: '',
    imagem: 'projetos/ntc-bank/capa.webp',
    galeria: [
      { arquivo: 'projetos/ntc-bank/capa.webp', legenda: 'Tela de login' },
      { arquivo: 'projetos/ntc-bank/02-dashboard.webp', legenda: 'Dashboard com saldo, gastos e transações' },
      { arquivo: 'projetos/ntc-bank/03-cartao.webp', legenda: 'Carteira e cartão' },
      { arquivo: 'projetos/ntc-bank/04-pagamento.webp', legenda: 'Envio de dinheiro com teclado numérico' },
    ],
    destaque: false,
  },
  {
    id: 'portfolio',
    titulo: 'Portfólio Pessoal',
    descricao:
      'Site pessoal que reúne meus projetos, vídeos e apresentações, feito em React com rotas, tema claro/escuro, layout responsivo e cuidado com acessibilidade.',
    objetivo:
      'Reunir meus projetos, vídeos e apresentações em um site próprio, desenvolvido para a PAS de Programação WEB Front-End aplicando conceitos de IHC.',
    funcionalidades: [
      'Introdução com pasta 3D que se abre',
      'Crachá interativo com física de pêndulo',
      'Cena em CSS 3D controlada pela rolagem, com Sobre mim e trajetória dentro do notebook',
      'Páginas de projeto com galeria de fotos e vídeo',
      'Navbar em vidro fosco e tema claro e escuro',
      'Layout responsivo, navegação por teclado e respeito à redução de movimento',
    ],
    detalhes: `Portfólio desenvolvido em React para a PAS de Programação WEB Front-End, reunindo meus projetos, vídeos e apresentações.

A experiência começa com uma tela de entrada em que uma pasta 3D se abre, passa por um crachá interativo com física de pêndulo e por uma cena em CSS 3D controlada pela rolagem, em que um notebook se abre e apresenta a seção "Sobre mim" e a minha trajetória.

O site tem tema claro e escuro, layout responsivo e recursos de acessibilidade, como navegação por teclado e respeito à preferência de redução de movimento.`,
    tecnologias: ['React', 'JavaScript', 'CSS3', 'Vite'],
    demo: '',
    codigo: 'https://github.com/danieltvrs-dev/portifolio-dandev',
    video: '', // coloque aqui o vídeo da Ação 3 quando gravar
    apresentacao: '',
    imagem: 'projetos/portfolio/capa.webp',
    galeria: [
      { arquivo: 'projetos/portfolio/capa.webp', legenda: 'Página inicial com crachá interativo' },
      { arquivo: 'projetos/portfolio/02-sobre-mim.webp', legenda: '"Sobre mim" dentro da tela do notebook' },
      { arquivo: 'projetos/portfolio/03-competencias.webp', legenda: 'Competências técnicas por área' },
    ],
    destaque: false,
  },
]

// Projetos da vitrine da página inicial: primeiro os marcados como destaque,
// completando com os demais (na ordem da lista) até o limite.
export function projetosEmDestaque(limite = 3) {
  const destaques = projetos.filter((p) => p.destaque)
  const demais = projetos.filter((p) => !p.destaque)
  return [...destaques, ...demais].slice(0, limite)
}
