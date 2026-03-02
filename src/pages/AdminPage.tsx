import { Settings } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function AdminPage() {
  const { theme } = useTheme()
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <h1 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-[#0c2340]'}`}>
        <Settings size={28} />
        Administración
      </h1>
      <p className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Panel de administración próximamente.</p>
    </div>
  )
}
