import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { ChevronRight, Calendar, Newspaper } from 'lucide-react'

const HERO_IMAGE = {
  url: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=1200&q=85',
  alt: 'Campo de béisbol profesional',
  title: 'Liga Beisbol Pro',
  subtitle: 'Donde los talentos se forman',
}

const GALERIA = [
  { url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=85', alt: 'Beisbolista profesional', title: 'Estrellas' },
  { url: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=600&q=85', alt: 'Niños entrenando', title: 'Jóvenes Talentos' },
  { url: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&q=85', alt: 'Campo de entrenamiento', title: 'Campos' },
]

const NOTICIAS = [
  {
    id: 1,
    titulo: 'Temporada 2025: Inscripciones abiertas',
    fecha: '28 Feb 2025',
    resumen: 'Las inscripciones para la temporada de primavera ya están disponibles.',
    imagen: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=400&q=80',
  },
  {
    id: 2,
    titulo: 'Programa de desarrollo para menores',
    fecha: '25 Feb 2025',
    resumen: 'Clínicas gratuitas los sábados en el campo municipal.',
    imagen: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=400&q=80',
  },
  {
    id: 3,
    titulo: 'Resultados del torneo regional',
    fecha: '22 Feb 2025',
    resumen: 'Nuestro equipo sub-12 logró el segundo lugar en la competencia.',
    imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80',
  },
]

const EVENTOS = [
  { id: 1, nombre: 'Entrenamiento Abierto', fecha: '5 Mar', hora: '4:00 PM', lugar: 'Campo Central' },
  { id: 2, nombre: 'Clínica de Pitcheo', fecha: '8 Mar', hora: '9:00 AM', lugar: 'Diamante Norte' },
  { id: 3, nombre: 'Partido Amistoso', fecha: '12 Mar', hora: '2:00 PM', lugar: 'Estadio Municipal' },
]

export default function HomePage() {
  const { isAuthenticated } = useAuth()
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="min-h-screen">
      {/* Hero con imagen grande */}
      <section className="relative h-[45vh] min-h-[300px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE.url}
            alt={HERO_IMAGE.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c2340] via-[#0c2340]/50 to-transparent" />
        </div>
        <div className="relative h-full flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-6 pb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            {HERO_IMAGE.title}
          </h1>
          <p className="text-xl text-white/90 mt-2 font-light">
            {HERO_IMAGE.subtitle}
          </p>
        </div>
      </section>

      {/* Galería de imágenes */}
      <section className={`py-12 ${isDark ? 'bg-[#0c2340]' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {GALERIA.map((img, i) => (
              <div key={i} className="rounded-xl overflow-hidden shadow-lg">
                <img src={img.url} alt={img.alt} className="w-full aspect-[4/3] object-cover" />
                <div className={`p-3 text-center ${isDark ? 'bg-slate-800' : 'bg-slate-50'}`}>
                  <span className={`font-medium text-sm ${isDark ? 'text-white' : 'text-[#0c2340]'}`}>{img.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Noticias destacadas */}
      <section className={`max-w-7xl mx-auto px-4 sm:px-6 py-12 ${isDark ? 'bg-[#0c2340]' : ''}`}>
        <div className="flex items-center justify-between mb-8">
          <h2 className={`text-2xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-[#0c2340]'}`}>
            <Newspaper size={28} className={isDark ? 'text-white' : 'text-[#0c2340]'} />
            Noticias
          </h2>
          <ChevronRight size={24} className="text-slate-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NOTICIAS.map((n) => (
            <article
              key={n.id}
              className={`rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow ${
                isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-slate-100'
              }`}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={n.imagen}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <span className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-[#0c2340]/70'}`}>{n.fecha}</span>
                <h3 className={`font-semibold mt-1 text-lg leading-tight ${isDark ? 'text-white' : 'text-[#0c2340]'}`}>{n.titulo}</h3>
                <p className={`text-sm mt-2 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{n.resumen}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Eventos */}
      <section className={`py-12 ${isDark ? 'bg-[#0d2d52]' : 'bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className={`text-2xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-[#0c2340]'}`}>
              <Calendar size={28} className={isDark ? 'text-white' : 'text-[#0c2340]'} />
              Próximos Eventos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {EVENTOS.map((e) => (
              <div
                key={e.id}
                className={`rounded-xl p-6 shadow border transition-colors ${
                  isDark ? 'bg-slate-800 border-slate-700 hover:border-slate-600' : 'bg-white border-slate-100 hover:border-[#0c2340]/20'
                }`}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-[#0c2340] text-white flex flex-col items-center justify-center">
                    <span className="text-xs font-medium uppercase tracking-wider">{e.fecha.split(' ')[0]}</span>
                    <span className="text-lg font-bold">{e.fecha.split(' ')[1]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-[#0c2340]'}`}>{e.nombre}</h3>
                    <p className={`text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{e.hora}</p>
                    <p className={`text-sm mt-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{e.lugar}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Solo si no está logueado */}
      {!isAuthenticated && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="bg-[#0c2340] rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl font-bold text-white">Accede a tu cuenta</h2>
            <p className="text-white/80 mt-2 max-w-md mx-auto">
              Inicia sesión para ver el seguimiento en vivo, proyecciones y estadísticas avanzadas.
            </p>
            <NavLink
              to="/login"
              className="inline-flex items-center gap-2 min-h-[48px] px-8 mt-6 bg-white text-[#0c2340] font-semibold rounded-lg hover:bg-slate-100 transition-colors"
            >
              Iniciar sesión
              <ChevronRight size={20} />
            </NavLink>
          </div>
        </section>
      )}

      {/* Footer minimal */}
      <footer className={`border-t py-8 mt-12 ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 text-center text-sm ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
          © 2025 Beisbol Pro. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  )
}
