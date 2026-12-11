import { NavLink, Outlet } from 'react-router-dom'

export default function PainelAdmin() {
  return (
    <div className="pagina">
      <h1>Painel do administrador</h1>
      <nav className="abas">

        <NavLink to="/admin" end>Resumo</NavLink>
        <NavLink to="/admin/ofertas">Ofertas</NavLink>
        <NavLink to="/admin/imoveis">Imóveis</NavLink>
        <NavLink to="/admin/fotos">Fotos</NavLink>
        <NavLink to="/admin/contratos">Contratos</NavLink>
      </nav>
      <Outlet />
    </div>
  )
}