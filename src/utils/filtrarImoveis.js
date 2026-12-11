export const FILTROS_INICIAIS = {
  bairro: '',
  finalidade: '',
  precoMin: '',
  precoMax: '',
  ordem: 'recentes',
}

export function precoReferencia(imovel, finalidade) {
  if (finalidade === 'VENDA') return imovel.precoVenda ?? null
  if (finalidade === 'ALUGUEL') return imovel.precoAluguel ?? null
  return imovel.precoVenda ?? imovel.precoAluguel ?? null
}

function temFinalidade(imovel, finalidade) {
  if (imovel.finalidade === finalidade) return true
  if (finalidade === 'VENDA' && imovel.precoVenda) return true
  if (finalidade === 'ALUGUEL' && imovel.precoAluguel) return true
  return false
}

export function filtrarEOrdenar(lista, f) {
  const min = f.precoMin === '' ? null : Number(f.precoMin)
  const max = f.precoMax === '' ? null : Number(f.precoMax)

  const resultado = lista.filter((i) => {
    if (f.bairro && i.bairro?.nome !== f.bairro) return false
    if (f.finalidade && !temFinalidade(i, f.finalidade)) return false
    const preco = precoReferencia(i, f.finalidade)
    if (min !== null && (preco === null || preco < min)) return false
    if (max !== null && (preco === null || preco > max)) return false
    return true
  })

  const BIG = 1e15
  if (f.ordem === 'menor') {
    resultado.sort(
      (a, b) =>
        (precoReferencia(a, f.finalidade) ?? BIG) - (precoReferencia(b, f.finalidade) ?? BIG)
    )
  } else if (f.ordem === 'maior') {
    resultado.sort(
      (a, b) =>
        (precoReferencia(b, f.finalidade) ?? -1) - (precoReferencia(a, f.finalidade) ?? -1)
    )
  } else {
    resultado.sort((a, b) => (b.id ?? 0) - (a.id ?? 0))
  }
  return resultado
}

export function opcoesDistintas(lista, extrair) {
  return [...new Set(lista.map(extrair).filter(Boolean))].sort((a, b) => a.localeCompare(b))
}

export function paginar(lista, pagina, porPagina) {
  const totalPaginas = Math.max(1, Math.ceil(lista.length / porPagina))
  const atual = Math.min(Math.max(1, pagina), totalPaginas)
  const inicio = (atual - 1) * porPagina
  return { itens: lista.slice(inicio, inicio + porPagina), totalPaginas, pagina: atual }
}