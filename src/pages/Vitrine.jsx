import { useEffect, useMemo, useRef, useState } from 'react'
import { listarImoveis } from '../services/imoveisService'
import { fotoDeCapa, listarFotos, urlDaFoto } from '../services/fotosService'
import { mensagemDeErro } from '../services/api'
import { FILTROS_INICIAIS, filtrarEOrdenar, opcoesDistintas, paginar } from '../utils/filtrarImoveis'
import ImovelCard from '../components/ImovelCard'
import FiltrosImoveis from '../components/FiltrosImoveis'
import Paginacao from '../components/Paginacao'

const POR_PAGINA = 9

export default function Vitrine() {
  const [imoveis, setImoveis] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  const [pagina, setPagina] = useState(1)
  const [capas, setCapas] = useState({})
  const capasBuscadas = useRef(new Set())

  useEffect(() => {
    let ativo = true
    listarImoveis()
      .then((lista) => ativo && setImoveis(lista))
      .catch((e) => ativo && setErro(mensagemDeErro(e)))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [])

  const bairros = useMemo(() => opcoesDistintas(imoveis, (i) => i.bairro?.nome), [imoveis])
  const filtrados = useMemo(() => filtrarEOrdenar(imoveis, filtros), [imoveis, filtros])
  const { itens, totalPaginas, pagina: paginaAtual } = paginar(filtrados, pagina, POR_PAGINA)

  // busca a foto de capa só dos imóveis da página atual
  const idsDaPagina = itens.map((i) => i.id).join(',')
  useEffect(() => {
    itens.forEach(async (imovel) => {
      if (capasBuscadas.current.has(imovel.id)) return
      capasBuscadas.current.add(imovel.id)
      try {
        const capa = fotoDeCapa(await listarFotos(imovel.id))
        if (capa) setCapas((atual) => ({ ...atual, [imovel.id]: urlDaFoto(imovel.id, capa) }))
      } catch {
        // sem foto: o card mostra "Sem foto"
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsDaPagina])

  function mudarFiltros(novos) {
    setFiltros(novos)
    setPagina(1)
  }

  return (
    <div className="pagina">
      <h1>Imóveis disponíveis</h1>
      <FiltrosImoveis
        filtros={filtros}
        bairros={bairros}
        onChange={mudarFiltros}
        onLimpar={() => mudarFiltros(FILTROS_INICIAIS)}
      />

      {carregando && <p className="aviso">Carregando imóveis...</p>}
      {erro && <p className="erro-msg">{erro}</p>}
      {!carregando && !erro && filtrados.length === 0 && (
        <p className="vazio">Nenhum imóvel encontrado.</p>
      )}

      <div className="grade">
        {itens.map((imovel) => (
          <ImovelCard key={imovel.id} imovel={imovel} foto={capas[imovel.id]} />
        ))}
      </div>

      <Paginacao pagina={paginaAtual} totalPaginas={totalPaginas} onChange={setPagina} />
    </div>
  )
}