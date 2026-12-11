import { useEffect, useState } from 'react'
import { listarImoveis } from '../../services/imoveisService'
import { listarOfertas } from '../../services/ofertasService'
import { listarContratos } from '../../services/contratosService'
import { mensagemDeErro } from '../../services/api'
import { rotuloStatus } from '../../utils/formatar'
import Grafico from '../../components/Grafico'

function contar(lista, extrair) {
  const mapa = {}
  lista.forEach((item) => {
    const chave = extrair(item) || 'Sem informação'
    mapa[chave] = (mapa[chave] || 0) + 1
  })
  return Object.entries(mapa).map(([rotulo, valor]) => ({ rotulo, valor }))
}

export default function Dashboard() {
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true
    Promise.all([listarImoveis(), listarOfertas(), listarContratos()])
      .then(([imoveis, ofertas, contratos]) => ativo && setDados({ imoveis, ofertas, contratos }))
      .catch((e) => ativo && setErro(mensagemDeErro(e)))
    return () => {
      ativo = false
    }
  }, [])

  if (erro) return <p className="erro-msg">{erro}</p>
  if (!dados) return <p className="aviso">Carregando painel...</p>

  const { imoveis, ofertas, contratos } = dados
  const disponiveis = imoveis.filter((i) => i.status === 'DISPONIVEL').length
  const pendentes = ofertas.filter((o) => o.status === 'PENDENTE').length
  const aguardando = contratos.filter((c) => c.status === 'AGUARDANDO_ASSINATURA').length
  const assinados = contratos.filter((c) => c.status === 'ASSINADO').length

  return (
    <>
      <div className="resumo">
        <div className="indicador"><span>Imóveis disponíveis</span><strong>{disponiveis}</strong></div>
        <div className="indicador"><span>Ofertas pendentes</span><strong>{pendentes}</strong></div>
        <div className="indicador"><span>Contratos aguardando assinatura</span><strong>{aguardando}</strong></div>
        <div className="indicador"><span>Contratos assinados</span><strong>{assinados}</strong></div>
      </div>
      <div className="graficos">
        <Grafico titulo="Imóveis por bairro" dados={contar(imoveis, (i) => i.bairro?.nome)} />
        <Grafico titulo="Imóveis por situação" dados={contar(imoveis, (i) => rotuloStatus(i.status))} />
        <Grafico titulo="Imóveis por finalidade" dados={contar(imoveis, (i) => rotuloStatus(i.finalidade))} />
        <Grafico titulo="Ofertas por situação" dados={contar(ofertas, (o) => rotuloStatus(o.status))} />
        <Grafico titulo="Contratos por situação" dados={contar(contratos, (c) => rotuloStatus(c.status))} />
      </div>
    </>
  )
}