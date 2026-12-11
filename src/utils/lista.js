export function comoLista(data) {
  if (Array.isArray(data)) return data
  return data?.content ?? data?.data ?? []
}