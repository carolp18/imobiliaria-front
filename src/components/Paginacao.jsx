export default function Paginacao({ pagina, totalPaginas, onChange }) {
  if (totalPaginas <= 1) return null
  return (
    <div className="paginacao">
      <button className="btn btn-sec btn-pequeno" disabled={pagina <= 1} onClick={() => onChange(pagina - 1)}>
        Anterior
      </button>
      <span>Página {pagina} de {totalPaginas}</span>
      <button
        className="btn btn-sec btn-pequeno"
        disabled={pagina >= totalPaginas}
        onClick={() => onChange(pagina + 1)}
      >
        Próxima
      </button>
    </div>
  )
}