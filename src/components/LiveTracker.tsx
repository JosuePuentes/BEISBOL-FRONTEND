import { useState } from 'react'
import { useOfflineQueue } from '../hooks/useOfflineQueue'

const ZONAS_DIAMANTE = [
  { id: 'lf', label: 'LF', x: 25, y: 35 },
  { id: 'cf', label: 'CF', x: 50, y: 15 },
  { id: 'rf', label: 'RF', x: 75, y: 35 },
  { id: 'ss', label: 'SS', x: 40, y: 55 },
  { id: '2b', label: '2B', x: 50, y: 50 },
  { id: '1b', label: '1B', x: 75, y: 65 },
  { id: '3b', label: '3B', x: 25, y: 65 },
  { id: 'c', label: 'C', x: 50, y: 72 },
  { id: 'p', label: 'P', x: 50, y: 42 },
]

const ACCIONES = [
  { id: 'HIT', label: 'HIT', color: 'bg-green-500 hover:bg-green-600', apiEvent: 'hit' },
  { id: 'OUT', label: 'OUT', color: 'bg-red-500 hover:bg-red-600', apiEvent: 'out' },
  { id: 'WALK', label: 'BB', color: 'bg-blue-500 hover:bg-blue-600', apiEvent: 'walk' },
  { id: 'ERROR', label: 'E', color: 'bg-amber-500 hover:bg-amber-600', apiEvent: 'error' },
]

interface LiveTrackerProps {
  onAction?: (message: string) => void
}

export default function LiveTracker({ onAction }: LiveTrackerProps) {
  const [zonasActivas, setZonasActivas] = useState<Set<string>>(new Set())
  const { queueEvent, syncQueue } = useOfflineQueue()

  const toggleZona = (id: string) => {
    setZonasActivas((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const enviarAccion = async (accion: string, apiEvent: string) => {
    const payload = {
      type: apiEvent,
      zonas: Array.from(zonasActivas),
      timestamp: new Date().toISOString(),
    }
    queueEvent('/api/game/event', payload)
    onAction?.(`Acción registrada: ${accion}`)
    setZonasActivas(new Set())
  }

  return (
    <div className="space-y-4">
      {/* Diamante de béisbol SVG */}
      <div className="bg-white/10 rounded-2xl p-4 border-2 border-[#d4af37]">
        <h3 className="text-[#d4af37] font-bold mb-4 text-center">El Diamante</h3>
        <svg viewBox="0 0 100 100" className="w-full max-w-sm mx-auto">
          {/* Césped exterior */}
          <ellipse cx="50" cy="50" rx="48" ry="48" fill="#166534" stroke="#d4af37" strokeWidth="1" />
          {/* Infield arena */}
          <path
            d="M 50 10 L 90 50 L 50 90 L 10 50 Z"
            fill="#c4a574"
            stroke="#d4af37"
            strokeWidth="2"
          />
          {/* Líneas de foul */}
          <line x1="50" y1="50" x2="10" y2="50" stroke="#fff" strokeWidth="1" />
          <line x1="50" y1="50" x2="90" y2="50" stroke="#fff" strokeWidth="1" />
          {/* Bases */}
          <rect x="48" y="8" width="4" height="4" fill="#fff" stroke="#0c2340" />
          <rect x="88" y="48" width="4" height="4" fill="#fff" stroke="#0c2340" />
          <rect x="8" y="48" width="4" height="4" fill="#fff" stroke="#0c2340" />
          <rect x="48" y="88" width="4" height="4" fill="#fff" stroke="#0c2340" />
          {/* Zonas clickeables - círculos grandes para touch */}
          {ZONAS_DIAMANTE.map((z) => (
            <g key={z.id} onClick={() => toggleZona(z.id)} className="cursor-pointer">
              <circle
                cx={z.x}
                cy={z.y}
                r="8"
                fill={zonasActivas.has(z.id) ? 'rgba(34, 197, 94, 0.8)' : 'rgba(212, 175, 55, 0.3)'}
                stroke="#d4af37"
                strokeWidth="1.5"
              />
              <text
                x={z.x}
                y={z.y + 1}
                textAnchor="middle"
                fontSize="5"
                fill="#0c2340"
                fontWeight="bold"
              >
                {z.label}
              </text>
            </g>
          ))}
        </svg>
        <p className="text-white/70 text-xs text-center mt-2">
          Toca las zonas para marcar destino del hit
        </p>
      </div>

      {/* Botones de acción - mínimo 44x44px */}
      <div className="grid grid-cols-2 gap-3">
        {ACCIONES.map(({ id, label, color, apiEvent }) => (
          <button
            key={id}
            onClick={() => enviarAccion(label, apiEvent)}
            className={`min-h-[44px] min-w-[44px] ${color} text-white font-bold rounded-xl transition-all animate-swing`}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        onClick={syncQueue}
        className="w-full min-h-[44px] bg-[#d4af37] text-[#0c2340] font-bold rounded-xl"
      >
        Sincronizar eventos
      </button>
    </div>
  )
}
