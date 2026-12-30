import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth, type UserRole } from '../context/AuthContext'

const navigation: Record<UserRole, string[]> = {
  ADMIN: ['Quadro de OS', 'Clientes e veículos', 'Estoque', 'Agenda', 'Financeiro', 'Relatórios', 'Usuários'],
  ATENDENTE: ['Quadro de OS', 'Clientes e veículos', 'Estoque', 'Agenda'],
  MECANICO: ['Minhas OS', 'Minha Agenda'],
  CLIENTE: ['Meus Veículos', 'Orçamentos'],
}

const roleLabels: Record<UserRole, string> = {
  ADMIN: 'Administrador',
  ATENDENTE: 'Atendente',
  MECANICO: 'Mecânico',
  CLIENTE: 'Cliente',
}

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const [selectedSection, setSelectedSection] = useState('')

  if (!user) return <Navigate to="/login" replace />

  const menuItems = navigation[user.role] ?? []
  const activeSection = menuItems.includes(selectedSection) ? selectedSection : menuItems[0]

  function handleLogout() {
    logout()
  }

  return (
    <main className="dashboard-layout">
      <aside className="sidebar">
        <a href="/dashboard" className="brand brand-light dashboard-brand">
          <span className="brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14.5 12 12 9.5l2.7-3.2Z" /><path d="m16 5 3-2 2 2-2 3" /></svg></span>
          <span className="brand-copy"><strong>AutoGest</strong><small>GESTÃO AUTOMOTIVA</small></span>
        </a>
        <span className="sidebar-caption">MENU PRINCIPAL</span>
        <nav className="sidebar-nav" aria-label="Menu principal">
          {menuItems.map((item, index) => (
            <button
              key={item}
              type="button"
              className={`nav-item${activeSection === item ? ' active' : ''}`}
              onClick={() => setSelectedSection(item)}
            >
              <span className="nav-icon" aria-hidden="true">{menuIcons[index % menuIcons.length]}</span>
              {item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="sidebar-caption">SUA OFICINA, EM BOAS MÃOS</span>
          <div className="sidebar-note"><span className="note-spark">✦</span><p>Gestão simples para fazer sua oficina crescer.</p></div>
        </div>
      </aside>
      <section className="dashboard-main">
        <header className="dashboard-header">
          <div className="breadcrumb"><span>AutoGest</span><span>/</span><strong>{activeSection}</strong></div>
          <div className="user-controls">
            <div className="user-avatar">{user.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</div>
            <div className="user-meta"><strong>{user.name}</strong><span>{roleLabels[user.role] ?? user.role}</span></div>
            <button className="button button-outline logout-button" onClick={handleLogout} type="button">Sair</button>
          </div>
        </header>
        <div className="dashboard-content">
          <span className="eyebrow">PAINEL DE CONTROLE</span>
          <h1>Olá, {user.name.split(' ')[0]} <span aria-hidden="true">👋</span></h1>
          <p className="dashboard-intro">Aqui está o resumo da sua oficina. Tenha um ótimo dia!</p>
          <section className="welcome-card">
            <div className="welcome-copy">
              <span className="welcome-tag">SEU ESPAÇO DE TRABALHO</span>
              <h2>{activeSection}</h2>
              <p>Seu painel está pronto. Selecione uma opção no menu para acompanhar a operação.</p>
            </div>
            <div className="welcome-art" aria-hidden="true"><GarageIcon /></div>
          </section>
          <h2 className="section-title">Acesso rápido</h2>
          <div className="dashboard-shortcuts">
            {menuItems.slice(0, 4).map((item, index) => (
              <button className="shortcut-card" key={item} type="button" onClick={() => setSelectedSection(item)}>
                <span className={`shortcut-icon shortcut-${index + 1}`} aria-hidden="true">{menuIcons[index % menuIcons.length]}</span>
                <strong>{item}</strong>
                <span className="shortcut-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

const menuIcons = [
  <svg viewBox="0 0 24 24" key="clipboard"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 10h6M9 14h6" /></svg>,
  <svg viewBox="0 0 24 24" key="users"><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1" /></svg>,
  <svg viewBox="0 0 24 24" key="box"><path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9" /></svg>,
  <svg viewBox="0 0 24 24" key="calendar"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>,
]

function GarageIcon() {
  return <svg viewBox="0 0 180 140" fill="none"><path d="m20 65 70-45 70 45v59H20V65Z" fill="#fff" opacity=".2" /><path d="M9 66 90 13l81 53M34 58v65h112V58M57 82h66M57 98h66M57 114h66" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="90" cy="80" r="11" fill="#fff" opacity=".9" /></svg>
}
