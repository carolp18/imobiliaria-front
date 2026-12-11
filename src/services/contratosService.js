import api from './api'
import { comoLista } from '../utils/lista'

export async function listarContratos() {
  const { data } = await api.get('/contratos')
  return comoLista(data)
}

export async function meusContratos() {
  const { data } = await api.get('/contratos/meus')
  return comoLista(data)
}

export async function prepararContrato(ofertaId, arquivo) {
  const form = new FormData()
  form.append('arquivo', arquivo)
  const { data } = await api.post(`/contratos/oferta/${ofertaId}`, form)
  return data
}

export const aprovarContrato = (id) => api.patch(`/contratos/${id}/aprovar`)
export const cancelarContrato = (id) => api.patch(`/contratos/${id}/cancelar`)
export const assinarContrato = (id) => api.patch(`/contratos/${id}/assinar`)

export async function baixarPdf(id, nome = 'contrato.pdf') {
  const { data } = await api.get(`/contratos/${id}/pdf`, { responseType: 'blob' })
  const url = URL.createObjectURL(new Blob([data], { type: 'application/pdf' }))
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}