import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import TypologyDetailPage from './pages/TypologyDetailPage'
import TestPage from './pages/TestPage'
import ResultPage from './pages/ResultPage'
import ProfilePage from './pages/ProfilePage'
import AboutPage from './pages/AboutPage'
import { LoginPage, RegisterPage } from './pages/AuthPages'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/typology/:id" element={<TypologyDetailPage />} />
            <Route path="/test/:id" element={<TestPage />} />
            <Route path="/result/:id" element={<ResultPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
