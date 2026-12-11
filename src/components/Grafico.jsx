export default function Grafico({ titulo, dados }) {
  const max = Math.max(1, ...dados.map((d) => d.valor))
  return (
    <div className="grafico">
      <h3>{titulo}</h3>
      {dados.length === 0 && <p className="vazio">Sem dados.</p>}
      {dados.map((d) => (
        <div className="barra-linha" key={d.rotulo}>
          <span>{d.rotulo}</span>
          <div className="barra-trilho">
            <div className="barra" style={{ width: `${(d.valor / max) * 100}%` }} />
          </div>
          <b>{d.valor}</b>
        </div>
      ))}
    </div>
  )
}