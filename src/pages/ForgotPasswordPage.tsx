import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await api.post('/auth/forgot-password', { email })
      setMessage('Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha.')
    } catch {
      setError('Não foi possível solicitar a recuperação agora. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Brand />
        <span className="eyebrow">RECUPERAÇÃO DE ACESSO</span>
        <h1>Esqueceu sua senha?</h1>
        <p>Informe seu e-mail e enviaremos as instruções para criar uma nova senha.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="recovery-email">E-mail</label>
          <input
            id="recovery-email"
            className="text-input"
            type="email"
            autoComplete="email"
            placeholder="voce@exemplo.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          {message && <p className="form-success" role="status">{message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : 'Enviar instruções'}
          </button>
        </form>
        <Link className="back-link" to="/login">‹ Voltar para o login</Link>
      </section>
    </main>
  )
}

export function Brand() {
  return (
    <div className="brand auth-brand">
      <span className="brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14.5 12 12 9.5l2.7-3.2Z" /><path d="m16 5 3-2 2 2-2 3" /></svg></span>
      <span className="brand-copy"><strong>AutoGest</strong><small>GESTÃO AUTOMOTIVA</small></span>
    </div>
  )
}
