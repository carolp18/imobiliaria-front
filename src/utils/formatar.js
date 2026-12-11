export function moeda(valor) {
  if (valor === null || valor === undefined || valor === '') return ''
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function dataBR(valor) {
  if (!valor) return '—'
  return new Date(valor).toLocaleDateString('pt-BR')
}

export function precosDoImovel(imovel) {
  const lista = []
  if (imovel.precoVenda) lista.push(`Venda: ${moeda(imovel.precoVenda)}`)
  if (imovel.precoAluguel) lista.push(`Aluguel: ${moeda(imovel.precoAluguel)}/mês`)
  return lista
}

export function rotuloStatus(status) {
  if (!status) return ''
  const texto = String(status).replaceAll('_', ' ').toLowerCase()
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

export function classeStatus(status) {
  switch (status) {
    case 'DISPONIVEL':
    case 'ACEITA':
    case 'ASSINADO':
      return 'b-verde'
    case 'PENDENTE':
    case 'RESERVADO':
    case 'EM_ESPERA':
    case 'AGUARDANDO_ASSINATURA':
      return 'b-amarelo'
    case 'RECUSADA':
    case 'CANCELADA':
    case 'CANCELADO':
      return 'b-vermelho'
    default:
      return 'b-cinza'
  }
}