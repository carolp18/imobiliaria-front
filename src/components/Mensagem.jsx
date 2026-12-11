export default function Mensagem({ mensagem }) {
  if (!mensagem) return null
  return <p className={mensagem.tipo === 'ok' ? 'ok-msg' : 'erro-msg'}>{mensagem.texto}</p>
}