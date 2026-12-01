import { memo } from 'react'

// Pseudoaleatório determinístico: as partículas ficam iguais a cada render.
function aleatorio(i, semente) {
  const v = Math.sin(i * 12.9898 + semente * 78.233) * 43758.5453
  return v - Math.floor(v)
}

const PARTICULAS = Array.from({ length: 18 }, (_, i) => ({
  x: aleatorio(i, 1) * 100,
  y: 10 + aleatorio(i, 2) * 85,
  tamanho: 1 + aleatorio(i, 3) * 1.8,
  duracao: 14 + aleatorio(i, 4) * 14,
  atraso: -aleatorio(i, 5) * 28,
  acento: i % 5 === 0,
}))

// Partículas que sobem devagar. Só CSS (transform/opacity), sem canvas.
function Particulas() {
  return (
    <div className="intro__particulas" aria-hidden="true">
      {PARTICULAS.map((p, i) => (
        <span
          key={i}
          className={`intro__particula${p.acento ? ' intro__particula--acento' : ''}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.tamanho}px`,
            height: `${p.tamanho}px`,
            animationDuration: `${p.duracao}s`,
            animationDelay: `${p.atraso}s`,
          }}
        />
      ))}
    </div>
  )
}

export default memo(Particulas)
