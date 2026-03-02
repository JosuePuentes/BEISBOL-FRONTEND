import { useParams, NavLink } from 'react-router-dom'
import PlayerCard from '../components/PlayerCard'

export default function PlayerCardPage() {
  const { id } = useParams()

  return (
    <div className="p-4 min-h-screen flex flex-col items-center">
      <NavLink to="/" className="text-[#d4af37] mb-4 self-start">← Volver</NavLink>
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
