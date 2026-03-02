import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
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
      <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/proyeccion" element={<ProyeccionPage />} />
        <Route path="/en-vivo" element={<EnVivoPage />} />
        <Route path="/iq" element={<IQPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/jugador/:id" element={<PlayerCardPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      </Layout>
    </ThemeProvider>
  )
}

export default App
