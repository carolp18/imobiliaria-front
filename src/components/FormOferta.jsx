import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { criarOferta } from '../services/ofertasService'
import { mensagemDeErro } from '../services/api'

function tiposPermitidos(imovel) {
  if (imovel.finalidade === 'VENDA') return ['VENDA']
  if (imovel.finalidade === 'ALUGUEL') return ['ALUGUEL']
  return ['VENDA', 'ALUGUEL']
}

function valorSugerido(imovel, tipo) {
  const v = tipo === 'ALUGUEL' ? imovel.precoAluguel : imovel.precoVenda
  return v ? String(v) : ''
}

export default function FormOferta({ imovel }) {
  const { logado, perfil } = useAuth()
  const tipos = tiposPermitidos(imovel)
  const [tipo, setTipo] = useState(tipos[0])
  const [valor, setValor] = useState(valorSugerido(imovel, tipos[0]))
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState(false)
  const [enviando, setEnviando] = useState(false)

  if (perfil === 'ADMIN') return null

  if (!logado) {
    return (
      <p className="aviso">
        <Link to="/login">Entre</Link> para fazer uma oferta ou favoritar este imóvel.
      </p>
    )
  }

  if (imovel.status !== 'DISPONIVEL') {
    return <p className="aviso">Este imóvel não está disponível para ofertas no momento.</p>
  }

  function mudarTipo(novo) {
    setTipo(novo)
    setValor(valorSugerido(imovel, novo))
  }

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    setSucesso(false)
    const numero = Number(valor)
    if (!valor || Number.isNaN(numero) || numero <= 0) {
      setErro('Informe um valor proposto maior que zero.')
      return
    }
    if (mensagem.length > 500) {
      setErro('A mensagem pode ter no máximo 500 caracteres.')
      return
    }
    setEnviando(true)
    try {
      await criarOferta({ imovelId: imovel.id, tipo, valorProposto: numero, mensagem: mensagem.trim() })
      setSucesso(true)
      setMensagem('')
    } catch (err) {
      setErro(mensagemDeErro(err))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar} className="caixa">
      <h3>Fazer uma oferta</h3>
      {tipos.length > 1 && (
        <div className="campo">
          <label>Tipo</label>
          <select value={tipo} onChange={(e) => mudarTipo(e.target.value)}>
            {tipos.map((t) => (
              <option key={t} value={t}>{t === 'VENDA' ? 'Compra' : 'Aluguel'}</option>
            ))}
          </select>
        </div>
      )}
      <div className="campo">
        <label>Valor proposto (R$)</label>
        <input type="number" min="0" step="0.01" value={valor} onChange={(e) => setValor(e.target.value)} />
      </div>
      <div className="campo">
        <label>Mensagem (opcional)</label>
        <textarea value={mensagem} onChange={(e) => setMensagem(e.target.value)} maxLength={500} />
      </div>
      {erro && <p className="erro-msg">{erro}</p>}
      {sucesso && (
        <p className="ok-msg">
          Oferta enviada! Acompanhe em <Link to="/cliente">Minhas ofertas</Link>.
        </p>
      )}
      <button className="btn" type="submit" disabled={enviando}>
        {enviando ? 'Enviando...' : 'Enviar oferta'}
      </button>
    </form>
  )
}