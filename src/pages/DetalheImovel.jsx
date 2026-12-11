import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buscarImovel } from '../services/imoveisService'
import { mensagemDeErro } from '../services/api'
import { classeStatus, precosDoImovel, rotuloStatus } from '../utils/formatar'
import { EMAIL_CONTATO } from '../config'
import FormOferta from '../components/FormOferta'
import BotaoFavorito from '../components/BotaoFavorito'
import GaleriaFotos from '../components/GaleriaFotos'

export default function DetalheImovel() {
  const { id } = useParams()
  const [imovel, setImovel] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')
    setImovel(null)
    buscarImovel(id)
      .then((dados) => ativo && setImovel(dados))
      .catch((e) => {
        if (!ativo) return
        setErro(e.response?.status === 404 ? 'Imóvel não encontrado.' : mensagemDeErro(e))
      })
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [id])

  if (carregando) return <div className="pagina"><p className="aviso">Carregando...</p></div>
  if (erro) {
    return (
      <div className="pagina">
        <p className="erro-msg">{erro}</p>
        <Link to="/" className="btn btn-sec">Voltar à vitrine</Link>
      </div>
    )
  }

  const endereco = [imovel.endereco, imovel.numero, imovel.complemento].filter(Boolean).join(', ')
  const assunto = encodeURIComponent(`Interesse no imóvel: ${imovel.titulo ?? imovel.id}`)

  return (
    <div className="pagina">
      <Link to="/">← Voltar</Link>
      <div className="detalhe">
        <div>
          <GaleriaFotos imovelId={imovel.id} />
          <div className="card-topo">
            <span className="badge b-azul">{imovel.finalidade}</span>
            <span className={`badge ${classeStatus(imovel.status)}`}>{rotuloStatus(imovel.status)}</span>
          </div>
          <h1>{imovel.titulo}</h1>
          <p className="suave">
            {imovel.tipoImovel?.nome} · {imovel.bairro?.nome} · {imovel.bairro?.cidade}/{imovel.bairro?.estado}
          </p>
          <p>{imovel.descricao}</p>
          <ul className="lista-dados">
            <li><b>Dormitórios:</b> {imovel.dormitorios ?? 0}</li>
            <li><b>Banheiros:</b> {imovel.banheiros ?? 0}</li>
            <li><b>Garagem:</b> {imovel.garagem ?? 0}</li>
            <li><b>Área total:</b> {imovel.areaTotal ?? '-'} m²</li>
            <li><b>Área construída:</b> {imovel.areaConstruida ?? '-'} m²</li>
            <li><b>Endereço:</b> {endereco || '-'} {imovel.cep ? `· CEP ${imovel.cep}` : ''}</li>
            {imovel.caracteristicas && <li><b>Características:</b> {imovel.caracteristicas}</li>}
          </ul>
        </div>

        <aside className="caixa">
          <div className="precos">
            {precosDoImovel(imovel).map((p) => (
              <strong key={p}>{p}</strong>
            ))}
          </div>
             <BotaoFavorito imovelId={imovel.id} />
             <FormOferta imovel={imovel} />
          <a className="btn btn-sec" href={`mailto:${EMAIL_CONTATO}?subject=${assunto}`}>
            Falar com a imobiliária
          </a>
        </aside>
      </div>
    </div>
  )
}