import { Link } from 'react-router-dom'
import { cancelarOferta, minhasOfertas } from '../../services/ofertasService'
import { useAcao, useLista } from '../../utils/useLista'
import { classeStatus, dataBR, moeda, rotuloStatus } from '../../utils/formatar'
import Mensagem from '../../components/Mensagem'

export default function MinhasOfertas() {
  const { dados, carregando, erro, recarregar } = useLista(minhasOfertas)
  const { mensagem, ocupado, executar } = useAcao(recarregar)

  function cancelar(oferta) {
    if (!window.confirm('Cancelar esta oferta?')) return
    executar(() => cancelarOferta(oferta.id), 'Oferta cancelada.')
  }

  if (carregando) return <p className="aviso">Carregando ofertas...</p>
  if (erro) return <p className="erro-msg">{erro}</p>

  return (
    <>
      <Mensagem mensagem={mensagem} />
      {dados.length === 0 ? (
        <p className="vazio">
          Você ainda não fez ofertas. <Link to="/">Ver imóveis</Link>
        </p>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Imóvel</th><th>Tipo</th><th>Valor</th><th>Situação</th><th>Data</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((o) => (
                <tr key={o.id}>
                  <td><Link to={`/imoveis/${o.imovel?.id}`}>{o.imovel?.titulo}</Link></td>
                  <td>{o.tipo}</td>
                  <td>{moeda(o.valorProposto)}</td>
                  <td><span className={`badge ${classeStatus(o.status)}`}>{rotuloStatus(o.status)}</span></td>
                  <td>{dataBR(o.dataCriacao)}</td>
                  <td>
                    {(o.status === 'PENDENTE' || o.status === 'EM_ESPERA') && (
                      <button className="btn btn-perigo btn-pequeno" disabled={ocupado} onClick={() => cancelar(o)}>
                        Cancelar
                      </button>
                    )}
                    {o.status === 'ACEITA' && <Link to="/cliente/contratos">Ver contratos</Link>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}