import { useState } from 'react'
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { login } from '../services/authService'
import { mensagemDeErro } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { perfilDoToken } from '../utils/jwt'

export default function Login() {
  const { logado, perfil, entrar } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  if (logado) return <Navigate to={perfil === 'ADMIN' ? '/admin' : '/cliente'} replace />

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    if (!email.trim() || !senha) {
      setErro('Informe e-mail e senha.')
      return
    }
    setCarregando(true)
    try {
      const token = await login(email.trim(), senha)
      entrar(token)
      const destino = perfilDoToken(token) === 'ADMIN' ? '/admin' : '/cliente'
      navigate(location.state?.from ?? destino, { replace: true })
    } catch (err) {
      setErro(err.response?.status === 401 ? 'E-mail ou senha incorretos.' : mensagemDeErro(err))
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="pagina pagina-estreita">
      <form className="caixa" onSubmit={enviar}>
        <h1>Entrar</h1>
        {params.get('expirou') && <p className="aviso">Sua sessão expirou. Entre novamente.</p>}
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <input id="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        {erro && <p className="erro-msg">{erro}</p>}
        <button className="btn" type="submit" disabled={carregando}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}