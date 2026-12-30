import { Navigate, Outlet } from 'react-router-dom'
import { useAuth, type UserRole } from '../context/AuthContext'

interface PrivateRouteProps {
  allowedRoles?: UserRole[]
}

export function PrivateRoute({ allowedRoles }: PrivateRouteProps) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return (
      <main className="access-denied">
        <span className="eyebrow">ERRO 403</span>
        <h1>Acesso negado</h1>
        <p>Seu perfil não tem permissão para acessar esta página.</p>
        <a className="button button-primary" href="/dashboard">
          Voltar ao painel
        </a>
      </main>
    )
  }

  return <Outlet />
}
