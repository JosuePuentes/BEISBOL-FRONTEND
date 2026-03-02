import { Outlet, NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const navItems = [
  { to: '/', icon: '🏠', label: 'Inicio' },
  { to: '/proyeccion', icon: '📊', label: 'Proyección' },
  { to: '/en-vivo', icon: '📡', label: 'En Vivo' },
  { to: '/iq', icon: '🧠', label: 'IQ' },
  { to: '/admin', icon: '⚙️', label: 'Admin' },
]

export default function Layout({ children }: { children?: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <div className={`min-h-screen flex flex-col ${isLight ? 'bg-white text-[#0c2340]' : 'bg-[#0c2340] text-white'}`}>
      {/* Header con botón Login */}
      <header className={`sticky top-0 z-50 border-b-2 border-[#d4af37] shadow-lg ${isLight ? 'bg-white' : 'bg-[#0c2340]'}`}>
        <div className="flex items-center justify-between px-4 py-3">
          <NavLink 
            to="/login" 
            className="min-w-[44px] min-h-[44px] flex items-center justify-center bg-[#d4af37] text-[#0c2340] font-bold rounded-lg hover:bg-[#e8c547] transition-all animate-swing text-sm px-4"
          >
            Iniciar Sesión
          </NavLink>
          <h1 className="text-lg font-bold text-[#d4af37]">⚾ Beisbol Pro</h1>
          <button
            onClick={toggleTheme}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-black/10 text-lg"
            title={isLight ? 'Modo oscuro' : 'Modo claro (mejor bajo el sol)'}
          >
            {isLight ? '🌙' : '☀️'}
          </button>
        </div>

        {/* Navegación principal - iconos grandes */}
        <nav className="flex justify-around py-2 px-2 bg-[#1a3a5c]/80 backdrop-blur">
          {navItems.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `min-w-[44px] min-h-[44px] flex flex-col items-center justify-center rounded-lg transition-all p-2 ${
                  isActive
                    ? 'bg-[#d4af37] text-[#0c2340]'
                    : 'text-white hover:bg-white/20'
                }`
              }
            >
              <span className="text-2xl">{icon}</span>
              <span className="text-[10px] font-medium hidden sm:block">{label}</span>
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="flex-1 overflow-auto pb-20">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
