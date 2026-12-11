import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { desfavoritar, favoritar, listarFavoritos } from '../services/favoritosService'
import { mensagemDeErro } from '../services/api'

export default function BotaoFavorito({ imovelId }) {
  const { logado, perfil } = useAuth()
  const [favorito, setFavorito] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (!logado || perfil !== 'CLIENTE') return
    let ativo = true
    listarFavoritos()
      .then((lista) => ativo && setFavorito(lista.some((i) => i.id === imovelId)))
      .catch(() => {})
    return () => {
      ativo = false
    }
  }, [logado, perfil, imovelId])

  if (!logado || perfil !== 'CLIENTE') return null

  async function alternar() {
    setErro('')
    try {
      if (favorito) await desfavoritar(imovelId)
      else await favoritar(imovelId)
      setFavorito(!favorito)
    } catch (e) {
      setErro(mensagemDeErro(e))
    }
  }

  return (
    <div>
      <button className="btn btn-sec" onClick={alternar}>
        {favorito ? '♥ Remover dos favoritos' : '♡ Adicionar aos favoritos'}
      </button>
      {erro && <p className="erro-msg">{erro}</p>}
    </div>
  )
}