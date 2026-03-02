import { Brain } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function IQPage() {
  const { theme } = useTheme()
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <h1 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-[#0c2340]'}`}>
        <Brain size={28} />
        Beisbol IQ
      </h1>
      <p className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Análisis inteligente y estadísticas avanzadas próximamente.</p>
    </div>
  )
}
