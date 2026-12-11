import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Menu() {
  const { logado, perfil, sair } = useAuth()
  const navigate = useNavigate()

  function aoSair() {
    sair()
    navigate('/login')
  }

  return (
    <header className="topo">
      <div className="topo-conteudo">
        <Link to="/" className="logo">Imobiliária</Link>
        <nav className="menu">
          <NavLink to="/" end>Imóveis</NavLink>
          {logado && perfil === 'CLIENTE' && <NavLink to="/cliente">Minha área</NavLink>}
          {logado && perfil === 'ADMIN' && <NavLink to="/admin">Painel</NavLink>}
          {!logado && <NavLink to="/login">Entrar</NavLink>}
          {logado && <button onClick={aoSair}>Sair</button>}
        </nav>
      </div>
    </header>
  )
}