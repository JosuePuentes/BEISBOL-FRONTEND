import { useRef } from 'react'
import { toPng } from 'html-to-image'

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
    <div className="space-y-4">
      <div
        ref={cardRef}
        className="w-64 aspect-[2/3] bg-gradient-to-b from-[#0c2340] to-[#1a3a5c] rounded-2xl border-4 border-[#d4af37] p-4 shadow-xl"
      >
        <div className="h-full flex flex-col">
          <div className="text-center border-b-2 border-[#d4af37] pb-2">
            <span className="text-4xl">⚾</span>
            <h2 className="text-xl font-bold text-[#d4af37] mt-1">{name}</h2>
            <p className="text-white/90 text-sm">{position}</p>
            <p className="text-white/70 text-xs">{team}</p>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2">
            <div className="flex justify-between text-white">
              <span>AVG</span>
              <span className="font-bold text-[#d4af37]">.{(stats.avg * 1000).toString().padStart(3, '0')}</span>
            </div>
            <div className="flex justify-between text-white">
              <span>HR</span>
              <span className="font-bold text-[#d4af37]">{stats.hr}</span>
            </div>
            <div className="flex justify-between text-white">
              <span>RBI</span>
              <span className="font-bold text-[#d4af37]">{stats.rbi}</span>
            </div>
          </div>
          <p className="text-[#d4af37] text-xs text-center font-medium">Firma PRO</p>
        </div>
      </div>
      <button
        onClick={handleDownload}
        className="w-full min-h-[44px] bg-[#d4af37] text-[#0c2340] font-bold rounded-xl hover:bg-[#e8c547] transition-all"
      >
        Descargar Barajita
      </button>
    </div>
  )
}
