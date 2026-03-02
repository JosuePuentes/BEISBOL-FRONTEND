import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ProyeccionPage from './pages/ProyeccionPage'
import EnVivoPage from './pages/EnVivoPage'
import IQPage from './pages/IQPage'
import AdminPage from './pages/AdminPage'
import PlayerCardPage from './pages/PlayerCardPage'
import LoginPage from './pages/LoginPage'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/jugador/:id" element={<PlayerCardPage />} />
            <Route path="/proyeccion" element={<ProtectedRoute><ProyeccionPage /></ProtectedRoute>} />
            <Route path="/en-vivo" element={<ProtectedRoute><EnVivoPage /></ProtectedRoute>} />
            <Route path="/iq" element={<ProtectedRoute><IQPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          </Routes>
        </Layout>
      </AuthProvider>
    </ThemeProvider>
  )
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default App
