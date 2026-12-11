import { NavLink, Outlet } from 'react-router-dom'

export default function AreaCliente() {
  return (
    <div className="pagina">
      <h1>Minha área</h1>
      <nav className="abas">
        <NavLink to="/cliente" end>Minhas ofertas</NavLink>
        <NavLink to="/cliente/favoritos">Favoritos</NavLink>
        <NavLink to="/cliente/contratos">Meus contratos</NavLink>
      </nav>
      <Outlet />
    </div>
  )
}