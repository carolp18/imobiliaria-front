import api from './api'
import { comoLista } from '../utils/lista'

export async function listarFavoritos() {
  const { data } = await api.get('/favoritos')
  return comoLista(data).map((f) => f.imovel ?? f)
}

export const favoritar = (imovelId) => api.post(`/favoritos/${imovelId}`)
export const desfavoritar = (imovelId) => api.delete(`/favoritos/${imovelId}`)