
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login/Login';
import CriarContaGestor from './pages/CriarContaGestor/CriarContaGestor';
import Creditos from './pages/Creditos/Creditos';
import LiberarCredito from './pages/LiberarCredito/LiberarCredito';
import DarBaixa from './pages/DarBaixa/DarBaixa';
import Quadras from './pages/Quadras/Quadras';
import NovaReserva from './pages/NovaReserva/NovaReserva';
import Reservas from './pages/Reservas/Reservas';
import DetalheReserva from './pages/DetalheReserva/DetalheReserva';
import AlterarReserva from './pages/AlterarReserva/AlterarReserva';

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
        path="/"
        element={
          <PrivateRoute>
            <main className="inicio">
              <h1>Bem-vindo ao ArenaHUB!</h1>
              <Link to="/quadras" className="inicio__atalho">Quadras</Link>
              <Link to="/reservas" className="inicio__atalho">Reservas</Link>
              <Link to="/creditos" className="inicio__atalho">Créditos</Link>
            </main>
          </PrivateRoute>
        }
      />

      <Route
        path="/creditos/:idAluno?"
        element={
          <PrivateRoute>
            <Creditos />
          </PrivateRoute>
        }
      />

      <Route
        path="/creditos/:idAluno/liberar"
        element={
          <PrivateRoute>
            <LiberarCredito />
          </PrivateRoute>
        }
      />

      <Route
        path="/creditos/:idAluno/baixa"
        element={
          <PrivateRoute>
            <DarBaixa />
          </PrivateRoute>
        }
      />

      <Route
        path="/quadras"
        element={
          <PrivateRoute>
            <Quadras />
          </PrivateRoute>
        }
      />

      <Route
        path="/reservas/nova"
        element={
          <PrivateRoute>
            <NovaReserva />
          </PrivateRoute>
        }
      />

      <Route
        path="/reservas"
        element={
          <PrivateRoute>
            <Reservas />
          </PrivateRoute>
        }
      />

      <Route
        path="/reservas/:idReserva"
        element={
          <PrivateRoute>
            <DetalheReserva />
          </PrivateRoute>
        }
      />

      <Route
        path="/reservas/:idReserva/alterar"
        element={
          <PrivateRoute>
            <AlterarReserva />
          </PrivateRoute>
        }
      />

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
