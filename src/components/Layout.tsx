import { Outlet, NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { Home, BarChart3, Radio, Brain, Settings, LogIn, LogOut, Sun, Moon } from 'lucide-react'

const navItemsPublic = [
  { to: '/', icon: Home, label: 'Inicio' },
]

const navItemsPrivate = [
  { to: '/', icon: Home, label: 'Inicio' },
  { to: '/proyeccion', icon: BarChart3, label: 'Proyección' },
  { to: '/en-vivo', icon: Radio, label: 'En Vivo' },
  { to: '/iq', icon: Brain, label: 'IQ' },
  { to: '/admin', icon: Settings, label: 'Admin' },
]

export default function Layout({ children }: { children?: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme()
  const { isAuthenticated, logout } = useAuth()
  const isLight = theme === 'light'
  const navItems = isAuthenticated ? navItemsPrivate : navItemsPublic

  return (
    <div className={`min-h-screen flex flex-col ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-[#0c2340] text-white'}`}>
      <header className={`sticky top-0 z-50 border-b ${isLight ? 'bg-white border-slate-200' : 'bg-[#0c2340] border-slate-700'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2">
            <span className={`text-xl font-bold ${isLight ? 'text-[#0c2340]' : 'text-white'}`}>
              Beisbol Pro
            </span>
          </NavLink>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
              title={isLight ? 'Modo oscuro' : 'Modo claro'}
            >
              {isLight ? <Moon size={20} className="text-slate-600" /> : <Sun size={20} className="text-slate-300" />}
            </button>

            {isAuthenticated ? (
              <button
                onClick={logout}
                className="min-h-[44px] px-4 flex items-center gap-2 rounded-lg border border-slate-300 hover:bg-slate-100 transition-colors text-sm font-medium"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Cerrar sesión</span>
              </button>
            ) : (
              <NavLink
                to="/login"
                className="min-h-[44px] px-4 flex items-center gap-2 rounded-lg bg-[#0c2340] text-white hover:bg-[#1a3a5c] transition-colors text-sm font-medium"
              >
                <LogIn size={18} />
                <span className="hidden sm:inline">Iniciar sesión</span>
              </NavLink>
            )}
          </div>
        </div>

        {isAuthenticated && (
          <nav className={`border-t ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#0d2d52] border-slate-700'}`}>
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex gap-1 py-2 overflow-x-auto">
                {navItems.map(({ to, icon: Icon, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `min-h-[44px] px-4 flex items-center gap-2 rounded-lg transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0c2340] text-white'
                          : isLight
                            ? 'text-slate-600 hover:bg-slate-200'
                            : 'text-slate-300 hover:bg-white/10'
                      }`
                    }
                  >
                    <Icon size={18} />
                    <span className="text-sm font-medium">{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 overflow-auto">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
