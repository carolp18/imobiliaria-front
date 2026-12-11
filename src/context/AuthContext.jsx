import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { tokenStorage } from '../services/api'
import { decodificarToken, perfilDoToken, tokenExpirado } from '../utils/jwt'

const AuthContext = createContext(null)

const DESLOGADO = { logado: false, email: null, perfil: null }

function lerSessao() {
  const token = tokenStorage.get()
  if (!token || tokenExpirado(token)) {
    tokenStorage.clear()
    return DESLOGADO
  }
  return {
    logado: true,
    email: decodificarToken(token)?.sub ?? null,
    perfil: perfilDoToken(token),
  }
}

export function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(lerSessao)

  const sair = useCallback(() => {
    tokenStorage.clear()
    setSessao(DESLOGADO)
  }, [])

  const entrar = useCallback((token) => {
    tokenStorage.set(token)
    setSessao(lerSessao())
  }, [])

  useEffect(() => {
    const token = tokenStorage.get()
    if (!token) return
    const exp = decodificarToken(token)?.exp
    if (!exp) return
    const ms = exp * 1000 - Date.now()
    if (ms <= 0) {
      sair()
      return
    }
    const timer = setTimeout(sair, Math.min(ms, 2147483647))
    return () => clearTimeout(timer)
  }, [sessao.logado, sair])

  return <AuthContext.Provider value={{ ...sessao, entrar, sair }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}