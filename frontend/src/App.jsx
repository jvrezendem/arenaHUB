
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login/Login';
import CriarContaGestor from './pages/CriarContaGestor/CriarContaGestor';
import AreaLogada from './pages/AreaLogada/AreaLogada';
import Inicio from './pages/Inicio/Inicio';
import Creditos from './pages/Creditos/Creditos';
import LiberarCredito from './pages/LiberarCredito/LiberarCredito';
import DarBaixa from './pages/DarBaixa/DarBaixa';
import { carregarQuadras } from './pages/Quadras/carregarQuadras';
import GerenciarQuadras from './pages/GerenciarQuadras/GerenciarQuadras';
import NovaReserva from './pages/NovaReserva/NovaReserva';
import Reservas from './pages/Reservas/Reservas';
import DetalheReserva from './pages/DetalheReserva/DetalheReserva';
import AlterarReserva from './pages/AlterarReserva/AlterarReserva';

const Quadras = lazy(carregarQuadras);

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();

  return isAuthenticated
    ? children
    : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/primeiro-acesso" element={<CriarContaGestor />} />

      <Route
        element={
          <PrivateRoute>
            <AreaLogada />
          </PrivateRoute>
        }
      >
        <Route path="/" element={<Inicio />} />
        <Route path="/creditos/:idAluno?" element={<Creditos />} />
        <Route path="/creditos/:idAluno/liberar" element={<LiberarCredito />} />
        <Route path="/creditos/:idAluno/baixa" element={<DarBaixa />} />
        <Route
          path="/quadras"
          element={
            <Suspense fallback={<main className="quadras quadras__estado">Carregando quadras...</main>}>
              <Quadras />
            </Suspense>
          }
        />
        <Route path="/quadras/gerenciar" element={<GerenciarQuadras />} />
        <Route path="/reservas/nova" element={<NovaReserva />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/reservas/:idReserva" element={<DetalheReserva />} />
        <Route path="/reservas/:idReserva/alterar" element={<AlterarReserva />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
