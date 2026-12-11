export default function FiltrosImoveis({ filtros, bairros, onChange, onLimpar }) {
  const mudar = (campo) => (e) => onChange({ ...filtros, [campo]: e.target.value })

  return (
    <form className="filtros" onSubmit={(e) => e.preventDefault()}>
      <div className="campo">
        <label>Bairro</label>
        <select value={filtros.bairro} onChange={mudar('bairro')}>
          <option value="">Todos</option>
          {bairros.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>
      <div className="campo">
        <label>Finalidade</label>
        <select value={filtros.finalidade} onChange={mudar('finalidade')}>
          <option value="">Todas</option>
          <option value="VENDA">Venda</option>
          <option value="ALUGUEL">Aluguel</option>
        </select>
      </div>
      <div className="campo">
        <label>Preço mínimo</label>
        <input type="number" min="0" value={filtros.precoMin} onChange={mudar('precoMin')} />
      </div>
      <div className="campo">
        <label>Preço máximo</label>
        <input type="number" min="0" value={filtros.precoMax} onChange={mudar('precoMax')} />
      </div>
      <div className="campo">
        <label>Ordenar por</label>
        <select value={filtros.ordem} onChange={mudar('ordem')}>
          <option value="recentes">Mais recentes</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
        </select>
      </div>
      <button type="button" className="btn btn-sec" onClick={onLimpar}>Limpar</button>
    </form>
  )
}