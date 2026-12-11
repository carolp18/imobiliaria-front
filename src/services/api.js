import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

export const tokenStorage = {
  get: () => localStorage.getItem('token'),
  set: (t) => localStorage.setItem('token', t),
  clear: () => localStorage.removeItem('token'),
}

const api = axios.create({ baseURL: API_URL })

api.interceptors.request.use((config) => {
  const token = tokenStorage.get()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (resposta) => resposta,
  (error) => {
    if (error.response?.status === 401 && tokenStorage.get()) {
      tokenStorage.clear()
      window.location.assign('/login?expirou=1')
    }
    return Promise.reject(error)
  }
)

export function mensagemDeErro(error) {
  if (!error.response) return 'Não foi possível conectar ao servidor.'
  const { status, data } = error.response
  if (status === 401) return 'Sessão inválida. Faça login novamente.'
  if (status === 403) return 'Você não tem permissão para esta ação.'
  if (status === 404) return data?.message || 'Registro não encontrado.'
  if (status === 400 || status === 409) return data?.message || 'Não foi possível concluir a operação.'
  if (status >= 500) return 'Erro no servidor. Tente novamente em instantes.'
  return 'Ocorreu um erro inesperado.'
}

export default api