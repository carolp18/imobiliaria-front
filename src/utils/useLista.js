import { useCallback, useEffect, useState } from 'react'
import { mensagemDeErro } from '../services/api'

export function useLista(buscar) {
  const [dados, setDados] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const recarregar = useCallback(async () => {
    setErro('')
    try {
      setDados(await buscar())
    } catch (e) {
      setErro(mensagemDeErro(e))
    } finally {
      setCarregando(false)
    }
  }, [buscar])

  useEffect(() => {
    recarregar()
  }, [recarregar])

  return { dados, carregando, erro, recarregar }
}

export function useAcao(recarregar) {
  const [mensagem, setMensagem] = useState(null)
  const [ocupado, setOcupado] = useState(false)

  async function executar(funcao, textoOk) {
    setMensagem(null)
    setOcupado(true)
    try {
      await funcao()
      setMensagem({ tipo: 'ok', texto: textoOk })
      await recarregar()
    } catch (e) {
      setMensagem({ tipo: 'erro', texto: mensagemDeErro(e) })
    } finally {
      setOcupado(false)
    }
  }

  return { mensagem, ocupado, executar }
}