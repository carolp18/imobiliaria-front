import { Link } from 'react-router-dom'
import { classeStatus, precosDoImovel, rotuloStatus } from '../utils/formatar'

export default function ImovelCard({ imovel, foto }) {
  return (
    <article className="card">
      {foto ? (
        <img className="card-foto" src={foto} alt={imovel.titulo} loading="lazy" />
      ) : (
        <div className="card-foto card-sem-foto">Sem foto</div>
      )}
      <div className="card-topo">
        <span className="badge b-azul">{imovel.finalidade}</span>
        {imovel.status && imovel.status !== 'DISPONIVEL' && (
          <span className={`badge ${classeStatus(imovel.status)}`}>{rotuloStatus(imovel.status)}</span>
        )}
      </div>
      <h3>{imovel.titulo || imovel.tipoImovel?.nome}</h3>
      <p className="suave">
        {imovel.tipoImovel?.nome} · {imovel.bairro?.nome} · {imovel.bairro?.cidade}
      </p>
      <p className="suave">
        {imovel.dormitorios ?? 0} dorm. · {imovel.banheiros ?? 0} banh. · {imovel.garagem ?? 0} vaga(s)
      </p>
      <div className="precos">
        {precosDoImovel(imovel).map((p) => (
          <strong key={p}>{p}</strong>
        ))}
      </div>
      <Link to={`/imoveis/${imovel.id}`} className="btn btn-pequeno">Ver detalhes</Link>
    </article>
  )
}