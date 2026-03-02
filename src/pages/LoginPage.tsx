import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Conectar con API de autenticación
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white/10 rounded-2xl p-6 border-2 border-[#d4af37] backdrop-blur">
        <div className="text-center mb-6">
          <span className="text-5xl animate-ball-bounce block">⚾</span>
          <h1 className="text-2xl font-bold text-[#d4af37] mt-2">Iniciar Sesión</h1>
          <p className="text-white/80 text-sm mt-1">Accede a tu cuenta Beisbol Pro</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] px-4 rounded-lg bg-white/20 text-white border border-white/30 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/50 outline-none"
              placeholder="tu@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-white text-sm font-medium mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[44px] px-4 rounded-lg bg-white/20 text-white border border-white/30 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/50 outline-none"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[44px] bg-[#d4af37] text-[#0c2340] font-bold rounded-lg hover:bg-[#e8c547] transition-all animate-swing"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}
