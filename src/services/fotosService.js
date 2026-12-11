import api, { API_URL } from './api'
import { comoLista } from '../utils/lista'

export async function listarFotos(imovelId) {
  const { data } = await api.get(`/fotos/imovel/${imovelId}`)
  return [...comoLista(data)].sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0))
}

export function fotoDeCapa(fotos) {
  return fotos.find((f) => f.capa) ?? fotos[0] ?? null
}

function nomeNoDisco(foto) {
  const bruto = foto.caminho || foto.nomeArquivo || ''
  return bruto.split(/[\\/]/).pop()
}

export function urlDaFoto(imovelId, foto) {
  return `${API_URL}/uploads/${imovelId}/${encodeURIComponent(nomeNoDisco(foto))}`
}

export async function enviarFoto(imovelId, arquivo) {
  const form = new FormData()
  form.append('arquivo', arquivo)
  form.append('imovelId', imovelId)
  const { data } = await api.post('/fotos', form)
  return data
}

export const definirCapa = (id) => api.patch(`/fotos/${id}/capa`)
export const excluirFoto = (id) => api.delete(`/fotos/${id}`)