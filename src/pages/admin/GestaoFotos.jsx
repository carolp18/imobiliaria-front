import { useCallback, useState } from 'react'
import { listarImoveis } from '../../services/imoveisService'
import { definirCapa, enviarFoto, excluirFoto, listarFotos, urlDaFoto } from '../../services/fotosService'
import { useAcao, useLista } from '../../utils/useLista'
import Mensagem from '../../components/Mensagem'

export default function GestaoFotos() {
  const imoveis = useLista(listarImoveis)
  const [imovelId, setImovelId] = useState('')
  const [arquivo, setArquivo] = useState(null)
  const [chaveInput, setChaveInput] = useState(0)
  const [erroLocal, setErroLocal] = useState('')

  const buscarFotos = useCallback(
    () => (imovelId ? listarFotos(imovelId) : Promise.resolve([])),
    [imovelId]
  )
  const fotos = useLista(buscarFotos)
  const { mensagem, ocupado, executar } = useAcao(fotos.recarregar)

  function enviar() {
    setErroLocal('')
    if (!imovelId) return setErroLocal('Escolha o imóvel.')
    if (!arquivo) return setErroLocal('Escolha uma imagem.')
    if (!arquivo.type.startsWith('image/')) return setErroLocal('O arquivo precisa ser uma imagem.')
    if (arquivo.size > 10 * 1024 * 1024) return setErroLocal('A imagem pode ter no máximo 10 MB.')
    executar(async () => {
      await enviarFoto(imovelId, arquivo)
      setArquivo(null)
      setChaveInput((c) => c + 1)
    }, 'Foto enviada.')
  }

  function excluir(foto) {
    if (!window.confirm('Excluir esta foto?')) return
    executar(() => excluirFoto(foto.id), 'Foto excluída.')
  }

  return (
    <>
      <div className="caixa" style={{ marginBottom: 16 }}>
        <div className="campo" style={{ maxWidth: 420 }}>
          <label>Imóvel</label>
          <select value={imovelId} onChange={(e) => setImovelId(e.target.value)}>
            <option value="">Selecione um imóvel</option>
            {imoveis.dados.map((i) => (
              <option key={i.id} value={i.id}>{i.titulo}</option>
            ))}
          </select>
        </div>

        {imovelId && (
          <div className="campo" style={{ maxWidth: 420 }}>
            <label>Nova foto</label>
            <input
              key={chaveInput}
              type="file"
              accept="image/*"
              onChange={(e) => setArquivo(e.target.files[0] ?? null)}
            />
            <div className="acoes">
              <button className="btn btn-pequeno" disabled={ocupado} onClick={enviar}>
                {ocupado ? 'Enviando...' : 'Enviar foto'}
              </button>
            </div>
          </div>
        )}
        {erroLocal && <p className="erro-msg">{erroLocal}</p>}
      </div>

      <Mensagem mensagem={mensagem} />
      {imoveis.erro && <p className="erro-msg">{imoveis.erro}</p>}
      {imovelId && fotos.erro && <p className="erro-msg">{fotos.erro}</p>}
      {imovelId && !fotos.carregando && !fotos.erro && fotos.dados.length === 0 && (
        <p className="vazio">Este imóvel ainda não tem fotos.</p>
      )}

      <div className="fotos-grade">
        {fotos.dados.map((f) => (
          <div className="foto-item" key={f.id}>
            <img src={urlDaFoto(imovelId, f)} alt="Foto do imóvel" />
            {f.capa ? (
              <span className="badge b-verde">Capa</span>
            ) : (
              <button
                className="btn btn-sec btn-pequeno"
                disabled={ocupado}
                onClick={() => executar(() => definirCapa(f.id), 'Capa definida.')}
              >
                Definir como capa
              </button>
            )}
            <button className="btn btn-perigo btn-pequeno" disabled={ocupado} onClick={() => excluir(f)}>
              Excluir
            </button>
          </div>
        ))}
      </div>
    </>
  )
}