import { aprovarContrato, baixarPdf, cancelarContrato, listarContratos } from '../../services/contratosService'
import { useAcao, useLista } from '../../utils/useLista'
import { classeStatus, dataBR, moeda, rotuloStatus } from '../../utils/formatar'
import Mensagem from '../../components/Mensagem'

export default function GestaoContratos() {
  const { dados, carregando, erro, recarregar } = useLista(listarContratos)
  const { mensagem, ocupado, executar } = useAcao(recarregar)

  function cancelar(contrato) {
    if (!window.confirm('Cancelar este contrato? O imóvel volta a ficar disponível.')) return
    executar(() => cancelarContrato(contrato.id), 'Contrato cancelado.')
  }

  if (carregando) return <p className="aviso">Carregando contratos...</p>
  if (erro) return <p className="erro-msg">{erro}</p>

  return (
    <>
      <Mensagem mensagem={mensagem} />
      {dados.length === 0 ? (
        <p className="vazio">Nenhum contrato ainda. Aceite uma oferta e prepare o contrato em Ofertas.</p>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Cliente</th><th>Imóvel</th><th>Valor</th><th>Situação</th>
                <th>Aprovação</th><th>Assinatura</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((c) => (
                <tr key={c.id}>
                  <td>{c.oferta?.usuario?.nome}</td>
                  <td>{c.oferta?.imovel?.titulo}</td>
                  <td>{moeda(c.oferta?.valorProposto)}</td>
                  <td><span className={`badge ${classeStatus(c.status)}`}>{rotuloStatus(c.status)}</span></td>
                  <td>{c.dataAprovacao ? dataBR(c.dataAprovacao) : 'Aguardando aprovação'}</td>
                  <td>{dataBR(c.dataAssinatura)}</td>
                  <td>
                    <div className="acoes">
                      <button
                        className="btn btn-sec btn-pequeno"
                        onClick={() => executar(() => baixarPdf(c.id, c.pdfNome || 'contrato.pdf'), 'PDF baixado.')}
                      >
                        Baixar PDF
                      </button>
                      {c.status === 'AGUARDANDO_ASSINATURA' && !c.dataAprovacao && (
                        <button
                          className="btn btn-ok btn-pequeno"
                          disabled={ocupado}
                          onClick={() => executar(() => aprovarContrato(c.id), 'Contrato aprovado. O cliente já pode assinar.')}
                        >
                          Aprovar
                        </button>
                      )}
                      {c.status === 'AGUARDANDO_ASSINATURA' && (
                        <button className="btn btn-perigo btn-pequeno" disabled={ocupado} onClick={() => cancelar(c)}>
                          Cancelar
                        </button>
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