import ProyeccionGraficas from '../components/ProyeccionGraficas'
import { useTheme } from '../context/ThemeContext'
import { BarChart3 } from 'lucide-react'

export default function ProyeccionPage() {
  const { theme } = useTheme()
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <h1 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-[#0c2340]'}`}>
        <BarChart3 size={28} />
        Proyección de Carrera
      </h1>
      <ProyeccionGraficas />
    </div>
  )
}
