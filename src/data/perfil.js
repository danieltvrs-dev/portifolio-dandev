// Edite este arquivo com as suas informações pessoais.
export const perfil = {
  nome: 'Daniel Tavares',
  apelido: 'dandev',
  profissao: 'Desenvolvedor de Software',
  area: 'Tecnologia e Desenvolvimento',
  cargo: 'Desenvolvedor Front-End em formação',
  resumo:
    'Estudante de Análise e Desenvolvimento de Sistemas, apaixonado por criar interfaces web acessíveis, rápidas e fáceis de usar. Aqui você encontra meus projetos, vídeos e apresentações.',
  habilidades: ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Figma'],

  // Crachá da Home:
  // - foto: coloque sua foto em public/ (ex.: public/foto-daniel.jpg) e escreva 'foto-daniel.jpg'.
  //   Enquanto estiver vazio, o crachá mostra o monograma DT.
  // - curriculo: coloque o PDF em public/ (ex.: public/curriculo.pdf) e escreva 'curriculo.pdf'.
  foto: 'profile.png',
  // Enquadramento da foto (só o corte, a imagem não é alterada):
  // zoom > 1 aproxima; foco é o ponto da foto que fica no centro do recorte (x y).
  fotoEnquadramento: { zoom: 1.28, foco: '56% 22%' },
  curriculo: '',
  github: 'https://github.com/danieltvrs-dev',
  linkedin: 'https://www.linkedin.com/',

  contatos: [
    { rotulo: 'GitHub', url: 'https://github.com/danieltvrs-dev' },
    { rotulo: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { rotulo: 'E-mail', url: 'mailto:seu-email@exemplo.com' },
  ],
}
