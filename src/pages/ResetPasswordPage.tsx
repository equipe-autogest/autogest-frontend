import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Brand } from './ForgotPasswordPage'
import { api } from '../services/api'

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const [token, setToken] = useState(searchParams.get('token') ?? '')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (password.length < 8) {
      setError('A senha deve ter no mínimo 8 caracteres.')
      return
    }
    if (password !== confirmation) {
      setError('As senhas não coincidem.')
      return
    }

    setIsSubmitting(true)
    try {
      await api.post('/auth/reset-password', { token, nova_senha: password })
      setMessage('Senha redefinida com sucesso. Você já pode entrar com sua nova senha.')
    } catch {
      setError('Não foi possível redefinir a senha. Confira o link recebido e tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Brand />
        <span className="eyebrow">NOVA SENHA</span>
        <h1>Redefina sua senha</h1>
        <p>Crie uma senha segura com pelo menos 8 caracteres.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="reset-token">Código de recuperação</label>
          <input id="reset-token" className="text-input" value={token} onChange={(event) => setToken(event.target.value)} required />
          <label className="field-label" htmlFor="new-password">Nova senha</label>
          <input
            id="new-password"
            className="text-input"
            type="password"
            autoComplete="new-password"
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <label className="field-label" htmlFor="confirm-password">Confirme a nova senha</label>
          <input
            id="confirm-password"
            className="text-input"
            type="password"
            autoComplete="new-password"
            minLength={8}
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            required
          />
          {message && <p className="form-success" role="status">{message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Salvando...' : 'Redefinir senha'}
          </button>
        </form>
        <Link className="back-link" to="/login">‹ Voltar para o login</Link>
      </section>
    </main>
  )
}
