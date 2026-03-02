import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login(email)
    navigate('/')
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-slate-200 p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#0c2340]">Iniciar Sesión</h1>
          <p className="text-slate-600 text-sm mt-1">Accede a tu cuenta Beisbol Pro</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-700 text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] px-4 rounded-lg border border-slate-300 focus:border-[#0c2340] focus:ring-2 focus:ring-[#0c2340]/20 outline-none"
              placeholder="tu@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-slate-700 text-sm font-medium mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[44px] px-4 rounded-lg border border-slate-300 focus:border-[#0c2340] focus:ring-2 focus:ring-[#0c2340]/20 outline-none"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[44px] bg-[#0c2340] text-white font-semibold rounded-lg hover:bg-[#1a3a5c] transition-colors"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}
