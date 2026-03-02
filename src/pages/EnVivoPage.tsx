import LiveTracker from '../components/LiveTracker'
import { useCoachVoice } from '../hooks/useCoachVoice'
import { useTheme } from '../context/ThemeContext'
import { Radio } from 'lucide-react'

export default function EnVivoPage() {
  const { speak } = useCoachVoice()
  const { theme } = useTheme()

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <h1 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-[#0c2340]'}`}>
        <Radio size={28} />
        Seguimiento en Vivo
      </h1>
      <LiveTracker onAction={(msg) => speak(msg)} />
    </div>
  )
}
