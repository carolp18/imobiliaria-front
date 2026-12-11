import api from './api'

export async function criarImovel(dados) {
  const { data } = await api.post('/imoveis', dados)
  return data
}

export async function atualizarImovel(id, dados) {
  const { data } = await api.put(`/imoveis/${id}`, dados)
  return data
}

export const excluirImovel = (id) => api.delete(`/imoveis/${id}`)