import api from './api'

export async function login(email, senha) {
  const { data } = await api.post('/public/login', { email, senha })
  return data.token
}