import { Route, Routes } from 'react-router-dom'
import Menu from './components/Menu'
import RotaProtegida from './components/RotaProtegida'
import Vitrine from './pages/Vitrine'
import DetalheImovel from './pages/DetalheImovel'
import Login from './pages/Login'
import AreaCliente from './pages/AreaCliente'
import MinhasOfertas from './pages/cliente/MinhasOfertas'
import Favoritos from './pages/cliente/Favoritos'
import MeusContratos from './pages/cliente/MeusContratos'
import PainelAdmin from './pages/PainelAdmin'
import Dashboard from './pages/admin/Dashboard'
import GestaoOfertas from './pages/admin/GestaoOfertas'
import GestaoContratos from './pages/admin/GestaoContratos'
import GestaoImoveis from './pages/admin/GestaoImoveis'
import GestaoFotos from './pages/admin/GestaoFotos'

export default function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<Vitrine />} />
        <Route path="/imoveis/:id" element={<DetalheImovel />} />
        <Route path="/login" element={<Login />} />

        <Route path="/cliente" element={<RotaProtegida perfil="CLIENTE"><AreaCliente /></RotaProtegida>}>
          <Route index element={<MinhasOfertas />} />
          <Route path="favoritos" element={<Favoritos />} />
          <Route path="contratos" element={<MeusContratos />} />
        </Route>

        <Route path="/admin" element={<RotaProtegida perfil="ADMIN"><PainelAdmin /></RotaProtegida>}>
          <Route path="fotos" element={<GestaoFotos />} />
          <Route index element={<Dashboard />} />
          <Route path="ofertas" element={<GestaoOfertas />} />
          <Route path="imoveis" element={<GestaoImoveis />} />
          <Route path="contratos" element={<GestaoContratos />} />
        </Route>

        <Route path="*" element={<div className="pagina"><p className="vazio">Página não encontrada.</p></div>} />
      </Routes>
    </>
  )
}