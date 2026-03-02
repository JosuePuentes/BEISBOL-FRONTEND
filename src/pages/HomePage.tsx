import { NavLink } from 'react-router-dom'

const HERO_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=800&q=80',
    alt: 'Campo de béisbol',
    title: 'Campos de Entrenamiento',
  },
  {
    url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
    alt: 'Beisbolista profesional',
    title: 'Estrellas del Béisbol',
  },
  {
    url: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=800&q=80',
    alt: 'Niños jugando béisbol',
    title: 'Jóvenes Talentos',
  },
]

const NOTICIAS = [
  {
    id: 1,
    titulo: 'Temporada 2025: Fechas de inscripción abiertas',
    fecha: '28 Feb 2025',
    resumen: 'Las inscripciones para la temporada de primavera ya están disponibles.',
  },
  {
    id: 2,
    titulo: 'Nuevo programa de desarrollo para menores',
    fecha: '25 Feb 2025',
    resumen: 'Clínicas gratuitas los sábados en el campo municipal.',
  },
  {
    id: 3,
    titulo: 'Resultados del torneo regional',
    fecha: '22 Feb 2025',
    resumen: 'Nuestro equipo sub-12 logró el segundo lugar en la competencia.',
  },
]

const EVENTOS = [
  { id: 1, nombre: 'Entrenamiento Abierto', fecha: '5 Mar', hora: '4:00 PM', lugar: 'Campo Central' },
  { id: 2, nombre: 'Clínica de Pitcheo', fecha: '8 Mar', hora: '9:00 AM', lugar: 'Diamante Norte' },
  { id: 3, nombre: 'Partido Amistoso', fecha: '12 Mar', hora: '2:00 PM', lugar: 'Estadio Municipal' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero con carrusel de imágenes */}
      <section className="relative overflow-hidden">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-0 scrollbar-hide">
          {HERO_IMAGES.map((img, i) => (
            <div
              key={i}
              className="min-w-full snap-center relative animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-56 sm:h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c2340] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h2 className="text-xl font-bold text-white drop-shadow-lg">
                  {img.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
        {/* Indicadores */}
        <div className="flex justify-center gap-2 py-2">
          {HERO_IMAGES.map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-[#d4af37]/60" />
          ))}
        </div>
      </section>

      {/* Noticias */}
      <section className="px-4 py-6">
        <h2 className="text-xl font-bold text-[#d4af37] mb-4 flex items-center gap-2">
          <span className="animate-ball-bounce">📰</span> Noticias
        </h2>
        <div className="space-y-3">
          {NOTICIAS.map((n) => (
            <article
              key={n.id}
              className="bg-white/10 rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-colors animate-slide-up"
            >
              <span className="text-[#d4af37] text-sm">{n.fecha}</span>
              <h3 className="font-semibold text-white mt-1">{n.titulo}</h3>
              <p className="text-white/80 text-sm mt-1">{n.resumen}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Eventos */}
      <section className="px-4 py-6">
        <h2 className="text-xl font-bold text-[#d4af37] mb-4 flex items-center gap-2">
          <span className="animate-ball-bounce">📅</span> Próximos Eventos
        </h2>
        <div className="space-y-3">
          {EVENTOS.map((e) => (
            <div
              key={e.id}
              className="bg-white/10 rounded-xl p-4 border border-white/20 flex items-center gap-4 hover:bg-white/15 transition-all animate-swing"
            >
              <div className="text-center min-w-[50px]">
                <span className="block text-[#d4af37] font-bold text-lg">{e.fecha}</span>
                <span className="text-white/70 text-xs">{e.hora}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white">{e.nombre}</h3>
                <p className="text-white/70 text-sm">{e.lugar}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-8">
        <NavLink
          to="/en-vivo"
          className="block w-full min-h-[44px] py-4 bg-[#d4af37] text-[#0c2340] font-bold text-center rounded-xl hover:bg-[#e8c547] transition-all animate-swing"
        >
          📡 Ir al Seguimiento en Vivo
        </NavLink>
      </section>
    </div>
  )
}
