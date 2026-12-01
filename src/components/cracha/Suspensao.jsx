// Peças da suspensão do crachá, em cadeia:
// cordão (gira no topo da tela) -> ponteira metálica -> argola (ponto de articulação)
// -> presilha giratória -> garra -> alça transparente que entra na fenda do porta-crachá.

// Cordão em V: duas fitas que convergem na ponteira, mais a argola.
// Fica dentro de .cracha, então gira junto com o pêndulo (--angulo).
export function Cordao() {
  return (
    <div className="cracha__cordao" aria-hidden="true">
      <span className="cracha__fita cracha__fita--tras" />
      <span className="cracha__fita cracha__fita--frente" />
      <span className="cracha__ponteira" />
      <span className="cracha__argola" />
    </div>
  )
}

// Presilha: o olhal fica exatamente no centro da argola, que é o ponto em que
// a dobradiça (--flexao) gira. Assim a presilha nunca se solta do cordão.
export function Presilha() {
  return (
    <span className="cracha__presilha" aria-hidden="true">
      <span className="cracha__girador" />
      <span className="cracha__garra">
        <span className="cracha__rebite" />
      </span>
      <span className="cracha__alca" />
    </span>
  )
}
