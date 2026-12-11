import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RotaProtegida({ perfil, children }) {
  const { logado, perfil: meuPerfil } = useAuth()
  const location = useLocation()

  if (!logado) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (perfil && meuPerfil !== perfil) {
    return <Navigate to={meuPerfil === 'ADMIN' ? '/admin' : '/cliente'} replace />
  }
  return children
}