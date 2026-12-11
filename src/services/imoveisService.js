import api from './api'

function extrairLista(data) {
  if (Array.isArray(data)) return data
  return data?.content ?? data?.data ?? []
}

export async function listarImoveis() {
  const { data } = await api.get('/imoveis')
  return extrairLista(data)
}

export async function buscarImovel(id) {
  const { data } = await api.get(`/imoveis/${id}`)
  return data
}