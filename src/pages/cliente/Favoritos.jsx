import { Link } from 'react-router-dom'
import { desfavoritar, listarFavoritos } from '../../services/favoritosService'
import { useAcao, useLista } from '../../utils/useLista'
import ImovelCard from '../../components/ImovelCard'
import Mensagem from '../../components/Mensagem'

export default function Favoritos() {
  const { dados, carregando, erro, recarregar } = useLista(listarFavoritos)
  const { mensagem, ocupado, executar } = useAcao(recarregar)

  if (carregando) return <p className="aviso">Carregando favoritos...</p>
  if (erro) return <p className="erro-msg">{erro}</p>

  return (
    <>
      <Mensagem mensagem={mensagem} />
      {dados.length === 0 ? (
        <p className="vazio">
          Nenhum favorito ainda. <Link to="/">Ver imóveis</Link>
        </p>
      ) : (
        <div className="grade">
          {dados.map((imovel) => (
            <div key={imovel.id} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <ImovelCard imovel={imovel} />
              <button
                className="btn btn-sec btn-pequeno"
                disabled={ocupado}
                onClick={() => executar(() => desfavoritar(imovel.id), 'Removido dos favoritos.')}
              >
                Remover dos favoritos
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  )
}