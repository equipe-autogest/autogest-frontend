import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { api } from '../services/api'

export type UserRole = 'ADMIN' | 'ATENDENTE' | 'MECANICO' | 'CLIENTE'

export interface AuthUser {
  id?: string | number
  name: string
  email: string
  role: UserRole
}

interface LoginCredentials {
  email: string
  password: string
  rememberMe: boolean
}

interface AuthContextValue {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => void
}

interface LoginResponse {
  access_token?: string
  accessToken?: string
  token?: string
  user?: Record<string, unknown>
  usuario?: Record<string, unknown>
  data?: LoginResponse
}

const TOKEN_KEY = 'autogest.token'
const USER_KEY = 'autogest.user'

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function readStoredAuth(): { token: string | null; user: AuthUser | null } {
  const token =
    window.localStorage.getItem(TOKEN_KEY) ??
    window.sessionStorage.getItem(TOKEN_KEY)
  const storedUser =
    window.localStorage.getItem(USER_KEY) ??
    window.sessionStorage.getItem(USER_KEY)

  if (!token || !storedUser) {
    return { token: null, user: null }
  }

  try {
    return { token, user: JSON.parse(storedUser) as AuthUser }
  } catch {
    window.localStorage.removeItem(TOKEN_KEY)
    window.localStorage.removeItem(USER_KEY)
    window.sessionStorage.removeItem(TOKEN_KEY)
    window.sessionStorage.removeItem(USER_KEY)
    return { token: null, user: null }
  }
}

function normalizeUser(value: Record<string, unknown> | undefined): AuthUser {
  const name = value?.name ?? value?.fullName ?? value?.nome
  const email = value?.email
  const role = value?.role ?? value?.perfil ?? value?.profile

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof role !== 'string'
  ) {
    throw new Error('A resposta da API não contém os dados necessários do usuário.')
  }

  return {
    id:
      typeof value?.id === 'string' || typeof value?.id === 'number'
        ? value.id
        : typeof value?.id_usuario === 'string' || typeof value?.id_usuario === 'number'
          ? value.id_usuario
        : undefined,
    name,
    email,
    role: role.toUpperCase() as UserRole,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [storedAuth] = useState(readStoredAuth)
  const [token, setToken] = useState<string | null>(storedAuth.token)
  const [user, setUser] = useState<AuthUser | null>(storedAuth.user)

  async function login({ email, password, rememberMe }: LoginCredentials) {
    const { data } = await api.post<LoginResponse>('/auth/login', {
      email,
      senha: password,
    })
    const response = data.data ?? data
    const accessToken =
      response.access_token ?? response.accessToken ?? response.token

    if (typeof accessToken !== 'string' || !accessToken) {
      throw new Error('A resposta da API não contém um token de acesso.')
    }

    const authenticatedUser = normalizeUser(response.usuario ?? response.user)
    const persistentStorage = rememberMe ? window.localStorage : window.sessionStorage
    const temporaryStorage = rememberMe ? window.sessionStorage : window.localStorage

    temporaryStorage.removeItem(TOKEN_KEY)
    temporaryStorage.removeItem(USER_KEY)
    persistentStorage.setItem(TOKEN_KEY, accessToken)
    persistentStorage.setItem(USER_KEY, JSON.stringify(authenticatedUser))
    setToken(accessToken)
    setUser(authenticatedUser)
  }

  function logout() {
    window.localStorage.removeItem(TOKEN_KEY)
    window.localStorage.removeItem(USER_KEY)
    window.sessionStorage.removeItem(TOKEN_KEY)
    window.sessionStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, token, isAuthenticated: Boolean(user && token), login, logout }),
    [user, token],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider.')
  }
  return context
}
