import { useMemo, useState } from 'react'
import { listarImoveis } from '../../services/imoveisService'
import { atualizarImovel, criarImovel, excluirImovel } from '../../services/imoveisAdminService'
import { mensagemDeErro } from '../../services/api'
import { useAcao, useLista } from '../../utils/useLista'
import { classeStatus, precosDoImovel, rotuloStatus } from '../../utils/formatar'
import FormImovel from '../../components/FormImovel'
import Mensagem from '../../components/Mensagem'
import { definirCapa, enviarFoto } from '../../services/fotosService'

function distintos(imoveis, extrair) {
  const mapa = new Map()
  imoveis.forEach((i) => {
    const item = extrair(i)
    if (item?.id != null) mapa.set(item.id, item)
  })
  return [...mapa.values()].sort((a, b) => String(a.nome).localeCompare(String(b.nome)))
}

export default function GestaoImoveis() {
  const { dados, carregando, erro, recarregar } = useLista(listarImoveis)
  const { mensagem, ocupado, executar } = useAcao(recarregar)
  const [editando, setEditando] = useState(null) // null = fechado, {} = novo, objeto = edição
  const [salvando, setSalvando] = useState(false)
  const [erroForm, setErroForm] = useState('')
  const [aviso, setAviso] = useState(null)
  const [busca, setBusca] = useState('')

  const bairros = useMemo(() => distintos(dados, (i) => i.bairro), [dados])
  const tipos = useMemo(() => distintos(dados, (i) => i.tipoImovel), [dados])

  const filtrados = dados.filter((i) =>
    `${i.titulo} ${i.bairro?.nome ?? ''}`.toLowerCase().includes(busca.trim().toLowerCase())
  )

    async function salvar(payload, arquivos = []) {
    setSalvando(true)
    setErroForm('')
    try {
      const edicao = Boolean(payload.id)
      const resposta = edicao ? await atualizarImovel(payload.id, payload) : await criarImovel(payload)
      const imovelId = payload.id ?? resposta?.id
      let resultado = { tipo: 'ok', texto: edicao ? 'Imóvel atualizado.' : 'Imóvel cadastrado.' }

      if (arquivos.length > 0) {
        if (!imovelId) {
          resultado = {
            tipo: 'erro',
            texto: 'Imóvel salvo, mas não consegui enviar as fotos. Use Painel → Fotos.',
          }
        } else {
          try {
            for (let i = 0; i < arquivos.length; i++) {
              const foto = await enviarFoto(imovelId, arquivos[i])
              if (!edicao && i === 0 && foto?.id) await definirCapa(foto.id)
            }
            resultado.texto += ` ${arquivos.length} foto(s) enviada(s).`
          } catch (e) {
            resultado = {
              tipo: 'erro',
              texto: `Imóvel salvo, mas houve erro ao enviar as fotos: ${mensagemDeErro(e)} Envie em Painel → Fotos.`,
            }
          }
        }
      }

      setEditando(null)
      setAviso(resultado)
      await recarregar()
    } catch (e) {
      setErroForm(mensagemDeErro(e))
    } finally {
      setSalvando(false)
    }
  }

  function excluir(imovel) {
    if (!window.confirm(`Excluir o imóvel "${imovel.titulo}"? Esta ação não pode ser desfeita.`)) return
    setAviso(null)
    executar(() => excluirImovel(imovel.id), 'Imóvel excluído.')
  }

  if (editando) {
    return (
      <FormImovel
        imovel={editando.id ? editando : null}
        bairros={bairros}
        tipos={tipos}
        onSalvar={salvar}
        onCancelar={() => {
          setEditando(null)
          setErroForm('')
        }}
        salvando={salvando}
        erroServidor={erroForm}
      />
    )
  }

  return (
    <>
      <div className="acoes" style={{ marginBottom: 12, alignItems: 'end' }}>
        <button
          className="btn"
          onClick={() => {
            setAviso(null)
            setEditando({})
          }}
        >
          + Novo imóvel
        </button>
        <div className="campo" style={{ minWidth: 240 }}>
          <input placeholder="Buscar por título ou bairro" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </div>
      </div>

      <Mensagem mensagem={aviso} />
      <Mensagem mensagem={mensagem} />
      {carregando && <p className="aviso">Carregando imóveis...</p>}
      {erro && <p className="erro-msg">{erro}</p>}
      {!carregando && !erro && filtrados.length === 0 && <p className="vazio">Nenhum imóvel encontrado.</p>}

      {filtrados.length > 0 && (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Título</th><th>Bairro</th><th>Tipo</th><th>Finalidade</th><th>Preço</th><th>Situação</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((i) => (
                <tr key={i.id}>
                  <td>{i.titulo}</td>
                  <td>{i.bairro?.nome}</td>
                  <td>{i.tipoImovel?.nome}</td>
                  <td>{i.finalidade}</td>
                  <td>{precosDoImovel(i).join(' · ')}</td>
                  <td><span className={`badge ${classeStatus(i.status)}`}>{rotuloStatus(i.status)}</span></td>
                  <td>
                    <div className="acoes">
                      <button
                        className="btn btn-sec btn-pequeno"
                        onClick={() => {
                          setAviso(null)
                          setEditando(i)
                        }}
                      >
                        Editar
                      </button>
                      <button className="btn btn-perigo btn-pequeno" disabled={ocupado} onClick={() => excluir(i)}>
                        Excluir
                      </button>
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