import { useRef } from 'react'
import { toPng } from 'html-to-image'
import { Download } from 'lucide-react'

interface PlayerCardProps {
  playerId: string
  name: string
  position: string
  team: string
  stats: { avg: number; hr: number; rbi: number }
}

export default function PlayerCard({ name, position, team, stats }: PlayerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!cardRef.current) return
    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 })
      const link = document.createElement('a')
      link.download = `barajita-${name.replace(/\s/g, '-')}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Error al descargar:', err)
    }
  }

  return (
    <div className="space-y-6">
      <div
        ref={cardRef}
        className="w-64 aspect-[2/3] bg-gradient-to-b from-[#0c2340] to-[#1a3a5c] rounded-xl border-2 border-slate-200 p-4 shadow-xl"
      >
        <div className="h-full flex flex-col">
          <div className="text-center border-b border-amber-600/50 pb-3">
            <h2 className="text-xl font-bold text-amber-500 mt-1">{name}</h2>
            <p className="text-white/90 text-sm">{position}</p>
            <p className="text-white/70 text-xs">{team}</p>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-3">
            <div className="flex justify-between text-white">
              <span className="text-sm">AVG</span>
              <span className="font-semibold text-amber-500">.{(stats.avg * 1000).toString().padStart(3, '0')}</span>
            </div>
            <div className="flex justify-between text-white">
              <span className="text-sm">HR</span>
              <span className="font-semibold text-amber-500">{stats.hr}</span>
            </div>
            <div className="flex justify-between text-white">
              <span className="text-sm">RBI</span>
              <span className="font-semibold text-amber-500">{stats.rbi}</span>
            </div>
          </div>
          <p className="text-amber-500/80 text-xs text-center font-medium">Firma PRO</p>
        </div>
      </div>
      <button
        onClick={handleDownload}
        className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-[#0c2340] text-white font-semibold rounded-lg hover:bg-[#1a3a5c] transition-colors"
      >
        <Download size={18} />
        Descargar Barajita
      </button>
    </div>
  )
}
