// Trajetória profissional (linha do tempo da seção "Sobre mim").
// Na tela, a primeira fica à esquerda, a segunda à direita, e assim por diante.
// - inicio / fim: 'AAAA-MM'; fim: null quando é a atual
// - logos: da organização (empregador). Coloque o arquivo OFICIAL em
//   public/experiencia/ e informe o caminho em "arquivo" (SVG ou PNG transparente).
//   Sem arquivo, a placa mostra o nome da instituição em texto.
// - parceiros: instituições parceiras (aparecem como "Parceria institucional",
//   sem dar a entender que são o empregador)
export const experiencias = [
  {
    id: 'sala-do-empreendedor',
    cargo: 'Agente de Desenvolvimento',
    organizacao: 'Sala do Empreendedor',
    vinculo: 'Prefeitura de Nossa Senhora de Lourdes/SE',
    local: 'Nossa Senhora de Lourdes, SE',
    inicio: '2025-09',
    fim: null,
    descricao:
      'Atuação na Sala do Empreendedor, prestando atendimento e orientação a empreendedores, apoiando processos relacionados à formalização e regularização de negócios, participando de ações de desenvolvimento econômico local e iniciativas em parceria com o Sebrae.',
    logos: [
      { nome: 'Sala do Empreendedor', arquivo: '' },
      {
        nome: 'Prefeitura de Nossa Senhora de Lourdes',
        // Brasão municipal — Wikimedia Commons (File:Brasao_nslourdes.svg),
        // domínio público no Brasil (obra de governo municipal)
        arquivo: 'experiencia/brasao-nossa-senhora-de-lourdes.svg',
      },
    ],
    parceiros: [{ nome: 'Sebrae', arquivo: '' }],
  },
]
