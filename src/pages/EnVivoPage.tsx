import LiveTracker from '../components/LiveTracker'
import { useCoachVoice } from '../hooks/useCoachVoice'

export default function EnVivoPage() {
  const { speak } = useCoachVoice()

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-[#d4af37] mb-4">📡 Seguimiento en Vivo</h1>
      <LiveTracker onAction={(msg) => speak(msg)} />
    </div>
  )
}
