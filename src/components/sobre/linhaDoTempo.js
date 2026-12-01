// Linha do tempo da cena "Sobre mim": converte o progresso da rolagem (0 a 1)
// em transformações do notebook e na visibilidade de cada etapa.
// Lógica pura (sem React), fácil de ajustar: mude os trechos em MARCOS.

// A digitação tem o trecho mais longo: cada linha pede um bom tanto de rolagem.
export const MARCOS = {
  entrada: [0, 0.2], // notebook vem de longe girando
  abertura: [0.17, 0.34], // tampa abre
  luz: [0.26, 0.37], // tela acende
  zoom: [0.34, 0.46], // câmera se aproxima da tela
  telaCheia: [0.43, 0.48], // passa para a tela nítida em 2D
  digitacao: [0.48, 0.8], // código digitado conforme a rolagem
  terminal: [0.81, 0.84], // saída "Hello, World!"
  sobre: [0.87, 0.93], // a tela abre a página "Sobre mim"
}

// Ponto da rolagem em que a página "Sobre mim" já está aberta e parada
// (o link "Sobre mim" do menu leva para cá)
export const PONTO_SOBRE = 0.96

const limitar = (v) => Math.min(1, Math.max(0, v))
const trecho = (p, [a, b]) => limitar((p - a) / (b - a))
const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const mix = (a, b, t) => a + (b - a) * t

/**
 * medidas: W e H da tela do notebook (px, sem transformação), D (profundidade
 * da base) e vw/vh do palco.
 */
export function quadroDaCena(p, { W, H, D, vw, vh }) {
  const e = suave(trecho(p, MARCOS.entrada))
  const a = suave(trecho(p, MARCOS.abertura))
  const z = suave(trecho(p, MARCOS.zoom))

  // Escala em que a tela ocupa quase todo o palco
  const escalaFinal = Math.min((vw * 0.96) / W, (vh * 0.88) / H)

  // Câmera: de cima e de lado, longe -> de frente, perto
  let rx = mix(58, 14, e)
  rx = mix(rx, 6, a)
  rx = mix(rx, 0, z)
  const ry = mix(-40, 0, e)
  const rz = mix(-14, 0, e)

  let tz = mix(-1500, -220, e)
  tz = mix(tz, -60, a)
  tz = mix(tz, (escalaFinal * D) / 2, z) // plano da tela em z = 0

  let ty = mix(H * 0.1, H * 0.25, e)
  ty = mix(ty, H * 0.42, a)
  ty = mix(ty, (escalaFinal * H) / 2, z) // centro da tela no centro do palco

  const s = mix(1, escalaFinal, z)

  // Tampa: -90° fechada sobre a base, +14° aberta (levemente reclinada),
  // 0° (reta) quando a câmera entra na tela
  let angulo = mix(-90, 14, a)
  angulo = mix(angulo, 0, z)

  return {
    notebook: `translate3d(0, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, ${s.toFixed(4)})`,
    tampa: `rotateX(${angulo.toFixed(3)}deg)`,
    aparecer: trecho(p, [0, 0.06]),
    // Para a iluminação acompanhar o movimento
    abertura: a, // 0 fechado -> 1 aberto
    aproximacao: z, // 0 longe -> 1 câmera dentro da tela
    giro: ry, // -40° (de lado) -> 0° (de frente)
    luz: trecho(p, MARCOS.luz),
    telaCheia: trecho(p, MARCOS.telaCheia),
    fimTelaCheia: MARCOS.telaCheia[1],
    digitado: trecho(p, MARCOS.digitacao),
    terminal: trecho(p, MARCOS.terminal),
    sobre: suave(trecho(p, MARCOS.sobre)),
    telaLargura: W * escalaFinal,
    telaAltura: H * escalaFinal,
  }
}
