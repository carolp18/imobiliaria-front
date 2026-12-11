import { assinarContrato, baixarPdf, meusContratos } from '../../services/contratosService'
import { useAcao, useLista } from '../../utils/useLista'
import { classeStatus, dataBR, moeda, rotuloStatus } from '../../utils/formatar'
import Mensagem from '../../components/Mensagem'

export default function MeusContratos() {
  const { dados, carregando, erro, recarregar } = useLista(meusContratos)
  const { mensagem, ocupado, executar } = useAcao(recarregar)

  function assinar(contrato) {
    if (!window.confirm('Confirmar a assinatura deste contrato?')) return
    executar(() => assinarContrato(contrato.id), 'Contrato assinado com sucesso!')
  }

  if (carregando) return <p className="aviso">Carregando contratos...</p>
  if (erro) return <p className="erro-msg">{erro}</p>

  return (
    <>
      <Mensagem mensagem={mensagem} />
      {dados.length === 0 ? (
        <p className="vazio">Nenhum contrato disponível para você ainda.</p>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Imóvel</th><th>Tipo</th><th>Valor</th><th>Situação</th><th>Assinado em</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((c) => (
                <tr key={c.id}>
                  <td>{c.oferta?.imovel?.titulo}</td>
                  <td>{c.oferta?.tipo}</td>
                  <td>{moeda(c.oferta?.valorProposto)}</td>
                  <td><span className={`badge ${classeStatus(c.status)}`}>{rotuloStatus(c.status)}</span></td>
                  <td>{dataBR(c.dataAssinatura)}</td>
                  <td>
                    <div className="acoes">
                      <button
                        className="btn btn-sec btn-pequeno"
                        onClick={() => executar(() => baixarPdf(c.id, c.pdfNome || 'contrato.pdf'), 'PDF baixado.')}
                      >
                        Baixar PDF
                      </button>
                      {c.status === 'AGUARDANDO_ASSINATURA' && (
                        <button className="btn btn-ok btn-pequeno" disabled={ocupado} onClick={() => assinar(c)}>
                          Assinar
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