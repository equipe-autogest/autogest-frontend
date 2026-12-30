import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login({ email, password, rememberMe })
      navigate('/dashboard', { replace: true })
    } catch {
      setError('Não foi possível entrar. Verifique suas credenciais e tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-layout">
      <section className="login-showcase" aria-label="Conheça o AutoGest">
        <div className="showcase-content">
          <Link to="/login" className="brand brand-light" aria-label="AutoGest início">
            <span className="brand-mark"><WrenchIcon /></span>
            <span className="brand-copy">
              <strong>AutoGest</strong>
              <small>GESTÃO AUTOMOTIVA</small>
            </span>
          </Link>
          <div className="showcase-message">
            <span className="pill"><span className="status-dot" />Software completo para oficinas</span>
            <h1>Da entrada do veículo à entrega, tudo sob controle.</h1>
            <p>
              Organize ordens de serviço, clientes, estoque e financeiro em uma
              única plataforma simples e segura.
            </p>
          </div>
          <div className="feature-row">
            <FeatureCard icon={<ClipboardIcon />} label="Ordens de serviço" />
            <FeatureCard icon={<BoxIcon />} label="Estoque integrado" />
            <FeatureCard icon={<ChartIcon />} label="Gestão financeira" />
          </div>
        </div>
        <footer className="showcase-footer">© 2026 AutoGest. Gestão inteligente para sua oficina.</footer>
      </section>

      <section className="login-panel">
        <div className="login-content">
          <div className="mobile-brand brand">
            <span className="brand-mark"><WrenchIcon /></span>
            <span className="brand-copy"><strong>AutoGest</strong><small>GESTÃO AUTOMOTIVA</small></span>
          </div>
          <div className="login-heading">
            <span className="eyebrow">BEM-VINDA DE VOLTA</span>
            <h2>Acesse sua conta</h2>
            <p>Entre com suas credenciais para continuar.</p>
          </div>
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="field-label" htmlFor="email">E-mail</label>
            <input
              id="email"
              className="text-input"
              type="email"
              autoComplete="email"
              placeholder="voce@exemplo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <div className="field-heading">
              <label className="field-label" htmlFor="password">Senha</label>
              <Link className="text-link" to="/forgot-password">Esqueci minha senha</Link>
            </div>
            <input
              id="password"
              className="text-input"
              type="password"
              autoComplete="current-password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              <span>Manter conectado</span>
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-primary login-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Entrando...' : <>Entrar <span aria-hidden="true">›</span></>}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

function FeatureCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return <div className="feature-card"><span className="feature-icon">{icon}</span><span>{label}</span></div>
}

function WrenchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14.5 12 12 9.5l2.7-3.2Z" /><path d="m16 5 3-2 2 2-2 3" /></svg>
}
function ClipboardIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" /></svg>
}
function BoxIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="M3 8v9l9 5 9-5V8M12 13v9" /></svg>
}
function ChartIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h17M8 15l4-4 3 2 5-6" /><path d="M17 7h3v3" /></svg>
}
