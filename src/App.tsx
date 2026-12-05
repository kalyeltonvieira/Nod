import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth.tsx'
import { Home } from './pages/Home'
import { ProfilePage } from './pages/ProfilePage'
import { AuthPage } from './pages/AuthPage'
import { MyNods } from './pages/MyNods'
import { ThemeToggle } from './components/ThemeToggle'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/auth"      element={<AuthPage />} />
          <Route path="/me"        element={<MyNods />} />
          {/* Must be last — catches /:username */}
          <Route path="/:username" element={<ProfilePage />} />
        </Routes>
        <ThemeToggle />
      </BrowserRouter>
    </AuthProvider>
  )
}
