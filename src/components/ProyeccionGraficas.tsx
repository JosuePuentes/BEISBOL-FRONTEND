import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

interface MetricPoint {
  fecha: string
  proyeccion: number
  real?: number
}

const API_URL = import.meta.env.VITE_API_URL ?? '/api'

export default function ProyeccionGraficas() {
  const [data, setData] = useState<MetricPoint[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/metrics`)
      .then((res) => res.json())
      .then((json) => setData(json.data ?? json ?? []))
      .catch(() => {
        setData([
          { fecha: 'Sem 1', proyeccion: 0.25, real: 0.22 },
          { fecha: 'Sem 2', proyeccion: 0.28, real: 0.30 },
          { fecha: 'Sem 3', proyeccion: 0.32, real: 0.29 },
          { fecha: 'Sem 4', proyeccion: 0.35, real: 0.34 },
          { fecha: 'Sem 5', proyeccion: 0.38 },
        ])
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="text-white/80 text-center py-8">Cargando proyección...</div>
  }

  return (
    <div className="bg-white/10 rounded-2xl p-4 border-2 border-[#d4af37]">
      <h3 className="text-[#d4af37] font-bold mb-4 text-center">Proyección de Carrera</h3>
      <div className="h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff30" />
            <XAxis dataKey="fecha" stroke="#d4af37" tick={{ fill: '#fff', fontSize: 12 }} />
            <YAxis stroke="#d4af37" tick={{ fill: '#fff', fontSize: 12 }} domain={[0, 0.5]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0c2340', border: '1px solid #d4af37' }}
              labelStyle={{ color: '#d4af37' }}
            />
            <ReferenceLine y={0.3} stroke="#d4af37" strokeDasharray="5 5" strokeWidth={2} />
            <Line
              type="monotone"
              dataKey="proyeccion"
              stroke="#d4af37"
              strokeWidth={3}
              dot={{ fill: '#d4af37', r: 4 }}
              name="Proyección"
            />
            <Line
              type="monotone"
              dataKey="real"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ fill: '#22c55e', r: 3 }}
              name="Real"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-[#d4af37] text-xs text-center mt-2 font-medium">
        — Línea dorada: Firma PRO —
      </p>
    </div>
  )
}
