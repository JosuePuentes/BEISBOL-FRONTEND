import { useParams, NavLink } from 'react-router-dom'
import PlayerCard from '../components/PlayerCard'
import { ArrowLeft } from 'lucide-react'

export default function PlayerCardPage() {
  const { id } = useParams()

  return (
    <div className="max-w-md mx-auto p-4 sm:p-6 min-h-screen flex flex-col items-center">
      <NavLink to="/" className="flex items-center gap-2 text-[#0c2340] mb-6 self-start hover:underline">
        <ArrowLeft size={20} />
        Volver
      </NavLink>
      <PlayerCard
        playerId={id ?? '1'}
        name="Juan Pérez"
        position="Pitcher"
        team="Águilas Jr"
        stats={{ avg: 0.342, hr: 12, rbi: 45 }}
      />
    </div>
  )
}
