import { useEffect, useState } from 'react'
import { listarFotos, urlDaFoto } from '../services/fotosService'

export default function GaleriaFotos({ imovelId }) {
  const [fotos, setFotos] = useState([])
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    let ativo = true
    listarFotos(imovelId)
      .then((lista) => {
        if (!ativo) return
        setFotos(lista)
        const capa = lista.findIndex((f) => f.capa)
        setAtual(capa >= 0 ? capa : 0)
      })
      .catch(() => {})
    return () => {
      ativo = false
    }
  }, [imovelId])

  if (fotos.length === 0) return null

  return (
    <div>
      <img className="galeria-principal" src={urlDaFoto(imovelId, fotos[atual])} alt="Foto do imóvel" />
      {fotos.length > 1 && (
        <div className="miniaturas">
          {fotos.map((f, i) => (
            <img
              key={f.id}
              src={urlDaFoto(imovelId, f)}
              alt={`Foto ${i + 1}`}
              className={i === atual ? 'ativa' : ''}
              onClick={() => setAtual(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}