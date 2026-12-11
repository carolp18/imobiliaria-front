import api from './api'
import { comoLista } from '../utils/lista'

export async function criarOferta(dados) {
  const { data } = await api.post('/ofertas', dados)
  return data
}

export async function minhasOfertas() {
  const { data } = await api.get('/ofertas/minhas')
  return comoLista(data)
}

export const cancelarOferta = (id) => api.patch(`/ofertas/${id}/cancelar`)

export async function listarOfertas(status) {
  const { data } = await api.get('/ofertas', { params: status ? { status } : {} })
  return comoLista(data)
}

export const aceitarOferta = (id) => api.patch(`/ofertas/${id}/aceitar`)
export const recusarOferta = (id) => api.patch(`/ofertas/${id}/recusar`)