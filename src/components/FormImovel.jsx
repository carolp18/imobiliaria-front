import { useState } from 'react'

const STATUS = ['DISPONIVEL', 'RESERVADO', 'ALUGADO', 'VENDIDO']

function valoresIniciais(imovel) {
  const i = imovel ?? {}
  return {
    titulo: i.titulo ?? '',
    descricao: i.descricao ?? '',
    finalidade: i.finalidade ?? 'VENDA',
    status: i.status ?? 'DISPONIVEL',
    precoVenda: i.precoVenda ?? '',
    precoAluguel: i.precoAluguel ?? '',
    dormitorios: i.dormitorios ?? 0,
    banheiros: i.banheiros ?? 0,
    garagem: i.garagem ?? 0,
    areaTotal: i.areaTotal ?? '',
    areaConstruida: i.areaConstruida ?? '',
    endereco: i.endereco ?? '',
    numero: i.numero ?? '',
    complemento: i.complemento ?? '',
    cep: i.cep ?? '',
    caracteristicas: i.caracteristicas ?? '',
    destaque: Boolean(i.destaque),
    tipoImovelId: i.tipoImovel?.id ?? '',
    bairroId: i.bairro?.id ?? '',
  }
}

const numeroOuNulo = (v) => (v === '' || v === null ? null : Number(v))

export default function FormImovel({ imovel, bairros, tipos, onSalvar, onCancelar, salvando, erroServidor }) {
  const [f, setF] = useState(() => valoresIniciais(imovel))
  const [erro, setErro] = useState('')
  const [arquivos, setArquivos] = useState([])
  const salvarComFotos = (payload) => onSalvar(payload, arquivos)

  const mudar = (campo) => (e) => setF({ ...f, [campo]: e.target.value })

  function enviar(e) {
    e.preventDefault()
    setErro('')

    if (!f.titulo.trim()) return setErro('Informe o título.')
    if (!f.bairroId) return setErro('Escolha o bairro.')
    if (!f.tipoImovelId) return setErro('Escolha o tipo do imóvel.')
    if (f.finalidade === 'VENDA' && !(Number(f.precoVenda) > 0)) return setErro('Informe o preço de venda.')
    if (f.finalidade === 'ALUGUEL' && !(Number(f.precoAluguel) > 0)) return setErro('Informe o preço do aluguel.')

    const numericos = ['dormitorios', 'banheiros', 'garagem', 'areaTotal', 'areaConstruida']
    if (numericos.some((c) => f[c] !== '' && Number(f[c]) < 0)) {
      return setErro('Quartos, banheiros, vagas e áreas não podem ser negativos.')
    }
        if (arquivos.some((a) => !a.type.startsWith('image/'))) {
      return setErro('As fotos precisam ser imagens (JPG, PNG...).')
    }
    if (arquivos.some((a) => a.size > 10 * 1024 * 1024)) {
      return setErro('Cada foto pode ter no máximo 10 MB.')
    }
    salvarComFotos({
      ...(imovel ?? {}),
      titulo: f.titulo.trim(),
      descricao: f.descricao,
      finalidade: f.finalidade,
      status: f.status,
      precoVenda: f.finalidade === 'ALUGUEL' ? null : numeroOuNulo(f.precoVenda),
      precoAluguel: f.finalidade === 'VENDA' ? null : numeroOuNulo(f.precoAluguel),
      dormitorios: numeroOuNulo(f.dormitorios),
      banheiros: numeroOuNulo(f.banheiros),
      garagem: numeroOuNulo(f.garagem),
      areaTotal: numeroOuNulo(f.areaTotal),
      areaConstruida: numeroOuNulo(f.areaConstruida),
      endereco: f.endereco,
      numero: f.numero,
      complemento: f.complemento,
      cep: f.cep,
      caracteristicas: f.caracteristicas,
      destaque: f.destaque,
      tipoImovel: { id: Number(f.tipoImovelId) },
      bairro: { id: Number(f.bairroId) },
    })
  }

  return (
    <form className="caixa" onSubmit={enviar}>
      <h3>{imovel?.id ? 'Editar imóvel' : 'Novo imóvel'}</h3>

      <div className="form-grid">
        <div className="campo largo">
          <label>Título *</label>
          <input value={f.titulo} onChange={mudar('titulo')} />
        </div>
        <div className="campo largo">
          <label>Descrição</label>
          <textarea value={f.descricao} onChange={mudar('descricao')} />
        </div>

        <div className="campo">
          <label>Bairro *</label>
          <select value={f.bairroId} onChange={mudar('bairroId')}>
            <option value="">Selecione</option>
            {bairros.map((b) => (
              <option key={b.id} value={b.id}>{b.nome}</option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label>Tipo *</label>
          <select value={f.tipoImovelId} onChange={mudar('tipoImovelId')}>
            <option value="">Selecione</option>
            {tipos.map((t) => (
              <option key={t.id} value={t.id}>{t.nome}</option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label>Finalidade *</label>
          <select value={f.finalidade} onChange={mudar('finalidade')}>
            <option value="VENDA">Venda</option>
            <option value="ALUGUEL">Aluguel</option>
          </select>
        </div>
        <div className="campo">
          <label>Situação</label>
          <select value={f.status} onChange={mudar('status')}>
            {STATUS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {f.finalidade === 'VENDA' && (
          <div className="campo">
            <label>Preço de venda (R$) *</label>
            <input type="number" min="0" step="0.01" value={f.precoVenda} onChange={mudar('precoVenda')} />
          </div>
        )}
        {f.finalidade === 'ALUGUEL' && (
          <div className="campo">
            <label>Aluguel mensal (R$) *</label>
            <input type="number" min="0" step="0.01" value={f.precoAluguel} onChange={mudar('precoAluguel')} />
          </div>
        )}

        <div className="campo">
          <label>Dormitórios</label>
          <input type="number" min="0" value={f.dormitorios} onChange={mudar('dormitorios')} />
        </div>
        <div className="campo">
          <label>Banheiros</label>
          <input type="number" min="0" value={f.banheiros} onChange={mudar('banheiros')} />
        </div>
        <div className="campo">
          <label>Vagas de garagem</label>
          <input type="number" min="0" value={f.garagem} onChange={mudar('garagem')} />
        </div>
        <div className="campo">
          <label>Área total (m²)</label>
          <input type="number" min="0" value={f.areaTotal} onChange={mudar('areaTotal')} />
        </div>
        <div className="campo">
          <label>Área construída (m²)</label>
          <input type="number" min="0" value={f.areaConstruida} onChange={mudar('areaConstruida')} />
        </div>

        <div className="campo largo">
          <label>Endereço</label>
          <input value={f.endereco} onChange={mudar('endereco')} />
        </div>
        <div className="campo">
          <label>Número</label>
          <input value={f.numero} onChange={mudar('numero')} />
        </div>
        <div className="campo">
          <label>Complemento</label>
          <input value={f.complemento} onChange={mudar('complemento')} />
        </div>
        <div className="campo">
          <label>CEP</label>
          <input value={f.cep} onChange={mudar('cep')} />
        </div>
        <div className="campo largo">
          <label>Características</label>
          <input value={f.caracteristicas} onChange={mudar('caracteristicas')} />
        </div>
        <label className="largo">
          <input
            type="checkbox"
            checked={f.destaque}
            onChange={(e) => setF({ ...f, destaque: e.target.checked })}
          />{' '}
          Imóvel em destaque
        </label>
      </div>

     <div className="campo">
        <label>{imovel?.id ? 'Adicionar fotos' : 'Fotos do imóvel'} (opcional)</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setArquivos([...e.target.files])}
        />
        {arquivos.length > 0 && (
          <small className="suave">
            {arquivos.length} foto(s) selecionada(s).{!imovel?.id && ' A primeira será a capa.'}
          </small>
        )}
      </div>
      {(erro || erroServidor) && <p className="erro-msg">{erro || erroServidor}</p>}

      <div className="acoes">
        <button className="btn" type="submit" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Salvar'}
        </button>
        <button className="btn btn-sec" type="button" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}