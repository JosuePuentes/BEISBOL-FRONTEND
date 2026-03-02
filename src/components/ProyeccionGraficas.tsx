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
    return (
      <div className="bg-white rounded-xl shadow border border-slate-200 p-8 text-center text-slate-500">
        Cargando proyección...
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-[#0c2340] mb-4 text-center">Proyección de Carrera</h3>
      <div className="h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="fecha" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
            <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} domain={[0, 0.5]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              labelStyle={{ color: '#0c2340' }}
            />
            <ReferenceLine y={0.3} stroke="#b45309" strokeDasharray="5 5" strokeWidth={2} />
            <Line
              type="monotone"
              dataKey="proyeccion"
              stroke="#b45309"
              strokeWidth={3}
              dot={{ fill: '#b45309', r: 4 }}
              name="Proyección"
            />
            <Line
              type="monotone"
              dataKey="real"
              stroke="#059669"
              strokeWidth={2}
              dot={{ fill: '#059669', r: 3 }}
              name="Real"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-amber-800 text-sm text-center mt-3 font-medium">
        Línea dorada: Firma PRO
      </p>
    </div>
  )
}
