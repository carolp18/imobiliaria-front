import { useCallback, useState } from 'react'
import { aceitarOferta, listarOfertas, recusarOferta } from '../../services/ofertasService'
import { prepararContrato } from '../../services/contratosService'
import { useAcao, useLista } from '../../utils/useLista'
import { classeStatus, dataBR, moeda, rotuloStatus } from '../../utils/formatar'
import Mensagem from '../../components/Mensagem'

const STATUS = ['PENDENTE', 'ACEITA', 'EM_ESPERA', 'RECUSADA', 'CANCELADA']

function PrepararContrato({ oferta, ocupado, executar }) {
  const [aberto, setAberto] = useState(false)
  const [arquivo, setArquivo] = useState(null)
  const [erro, setErro] = useState('')

  function enviar() {
    setErro('')
    if (!arquivo) return setErro('Escolha um arquivo PDF.')
    if (arquivo.type !== 'application/pdf') return setErro('O arquivo precisa ser um PDF.')
    if (arquivo.size > 10 * 1024 * 1024) return setErro('O PDF pode ter no máximo 10 MB.')
    executar(() => prepararContrato(oferta.id, arquivo), 'Contrato preparado. Agora aprove em Contratos.')
    setAberto(false)
  }

  if (!aberto) {
    return (
      <button className="btn btn-pequeno" onClick={() => setAberto(true)}>Preparar contrato</button>
    )
  }
  return (
    <div className="campo">
      <input type="file" accept="application/pdf" onChange={(e) => setArquivo(e.target.files[0])} />
      {erro && <span className="erro-msg">{erro}</span>}
      <div className="acoes">
        <button className="btn btn-pequeno" disabled={ocupado} onClick={enviar}>Enviar PDF</button>
        <button className="btn btn-sec btn-pequeno" onClick={() => setAberto(false)}>Fechar</button>
      </div>
    </div>
  )
}

export default function GestaoOfertas() {
  const [status, setStatus] = useState('')
  const buscar = useCallback(() => listarOfertas(status), [status])
  const { dados, carregando, erro, recarregar } = useLista(buscar)
  const { mensagem, ocupado, executar } = useAcao(recarregar)

  function recusar(oferta) {
    if (!window.confirm('Recusar esta oferta?')) return
    executar(() => recusarOferta(oferta.id), 'Oferta recusada.')
  }

  return (
    <>
      <div className="campo" style={{ maxWidth: 240, marginBottom: 12 }}>
        <label>Filtrar por situação</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Todas</option>
          {STATUS.map((s) => (
            <option key={s} value={s}>{rotuloStatus(s)}</option>
          ))}
        </select>
      </div>

      <Mensagem mensagem={mensagem} />
      {carregando && <p className="aviso">Carregando ofertas...</p>}
      {erro && <p className="erro-msg">{erro}</p>}
      {!carregando && !erro && dados.length === 0 && <p className="vazio">Nenhuma oferta encontrada.</p>}

      {dados.length > 0 && (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Cliente</th><th>Imóvel</th><th>Tipo</th><th>Valor</th><th>Mensagem</th>
                <th>Situação</th><th>Data</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((o) => (
                <tr key={o.id}>
                  <td>{o.usuario?.nome}<br /><small className="suave">{o.usuario?.email}</small></td>
                  <td>{o.imovel?.titulo}</td>
                  <td>{o.tipo}</td>
                  <td>{moeda(o.valorProposto)}</td>
                  <td>{o.mensagem || '—'}</td>
                  <td><span className={`badge ${classeStatus(o.status)}`}>{rotuloStatus(o.status)}</span></td>
                  <td>{dataBR(o.dataCriacao)}</td>
                  <td>
                    <div className="acoes">
                      {o.status === 'PENDENTE' && (
                        <button
                          className="btn btn-ok btn-pequeno"
                          disabled={ocupado}
                          onClick={() => executar(() => aceitarOferta(o.id), 'Oferta aceita. Imóvel reservado.')}
                        >
                          Aceitar
                        </button>
                      )}
                      {(o.status === 'PENDENTE' || o.status === 'EM_ESPERA') && (
                        <button className="btn btn-perigo btn-pequeno" disabled={ocupado} onClick={() => recusar(o)}>
                          Recusar
                        </button>
                      )}
                      {o.status === 'ACEITA' && (
                        <PrepararContrato oferta={o} ocupado={ocupado} executar={executar} />
                      )}
                    </div>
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